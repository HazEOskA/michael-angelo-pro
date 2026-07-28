import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { GENESIS_HASH, Ledger } from './ledger';

function tempLedger(): { ledger: Ledger; dbPath: string; cleanup: () => void } {
  const dir = mkdtempSync(path.join(tmpdir(), 'ma-ledger-'));
  const dbPath = path.join(dir, 'ledger.db');
  const ledger = new Ledger(dbPath);
  return { ledger, dbPath, cleanup: () => rmSync(dir, { recursive: true, force: true }) };
}

test('an empty ledger starts at genesis and verifies', () => {
  const { ledger, cleanup } = tempLedger();
  try {
    assert.equal(ledger.headHash(), GENESIS_HASH);
    assert.equal(ledger.count(), 0);
    assert.equal(ledger.verify().valid, true);
  } finally {
    ledger.close();
    cleanup();
  }
});

test('appended events form a real SHA-256 chain across missions', () => {
  const { ledger, cleanup } = tempLedger();
  try {
    const a = ledger.append({ missionId: 'msn-001', eventType: 'MISSION_CREATED', payload: { title: 'A' } });
    const b = ledger.append({ missionId: 'msn-001', eventType: 'MISSION_STATE_RUNNING', payload: {} });
    const c = ledger.append({ missionId: 'msn-002', eventType: 'MISSION_CREATED', payload: { title: 'B' } });

    assert.deepEqual([a.sequence, b.sequence, c.sequence], [1, 2, 3]);
    assert.match(a.currentHash, /^[0-9a-f]{64}$/);
    assert.equal(a.prevHash, GENESIS_HASH);
    assert.equal(b.prevHash, a.currentHash);
    // The chain is global, so a different mission still links to the last head.
    assert.equal(c.prevHash, b.currentHash);
    assert.equal(ledger.headHash(), c.currentHash);
    assert.equal(ledger.verify().valid, true);
  } finally {
    ledger.close();
    cleanup();
  }
});

test('the database runs in WAL mode', () => {
  const { ledger, dbPath, cleanup } = tempLedger();
  try {
    const probe = new DatabaseSync(dbPath);
    const mode = probe.prepare('PRAGMA journal_mode').get() as { journal_mode: string };
    probe.close();
    assert.equal(mode.journal_mode, 'wal');
  } finally {
    ledger.close();
    cleanup();
  }
});

test('editing a stored payload breaks verification at that sequence', () => {
  const { ledger, dbPath, cleanup } = tempLedger();
  try {
    ledger.append({ missionId: 'msn-001', eventType: 'MISSION_CREATED', payload: { title: 'A' } });
    ledger.append({ missionId: 'msn-001', eventType: 'MISSION_STATE_RUNNING', payload: {} });
    ledger.close();

    const attacker = new DatabaseSync(dbPath);
    attacker
      .prepare('UPDATE ledger_events SET payload = ? WHERE sequence = 1')
      .run(JSON.stringify({ title: 'TAMPERED' }));
    attacker.close();

    const reopened = new Ledger(dbPath);
    const report = reopened.verify();
    reopened.close();

    assert.equal(report.valid, false);
    assert.equal(report.brokenAtSequence, 1);
    assert.match(report.reason ?? '', /recomputed digest/);
  } finally {
    cleanup();
  }
});

test('listing filters by mission and by cursor', () => {
  const { ledger, cleanup } = tempLedger();
  try {
    ledger.append({ missionId: 'msn-001', eventType: 'A', payload: {} });
    ledger.append({ missionId: 'msn-002', eventType: 'B', payload: {} });
    ledger.append({ missionId: 'msn-001', eventType: 'C', payload: {} });

    assert.equal(ledger.list({ missionId: 'msn-001' }).length, 2);
    assert.equal(ledger.list({ afterSequence: 2 }).length, 1);
    assert.equal(ledger.list({ limit: 1 }).length, 1);
  } finally {
    ledger.close();
    cleanup();
  }
});

test('hashing is independent of payload key order', () => {
  const { ledger, cleanup } = tempLedger();
  try {
    const event = ledger.append({
      missionId: 'msn-001',
      eventType: 'A',
      payload: { zeta: 1, alpha: { nested: true, another: 2 } },
    });
    // Verification recomputes the digest from the round-tripped JSON, whose key
    // order need not match the original object.
    assert.equal(ledger.verify().valid, true);
    assert.match(event.currentHash, /^[0-9a-f]{64}$/);
  } finally {
    ledger.close();
    cleanup();
  }
});
