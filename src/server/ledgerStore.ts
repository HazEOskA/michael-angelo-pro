/**
 * Ledger storage selection.
 *
 * `node:sqlite` is still flagged experimental, and the serverless runtimes this
 * app is deployed to do not all expose it. If the module is missing, the rest of
 * the API (sessions, chat) must keep working rather than failing at import time,
 * so this factory falls back to an in-memory chain that implements the same
 * contract — with the same real SHA-256 hashing — and reports itself as
 * non-durable.
 */

import { randomUUID } from 'node:crypto';
import {
  GENESIS_HASH,
  Ledger,
  computeEventHash,
  type IntegrityReport,
  type LedgerEventInput,
  type LedgerEventRow,
  type LedgerLocation,
} from './ledger';

export interface LedgerStore {
  headHash(): string;
  append(input: LedgerEventInput): LedgerEventRow;
  list(options?: { missionId?: string; afterSequence?: number; limit?: number }): LedgerEventRow[];
  count(): number;
  verify(): IntegrityReport;
  close(): void;
}

/** Same hash chain, held in process memory. Used only when SQLite is unavailable. */
export class MemoryLedger implements LedgerStore {
  private events: LedgerEventRow[] = [];

  public headHash(): string {
    return this.events[this.events.length - 1]?.currentHash ?? GENESIS_HASH;
  }

  public append(input: LedgerEventInput): LedgerEventRow {
    const prevHash = this.headHash();
    const sequence = this.events.length + 1;
    const eventId = randomUUID();
    const timestamp = new Date().toISOString();
    const actor = input.actor ?? 'michael-kernel';

    const event: LedgerEventRow = {
      sequence,
      eventId,
      missionId: input.missionId,
      eventType: input.eventType,
      actor,
      timestamp,
      payload: input.payload,
      prevHash,
      currentHash: computeEventHash({
        sequence,
        eventId,
        missionId: input.missionId,
        eventType: input.eventType,
        actor,
        timestamp,
        payload: input.payload,
        prevHash,
      }),
    };

    this.events.push(event);
    return event;
  }

  public list(options: { missionId?: string; afterSequence?: number; limit?: number } = {}): LedgerEventRow[] {
    const after = options.afterSequence ?? 0;
    const limit = Math.min(Math.max(options.limit ?? 200, 1), 1000);
    return this.events
      .filter((e) => e.sequence > after && (!options.missionId || e.missionId === options.missionId))
      .slice(0, limit);
  }

  public count(): number {
    return this.events.length;
  }

  public verify(): IntegrityReport {
    let expectedPrev = GENESIS_HASH;
    for (const event of this.events) {
      const recomputed = computeEventHash({
        sequence: event.sequence,
        eventId: event.eventId,
        missionId: event.missionId,
        eventType: event.eventType,
        actor: event.actor,
        timestamp: event.timestamp,
        payload: event.payload,
        prevHash: event.prevHash,
      });
      if (event.prevHash !== expectedPrev || recomputed !== event.currentHash) {
        return {
          valid: false,
          checkedEvents: this.events.length,
          brokenAtSequence: event.sequence,
          reason: 'in-memory chain inconsistency',
          headHash: this.headHash(),
        };
      }
      expectedPrev = event.currentHash;
    }
    return { valid: true, checkedEvents: this.events.length, headHash: expectedPrev };
  }

  public close() {
    this.events = [];
  }
}

export function createLedger(location: LedgerLocation): { store: LedgerStore; location: LedgerLocation } {
  try {
    return { store: new Ledger(location.path), location };
  } catch (error) {
    const reason =
      `Nie udało się otworzyć bazy SQLite (${(error as Error).message}). ` +
      'Rejestr działa w pamięci procesu — łańcuch nie przetrwa restartu.';
    console.error('[ledger] falling back to in-memory store:', error);
    return {
      store: new MemoryLedger(),
      location: { path: ':memory:', durable: false, kind: 'memory', reason },
    };
  }
}
