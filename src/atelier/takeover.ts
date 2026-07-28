import { TakeoverState, TakeoverStatus } from './types';

export class TakeoverManager {
  private state: TakeoverState = {
    status: 'NONE',
    interventions: [],
  };

  public getState(): TakeoverState {
    return { ...this.state };
  }

  public async requestTakeover(operatorId: string, targetAgentId: string): Promise<TakeoverState> {
    this.state.status = 'REQUESTED';
    this.state.operatorId = operatorId;
    this.state.targetAgentId = targetAgentId;
    this.state.requestedAt = new Date().toISOString();

    // Step 1: Pausing agent
    await this.delay(500);
    this.state.status = 'PAUSING';

    // Step 2: Checkpointing workspace
    await this.delay(600);
    this.state.status = 'CHECKPOINTING';
    this.state.checkpointHash = `sha256_checkpoint_${Date.now()}_takeover_safe`;

    // Step 3: Ready
    await this.delay(400);
    this.state.status = 'READY';

    // Step 4: Active operator control granted
    await this.delay(300);
    this.state.status = 'ACTIVE';

    this.recordIntervention('TAKEOVER_INITIATED', `Przejęto bezpośrednią kontrolę operatora nad agentem ${targetAgentId}.`);
    return this.getState();
  }

  public recordIntervention(action: string, details: string) {
    this.state.interventions.push({
      timestamp: new Date().toISOString(),
      action,
      details,
    });
  }

  public async releaseTakeover(): Promise<TakeoverState> {
    if (this.state.status !== 'ACTIVE') return this.getState();

    this.state.status = 'RELEASING';
    this.recordIntervention('TAKEOVER_RELEASED', 'Oddano kontrolę. Zapisano checkpoint zmian operatora.');

    await this.delay(800);
    this.state.status = 'NONE';
    this.state.checkpointHash = `sha256_release_checkpoint_${Date.now()}`;
    return this.getState();
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export const globalTakeoverManager = new TakeoverManager();
