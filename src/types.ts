export type MissionMode = 'PAINTER' | 'ARCHITECT';

export type MissionState =
  | 'CREATED'
  | 'QUEUED'
  | 'LEASED'
  | 'RUNNING'
  | 'VERIFYING'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCELLED'
  | 'HARAKIRI';

export type MichaelMood = 'IDLE' | 'PAINTER' | 'ARCHITECT' | 'VERIFYING' | 'HARAKIRI' | 'ALERT';

export interface MichaelState {
  currentMood: MichaelMood;
  activeMissionId?: string;
  thoughtProcess: string;
  heartbeatCount: number;
  daemonUptimeSeconds: number;
  activeLeases: number;
  lastVerifiedHash: string;
}

export interface CapabilityGrant {
  id: string;
  name: string;
  type: 'read' | 'write' | 'network' | 'process' | 'materialize';
  allowed: boolean;
  scope: string;
}

export interface SafetyGate {
  gateNumber: number;
  name: string;
  latinName: string;
  description: string;
  status: 'PASSED' | 'FAILED' | 'PENDING' | 'REVOKED';
  vitruvianBodyPart: 'head' | 'chest' | 'left_arm' | 'right_arm' | 'pelvis' | 'left_leg' | 'right_leg';
  rule: string;
  failureAction: string;
}

export interface DelegationContract {
  missionId: string;
  workerId: 'michael-local' | 'hermes-local';
  objective: string;
  inputArtifacts: string[];
  allowedTools: string[];
  deniedTools: string[];
  workspace: string;
  timeoutSeconds: number;
  budgetCredits: number;
  expectedOutput: string;
  acceptanceCriteria: string[];
}

export interface HermesBridgeConfig {
  workerId: string;
  status: 'HEALTHY' | 'BUSY' | 'OFFLINE' | 'REVOKED';
  trustScore: number;
  allowedTasks: string[];
  deniedTasks: string[];
  lastConfidenceScore: number;
  processPid?: number;
  environmentIsolated: boolean;
}

export interface Mission {
  id: string;
  title: string;
  objective: string;
  mode: MissionMode;
  state: MissionState;
  createdAt: string;
  updatedAt: string;
  assignedWorker: 'michael-local' | 'hermes-local';
  progressPercentage: number;
  idempotencyKey: string;
  capabilities: CapabilityGrant[];
  proofHash?: string;
  ledgerEventCount: number;
  lastLog: string;
  logs: Array<{ timestamp: string; level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS'; message: string }>;
  delegationContract?: DelegationContract;
  evidenceArtifacts: Array<{ name: string; sha256: string; sizeBytes: number }>;
}

export interface LedgerEvent {
  sequence: number;
  eventId: string;
  missionId: string;
  eventType: string;
  timestamp: string;
  prevHash: string;
  currentHash: string;
  payload: Record<string, any>;
}

export interface WatcherItem {
  id: string;
  name: string;
  type: 'http_status_changed' | 'file_content_hash_changed';
  target: string;
  baselineValue: string;
  currentValue: string;
  matchesConsecutive: number;
  requiredMatches: number;
  status: 'ACTIVE' | 'TRIGGERED' | 'PAUSED';
  dailyBudgetRemaining: number;
  lastChecked: string;
}

export interface CortexModel {
  id: string;
  name: string;
  provider: string;
  alias: string;
  tier: 'Fast' | 'Reasoning' | 'Multimodal' | 'Local';
  latencyMs: number;
  active: boolean;
  maxTokens: number;
  temperature: number;
}

export interface CodeDaVinciRule {
  id: string;
  section: string;
  title: string;
  latinSubtitle: string;
  description: string;
  invariantText: string;
  bodyAnchor: 'head' | 'chest' | 'left_arm' | 'right_arm' | 'pelvis' | 'left_leg' | 'right_leg';
  status: 'ACTIVE_GUARD' | 'VERIFIED' | 'ENFORCED';
}
