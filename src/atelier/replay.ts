import { AtelierEvent, ReplayManifest } from './types';
import { globalEventStore } from './eventStore';

export class ReplayEngine {
  private currentSeq: number = 1;
  private isPlaying: boolean = false;
  private speedMultiplier: number = 1;
  private timer: any = null;
  private onStepCallback?: (seq: number, event?: AtelierEvent) => void;
  private onStopCallback?: () => void;

  public startReplay(
    missionId: string,
    onStep: (seq: number, event?: AtelierEvent) => void
  ): ReplayManifest {
    this.onStepCallback = onStep;
    const events = globalEventStore.getEventsForMission(missionId);
    const integrity = globalEventStore.verifyIntegrity(missionId);

    const manifest: ReplayManifest = {
      mission_id: missionId,
      first_sequence: events.length > 0 ? events[0].sequence : 1,
      last_sequence: events.length > 0 ? events[events.length - 1].sequence : 1,
      event_count: events.length,
      ledger_checkpoint: events.length > 0 ? events[events.length - 1].event_hash : 'GENESIS',
      integrity_valid: integrity.valid,
      missing_frames: integrity.valid ? 0 : 1,
      started_at: events.length > 0 ? events[0].timestamp : new Date().toISOString(),
      completed_at: events.length > 0 ? events[events.length - 1].timestamp : undefined,
    };

    this.currentSeq = manifest.first_sequence;
    return manifest;
  }

  /**
   * @param onStop invoked when playback halts on its own at the last frame, so
   *               the UI can drop out of the "playing" state.
   */
  public play(missionId: string, onStop?: () => void) {
    if (this.isPlaying) return;

    const events = globalEventStore.getEventsForMission(missionId);
    if (events.length === 0) return;

    const firstSeq = events[0].sequence;
    const maxSeq = events[events.length - 1].sequence;

    // Replaying from the end restarts the run instead of stalling.
    if (this.currentSeq >= maxSeq) {
      this.currentSeq = firstSeq;
    }

    this.isPlaying = true;
    this.onStopCallback = onStop;
    this.startTicking(events, maxSeq);
  }

  private startTicking(events: AtelierEvent[], maxSeq: number) {
    if (this.timer) clearInterval(this.timer);

    this.timer = setInterval(() => {
      if (this.currentSeq >= maxSeq) {
        this.pause();
        return;
      }
      this.currentSeq++;
      const currentEvt = events.find((e) => e.sequence === this.currentSeq);
      if (this.onStepCallback) {
        this.onStepCallback(this.currentSeq, currentEvt);
      }
    }, 1000 / this.speedMultiplier);
  }

  public pause() {
    const wasPlaying = this.isPlaying;
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    const onStop = this.onStopCallback;
    this.onStopCallback = undefined;
    if (wasPlaying && onStop) {
      onStop();
    }
  }

  public seek(seq: number, missionId: string) {
    this.pause();
    this.currentSeq = seq;
    const events = globalEventStore.getEventsForMission(missionId);
    const currentEvt = events.find((e) => e.sequence === seq);
    if (this.onStepCallback) {
      this.onStepCallback(seq, currentEvt);
    }
  }

  public setSpeed(multiplier: number, missionId?: string) {
    this.speedMultiplier = multiplier;

    // Restart the tick so a speed change applies to playback already in flight.
    if (this.isPlaying && missionId) {
      const events = globalEventStore.getEventsForMission(missionId);
      if (events.length > 0) {
        this.startTicking(events, events[events.length - 1].sequence);
      }
    }
  }

  public reconstructStateSnapshot(missionId: string, upToSequence: number) {
    const events = globalEventStore.getEventsForMission(missionId).filter((e) => e.sequence <= upToSequence);

    const activeAgents: Record<string, string> = {};
    const taskStatuses: Record<string, string> = {};
    const modifiedFiles: string[] = [];

    events.forEach((evt) => {
      if (evt.event_type === 'agent.started') {
        activeAgents[evt.agent_id] = 'RUNNING';
      } else if (['agent.completed', 'agent.failed', 'agent.harakiri'].includes(evt.event_type)) {
        activeAgents[evt.agent_id] = evt.event_type.split('.')[1].toUpperCase();
      }

      if (evt.event_type === 'task.created' && evt.payload.task_id) {
        taskStatuses[evt.payload.task_id] = 'PENDING';
      } else if (['task.started', 'task.completed', 'task.failed'].includes(evt.event_type) && evt.payload.task_id) {
        taskStatuses[evt.payload.task_id] = evt.event_type.split('.')[1].toUpperCase();
      }

      if (['file.created', 'file.modified'].includes(evt.event_type) && evt.payload.path) {
        if (!modifiedFiles.includes(evt.payload.path)) {
          modifiedFiles.push(evt.payload.path);
        }
      }
    });

    return {
      sequence: upToSequence,
      event_count: events.length,
      activeAgents,
      taskStatuses,
      modifiedFiles,
    };
  }

  public getCurrentSequence(): number {
    return this.currentSeq;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const globalReplayEngine = new ReplayEngine();
