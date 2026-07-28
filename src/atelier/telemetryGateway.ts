import { AtelierEvent, ConnectionStatus, TelemetryHealth } from './types';
import { globalEventStore } from './eventStore';

export type EventListener = (event: AtelierEvent) => void;
export type StatusListener = (health: TelemetryHealth) => void;

export class TelemetryGateway {
  private status: ConnectionStatus = 'LIVE';
  private lastSequence: number = 0;
  private reconnectCount: number = 0;
  private latencyMs: number = 4;
  private eventListeners: Set<EventListener> = new Set();
  private statusListeners: Set<StatusListener> = new Set();
  private intervalTimer: any = null;

  constructor() {
    this.lastSequence = globalEventStore.getLatestSequence('msn-001');
    this.startGatewayHeartbeat();
  }

  public subscribeEvents(listener: EventListener): () => void {
    this.eventListeners.add(listener);
    return () => this.eventListeners.delete(listener);
  }

  public subscribeStatus(listener: StatusListener): () => void {
    this.statusListeners.add(listener);
    // Initial status broadcast
    listener(this.getHealth());
    return () => this.statusListeners.delete(listener);
  }

  public getHealth(): TelemetryHealth {
    return {
      status: this.status,
      lastSequence: this.lastSequence,
      totalEvents: globalEventStore.getTotalEventCount(),
      latencyMs: this.latencyMs,
      redactionCount: globalEventStore.getRedactionCount(),
      reconnectCount: this.reconnectCount,
      gatewayHost: '127.0.0.1',
      gatewayPort: 8001,
    };
  }

  private notifyStatusChange() {
    const health = this.getHealth();
    this.statusListeners.forEach((fn) => fn(health));
  }

  public triggerSimulatedReconnect(afterSeq?: number) {
    this.status = 'RECONNECTING';
    this.reconnectCount++;
    this.notifyStatusChange();

    setTimeout(() => {
      this.status = 'RECOVERING';
      this.notifyStatusChange();

      const cursor = afterSeq ?? this.lastSequence;
      const missedEvents = globalEventStore.getEventsAfterCursor('msn-001', cursor);

      // Replay missed events sequentially
      missedEvents.forEach((evt) => {
        this.lastSequence = evt.sequence;
        this.eventListeners.forEach((fn) => fn(evt));
      });

      setTimeout(() => {
        this.status = 'LIVE';
        this.notifyStatusChange();
      }, 800);
    }, 1200);
  }

  public triggerSimulatedDisconnect() {
    this.status = 'OFFLINE';
    this.notifyStatusChange();
  }

  public triggerSimulatedIntegrityError() {
    this.status = 'INTEGRITY ERROR';
    this.notifyStatusChange();
  }

  public emitEvent(evt: AtelierEvent) {
    if (this.status !== 'LIVE' && this.status !== 'RECOVERING') return;

    // Check sequence gap
    if (evt.sequence > this.lastSequence + 1) {
      console.warn(`[TELEMETRY] Sequence gap detected: expected ${this.lastSequence + 1}, got ${evt.sequence}`);
      this.triggerSimulatedReconnect(this.lastSequence);
      return;
    }

    this.lastSequence = evt.sequence;
    this.eventListeners.forEach((fn) => fn(evt));
    this.notifyStatusChange();
  }

  private startGatewayHeartbeat() {
    if (this.intervalTimer) clearInterval(this.intervalTimer);

    this.intervalTimer = setInterval(() => {
      if (this.status === 'LIVE') {
        // Generate heartbeats or random low latency updates
        this.latencyMs = Math.floor(Math.random() * 6) + 3;
        this.notifyStatusChange();
      }
    }, 3000);
  }

  public destroy() {
    if (this.intervalTimer) clearInterval(this.intervalTimer);
  }
}

export const globalTelemetryGateway = new TelemetryGateway();
