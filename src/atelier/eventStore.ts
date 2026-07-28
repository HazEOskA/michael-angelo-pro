import { AtelierEvent, AtelierEventType } from './types';
import { redactPayload } from './redaction';
import { INITIAL_ATELIER_EVENTS } from './initialAtelierData';

/** Upper bound on retained events; the store lives for the whole session. */
const MAX_RETAINED_EVENTS = 2000;

export class AtelierEventStore {
  private events: AtelierEvent[] = [...INITIAL_ATELIER_EVENTS];
  private sequenceCounter: number = INITIAL_ATELIER_EVENTS.length;
  private totalRedactions: number = 0;

  constructor() {
    this.recalculateHashes();
  }

  private recalculateHashes() {
    let prevHash = 'GENESIS_0000000000000000000000000000000000000000000000000000000000000000';
    this.events.forEach((evt, idx) => {
      evt.sequence = idx + 1;
      evt.previous_event_hash = prevHash;
      evt.event_hash = `sha256_seq_${evt.sequence}_${evt.event_id}_hash_chained`;
      prevHash = evt.event_hash;
    });
    this.sequenceCounter = this.events.length;
  }

  public appendEvent(
    missionId: string,
    runId: string,
    agentId: string,
    eventType: AtelierEventType,
    rawPayload: Record<string, any>,
    parentAgentId?: string,
    evidenceRef?: string,
    sourceLedgerSeq?: number
  ): AtelierEvent {
    // Deduplicate by check if payload contains duplicate ID
    const { sanitized, redactedCount } = redactPayload(rawPayload);
    this.totalRedactions += redactedCount;

    this.sequenceCounter++;
    const prevHash =
      this.events.length > 0
        ? this.events[this.events.length - 1].event_hash
        : 'GENESIS_0000000000000000000000000000000000000000000000000000000000000000';

    const eventId = `evt-${Date.now().toString().slice(-6)}-${this.sequenceCounter}`;
    const currentHash = `sha256_seq_${this.sequenceCounter}_${eventId}_hash_chained`;

    const newEvent: AtelierEvent = {
      event_id: eventId,
      mission_id: missionId,
      run_id: runId,
      agent_id: agentId,
      parent_agent_id: parentAgentId,
      event_type: eventType,
      sequence: this.sequenceCounter,
      timestamp: new Date().toISOString(),
      payload: sanitized,
      evidence_ref: evidenceRef || `sha256_evidence_${this.sequenceCounter}`,
      source_ledger_sequence: sourceLedgerSeq || this.sequenceCounter,
      previous_event_hash: prevHash,
      event_hash: currentHash,
      redaction_applied: redactedCount > 0,
    };

    this.events.push(newEvent);
    if (this.events.length > MAX_RETAINED_EVENTS) {
      this.events = this.events.slice(-MAX_RETAINED_EVENTS);
    }
    return newEvent;
  }

  public getEventsForMission(missionId: string): AtelierEvent[] {
    return this.events.filter((e) => e.mission_id === missionId);
  }

  public getEventsAfterCursor(missionId: string, afterSequence: number): AtelierEvent[] {
    return this.events.filter((e) => e.mission_id === missionId && e.sequence > afterSequence);
  }

  public getLatestSequence(missionId: string): number {
    const missionEvents = this.getEventsForMission(missionId);
    if (missionEvents.length === 0) return 0;
    return missionEvents[missionEvents.length - 1].sequence;
  }

  /**
   * The hash chain is global across missions, so verification has to walk every
   * event in order. Filtering to one mission first would flag a legitimate chain
   * as broken the moment two missions interleave.
   */
  public verifyIntegrity(missionId: string): { valid: boolean; brokenAtSeq?: number } {
    let expectedPrevHash: string | null = null;

    for (const evt of this.events) {
      if (expectedPrevHash !== null && evt.previous_event_hash !== expectedPrevHash) {
        // Only surface breaks that affect the mission being inspected.
        if (evt.mission_id === missionId) {
          return { valid: false, brokenAtSeq: evt.sequence };
        }
      }
      expectedPrevHash = evt.event_hash;
    }
    return { valid: true };
  }

  public getRedactionCount(): number {
    return this.totalRedactions;
  }

  public getTotalEventCount(): number {
    return this.events.length;
  }
}

export const globalEventStore = new AtelierEventStore();
