/**
 * Durable append-only ledger.
 *
 * The kernel documents an evidence-first runtime backed by SQLite in WAL mode
 * with a cryptographic hash chain (ARCHITECTURE_LOCK_v0.1.md, THREAT_MODEL.md).
 * This module is that store: every event is hashed with real SHA-256 over its
 * canonical serialisation plus its predecessor's hash, so any tampering with a
 * historical row breaks verification from that row onward.
 */

import { createHash, randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

export const GENESIS_HASH = '0'.repeat(64);

export interface LedgerEventInput {
  missionId: string;
  eventType: string;
  payload: Record<string, unknown>;
  actor?: string;
}

export interface LedgerEventRow {
  sequence: number;
  eventId: string;
  missionId: string;
  eventType: string;
  actor: string;
  timestamp: string;
  payload: Record<string, unknown>;
  prevHash: string;
  currentHash: string;
}

export interface IntegrityReport {
  valid: boolean;
  checkedEvents: number;
  brokenAtSequence?: number;
  reason?: string;
  headHash: string;
}

interface RawRow {
  sequence: number;
  event_id: string;
  mission_id: string;
  event_type: string;
  actor: string;
  timestamp: string;
  payload: string;
  prev_hash: string;
  current_hash: string;
}

/**
 * Canonical serialisation for hashing: object keys are emitted in sorted order
 * at every depth so an identical event always produces an identical digest,
 * regardless of the key order a caller happened to use.
 */
function canonicalize(value: unknown): string {
  if (value === null || typeof value !== 'object') return JSON.stringify(value) ?? 'null';
  if (Array.isArray(value)) return `[${value.map(canonicalize).join(',')}]`;
  const entries = Object.keys(value as Record<string, unknown>)
    .sort()
    .map((key) => `${JSON.stringify(key)}:${canonicalize((value as Record<string, unknown>)[key])}`);
  return `{${entries.join(',')}}`;
}

export function computeEventHash(fields: {
  sequence: number;
  eventId: string;
  missionId: string;
  eventType: string;
  actor: string;
  timestamp: string;
  payload: unknown;
  prevHash: string;
}): string {
  const preimage = canonicalize({
    sequence: fields.sequence,
    event_id: fields.eventId,
    mission_id: fields.missionId,
    event_type: fields.eventType,
    actor: fields.actor,
    timestamp: fields.timestamp,
    payload: fields.payload,
    prev_hash: fields.prevHash,
  });
  return createHash('sha256').update(preimage, 'utf8').digest('hex');
}

function toRow(raw: RawRow): LedgerEventRow {
  return {
    sequence: raw.sequence,
    eventId: raw.event_id,
    missionId: raw.mission_id,
    eventType: raw.event_type,
    actor: raw.actor,
    timestamp: raw.timestamp,
    payload: JSON.parse(raw.payload),
    prevHash: raw.prev_hash,
    currentHash: raw.current_hash,
  };
}

export class Ledger {
  private db: DatabaseSync;

  constructor(dbPath: string) {
    if (dbPath !== ':memory:') {
      mkdirSync(path.dirname(dbPath), { recursive: true });
    }
    this.db = new DatabaseSync(dbPath);

    // WAL keeps readers non-blocking while the daemon appends; NORMAL sync is
    // the documented durability/throughput trade-off for a WAL database.
    this.db.exec('PRAGMA journal_mode = WAL');
    this.db.exec('PRAGMA synchronous = NORMAL');
    this.db.exec('PRAGMA foreign_keys = ON');
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS ledger_events (
        sequence     INTEGER PRIMARY KEY AUTOINCREMENT,
        event_id     TEXT NOT NULL UNIQUE,
        mission_id   TEXT NOT NULL,
        event_type   TEXT NOT NULL,
        actor        TEXT NOT NULL,
        timestamp    TEXT NOT NULL,
        payload      TEXT NOT NULL,
        prev_hash    TEXT NOT NULL,
        current_hash TEXT NOT NULL UNIQUE
      )
    `);
    this.db.exec('CREATE INDEX IF NOT EXISTS idx_ledger_mission ON ledger_events (mission_id, sequence)');
  }

  /** Hash of the newest event, or the genesis constant on an empty ledger. */
  public headHash(): string {
    const row = this.db
      .prepare('SELECT current_hash FROM ledger_events ORDER BY sequence DESC LIMIT 1')
      .get() as { current_hash: string } | undefined;
    return row?.current_hash ?? GENESIS_HASH;
  }

  public append(input: LedgerEventInput): LedgerEventRow {
    const prevHash = this.headHash();
    const eventId = randomUUID();
    const timestamp = new Date().toISOString();
    const actor = input.actor ?? 'michael-kernel';

    // AUTOINCREMENT hands out the sequence, but the hash has to cover it, so the
    // row is inserted first and then sealed inside one transaction.
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const insert = this.db.prepare(
        `INSERT INTO ledger_events
           (event_id, mission_id, event_type, actor, timestamp, payload, prev_hash, current_hash)
         VALUES (?, ?, ?, ?, ?, ?, ?, '')`
      );
      const result = insert.run(
        eventId,
        input.missionId,
        input.eventType,
        actor,
        timestamp,
        JSON.stringify(input.payload),
        prevHash
      );
      const sequence = Number(result.lastInsertRowid);

      const currentHash = computeEventHash({
        sequence,
        eventId,
        missionId: input.missionId,
        eventType: input.eventType,
        actor,
        timestamp,
        payload: input.payload,
        prevHash,
      });

      this.db
        .prepare('UPDATE ledger_events SET current_hash = ? WHERE sequence = ?')
        .run(currentHash, sequence);
      this.db.exec('COMMIT');

      return {
        sequence,
        eventId,
        missionId: input.missionId,
        eventType: input.eventType,
        actor,
        timestamp,
        payload: input.payload,
        prevHash,
        currentHash,
      };
    } catch (error) {
      this.db.exec('ROLLBACK');
      throw error;
    }
  }

  public list(options: { missionId?: string; afterSequence?: number; limit?: number } = {}): LedgerEventRow[] {
    const limit = Math.min(Math.max(options.limit ?? 200, 1), 1000);
    const after = options.afterSequence ?? 0;

    const raw = options.missionId
      ? (this.db
          .prepare(
            'SELECT * FROM ledger_events WHERE mission_id = ? AND sequence > ? ORDER BY sequence ASC LIMIT ?'
          )
          .all(options.missionId, after, limit) as unknown as RawRow[])
      : (this.db
          .prepare('SELECT * FROM ledger_events WHERE sequence > ? ORDER BY sequence ASC LIMIT ?')
          .all(after, limit) as unknown as RawRow[]);

    return raw.map(toRow);
  }

  public count(): number {
    const row = this.db.prepare('SELECT COUNT(*) AS n FROM ledger_events').get() as { n: number };
    return row.n;
  }

  /**
   * Recomputes every digest and re-walks the chain. A row edited directly in the
   * database fails here even though its stored `prev_hash` still lines up.
   */
  public verify(): IntegrityReport {
    const rows = this.db
      .prepare('SELECT * FROM ledger_events ORDER BY sequence ASC')
      .all() as unknown as RawRow[];

    let expectedPrev = GENESIS_HASH;
    for (const raw of rows) {
      if (raw.prev_hash !== expectedPrev) {
        return {
          valid: false,
          checkedEvents: rows.length,
          brokenAtSequence: raw.sequence,
          reason: 'prev_hash does not match the preceding event hash',
          headHash: this.headHash(),
        };
      }

      const recomputed = computeEventHash({
        sequence: raw.sequence,
        eventId: raw.event_id,
        missionId: raw.mission_id,
        eventType: raw.event_type,
        actor: raw.actor,
        timestamp: raw.timestamp,
        payload: JSON.parse(raw.payload),
        prevHash: raw.prev_hash,
      });
      if (recomputed !== raw.current_hash) {
        return {
          valid: false,
          checkedEvents: rows.length,
          brokenAtSequence: raw.sequence,
          reason: 'stored hash does not match the recomputed digest (payload tampered)',
          headHash: this.headHash(),
        };
      }

      expectedPrev = raw.current_hash;
    }

    return { valid: true, checkedEvents: rows.length, headHash: expectedPrev };
  }

  public close() {
    this.db.close();
  }
}
