export type AtelierEventType =
  | 'mission.created'
  | 'mission.started'
  | 'mission.paused'
  | 'mission.resumed'
  | 'mission.completed'
  | 'mission.failed'
  | 'mission.harakiri'
  | 'plan.created'
  | 'plan.updated'
  | 'task.created'
  | 'task.started'
  | 'task.progress'
  | 'task.blocked'
  | 'task.completed'
  | 'task.failed'
  | 'agent.spawned'
  | 'agent.started'
  | 'agent.heartbeat'
  | 'agent.waiting'
  | 'agent.completed'
  | 'agent.failed'
  | 'agent.cancelled'
  | 'agent.quarantined'
  | 'delegation.created'
  | 'delegation.accepted'
  | 'delegation.completed'
  | 'delegation.rejected'
  | 'tool.requested'
  | 'tool.approved'
  | 'tool.denied'
  | 'tool.started'
  | 'tool.completed'
  | 'tool.failed'
  | 'terminal.session_started'
  | 'terminal.command_requested'
  | 'terminal.command_started'
  | 'terminal.stdout'
  | 'terminal.stderr'
  | 'terminal.command_completed'
  | 'terminal.session_closed'
  | 'browser.session_started'
  | 'browser.navigation'
  | 'browser.frame'
  | 'browser.download'
  | 'browser.error'
  | 'browser.session_closed'
  | 'file.created'
  | 'file.modified'
  | 'file.deleted'
  | 'file.diff_created'
  | 'approval.requested'
  | 'approval.resolved'
  | 'evidence.created'
  | 'verification.started'
  | 'verification.completed'
  | 'pinocchio.updated'
  | 'takeover.requested'
  | 'takeover.ready'
  | 'takeover.active'
  | 'takeover.released'
  | 'takeover.failed'
  | 'stream.redaction'
  | 'stream.retention_applied'
  | 'runtime.warning';

export interface AtelierEvent {
  event_id: string;
  mission_id: string;
  run_id: string;
  agent_id: string;
  parent_agent_id?: string;
  event_type: AtelierEventType;
  sequence: number;
  timestamp: string;
  payload: Record<string, any>;
  evidence_ref?: string;
  source_ledger_sequence: number;
  previous_event_hash: string;
  event_hash: string;
  redaction_applied: boolean;
}

export type AgentStatus =
  | 'SPAWNED'
  | 'IDLE'
  | 'RUNNING'
  | 'WAITING'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCELLED'
  | 'QUARANTINED'
  | 'HARAKIRI';

export interface AgentNode {
  id: string;
  name: string;
  type: 'COORDINATOR' | 'RESEARCHER' | 'BUILDER' | 'VERIFIER' | 'BROWSER_SCOUT' | 'TRUST_COUNCIL';
  parentId?: string;
  status: AgentStatus;
  activeTask?: string;
  activeTool?: string;
  uptimeSeconds: number;
  lastHeartbeat: string;
  costUSD: number;
  tokensUsed: number;
  workspacePath: string;
  capabilities: string[];
  verificationResult: 'PENDING' | 'PASSED' | 'REJECTED';
  confidenceScore: number;
}

export type MissionTaskStatus =
  | 'PENDING'
  | 'READY'
  | 'RUNNING'
  | 'WAITING'
  | 'BLOCKED'
  | 'VERIFYING'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCELLED';

export interface MissionTask {
  task_id: string;
  mission_id: string;
  parent_task_id?: string;
  owner_agent_id: string;
  title: string;
  description: string;
  status: MissionTaskStatus;
  dependencies: string[];
  progress_percent: number;
  blocker?: string;
  estimated_cost: number;
  actual_cost: number;
  estimated_duration: number;
  started_at?: string;
  completed_at?: string;
  evidence_refs: string[];
}

export interface TerminalChunk {
  session_id: string;
  command_id: string;
  agent_id: string;
  stream: 'stdout' | 'stderr';
  text: string;
  sequence: number;
  timestamp: string;
  truncated: boolean;
  working_dir: string;
  exit_code?: number;
  capability?: string;
}

export interface BrowserFrame {
  session_id: string;
  agent_id: string;
  url: string;
  title: string;
  frame_hash: string;
  frame_data_url: string;
  timestamp: string;
  fps: number;
  is_idle: boolean;
}

export interface BrowserSession {
  session_id: string;
  agent_id: string;
  current_url: string;
  title: string;
  navigation_history: string[];
  frames: BrowserFrame[];
  downloads: Array<{ filename: string; sizeBytes: number; sha256: string }>;
  errors: Array<{ timestamp: string; message: string }>;
  takeover_state: boolean;
}

export interface FileChange {
  file_id: string;
  path: string;
  workspace: string;
  agent_id: string;
  change_type: 'created' | 'modified' | 'deleted' | 'renamed';
  sha256_before: string;
  sha256_after: string;
  size_bytes: number;
  unified_diff: string;
  task_id: string;
  verified: boolean;
  timestamp: string;
}

export type TakeoverStatus =
  | 'NONE'
  | 'REQUESTED'
  | 'PAUSING'
  | 'CHECKPOINTING'
  | 'READY'
  | 'ACTIVE'
  | 'RELEASING'
  | 'FAILED';

export interface TakeoverState {
  status: TakeoverStatus;
  operatorId?: string;
  targetAgentId?: string;
  requestedAt?: string;
  checkpointHash?: string;
  notes?: string;
  interventions: Array<{ timestamp: string; action: string; details: string }>;
}

export interface ReplayManifest {
  mission_id: string;
  first_sequence: number;
  last_sequence: number;
  event_count: number;
  ledger_checkpoint: string;
  integrity_valid: boolean;
  missing_frames: number;
  started_at: string;
  completed_at?: string;
}

export type ConnectionStatus =
  | 'LIVE'
  | 'RECONNECTING'
  | 'RECOVERING'
  | 'OFFLINE'
  | 'INTEGRITY ERROR';

export interface TelemetryHealth {
  status: ConnectionStatus;
  lastSequence: number;
  totalEvents: number;
  latencyMs: number;
  redactionCount: number;
  reconnectCount: number;
  gatewayHost: string;
  gatewayPort: number;
}

export interface ExecutionNarrative {
  agent_id: string;
  task_id: string;
  summary: string;
  current_action: string;
  next_expected_action: string;
  blocker?: string;
  confidence: number;
}
