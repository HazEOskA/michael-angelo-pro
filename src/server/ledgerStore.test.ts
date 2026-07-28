import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { GENESIS_HASH, resolveLedgerLocation } from './ledger';
import { MemoryLedger, createLedger } from './ledgerStore';

function withDataDir<T>(value: string | undefined, fn: () => T): T {
  const previous = process.env.MICHAEL_ANGELO_DATA_DIR;
  if (value === undefined) delete process.env.MICHAEL_ANGELO_DATA_DIR;
  else process.env.MICHAEL_ANGELO_DATA_DIR = value;
  try {
    return fn();
  } finally {
    if (previous === undefined) delete process.env.MICHAEL_ANGELO_DATA_DIR;
    else process.env.MICHAEL_ANGELO_DATA_DIR = previous;
  }
}

test('a writable data directory is reported as durable', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'ma-loc-'));
  try {
    const location = withDataDir(dir, resolveLedgerLocation);
    assert.equal(location.durable, true);
    assert.equal(location.kind, 'persistent-volume');
    assert.equal(location.path, path.join(dir, 'ledger.db'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('an unwritable data directory falls back to temp and is reported as ephemeral', () => {
  // /proc rejects directory creation, which stands in for the read-only
  // filesystem of a serverless runtime.
  const location = withDataDir('/proc/self/michael-angelo-cannot-write', resolveLedgerLocation);
  assert.equal(location.durable, false);
  assert.equal(location.kind, 'ephemeral-tmp');
  assert.ok(location.reason, 'an ephemeral location must explain itself');
});

test('createLedger yields a working store for a valid location', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'ma-store-'));
  try {
    const { store, location } = createLedger(
      withDataDir(dir, resolveLedgerLocation)
    );
    const event = store.append({ missionId: 'msn-001', eventType: 'A', payload: {} });
    assert.match(event.currentHash, /^[0-9a-f]{64}$/);
    assert.equal(store.verify().valid, true);
    assert.equal(location.durable, true);
    store.close();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the in-memory fallback keeps the same real hash chain', () => {
  const store = new MemoryLedger();

  assert.equal(store.headHash(), GENESIS_HASH);
  const a = store.append({ missionId: 'msn-001', eventType: 'A', payload: { n: 1 } });
  const b = store.append({ missionId: 'msn-002', eventType: 'B', payload: { n: 2 } });

  assert.match(a.currentHash, /^[0-9a-f]{64}$/);
  assert.equal(a.prevHash, GENESIS_HASH);
  assert.equal(b.prevHash, a.currentHash);
  assert.equal(store.headHash(), b.currentHash);
  assert.equal(store.verify().valid, true);
  assert.equal(store.count(), 2);
  assert.equal(store.list({ missionId: 'msn-002' }).length, 1);
  assert.equal(store.list({ afterSequence: 1 }).length, 1);

  store.close();
  assert.equal(store.count(), 0);
});

test('createLedger falls back to memory when the database cannot be opened', () => {
  // A path whose parent cannot be created forces the SQLite constructor to throw.
  const { store, location } = createLedger({
    path: '/proc/self/nope/ledger.db',
    durable: true,
    kind: 'persistent-volume',
  });

  assert.equal(location.durable, false);
  assert.equal(location.kind, 'memory');
  assert.ok(location.reason);

  const event = store.append({ missionId: 'msn-001', eventType: 'A', payload: {} });
  assert.match(event.currentHash, /^[0-9a-f]{64}$/);
  assert.equal(store.verify().valid, true);
  store.close();
});
