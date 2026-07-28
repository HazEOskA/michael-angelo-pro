import {
  MichaelState,
  Mission,
  SafetyGate,
  HermesBridgeConfig,
  LedgerEvent,
  WatcherItem,
  CortexModel,
  CodeDaVinciRule,
} from '../types';

import painterImg from '../assets/images/michael_painter_mode_1784873553665.jpg';
import architectImg from '../assets/images/michael_architect_mode_1784873568851.jpg';
import harakiriImg from '../assets/images/michael_harakiri_mode_1784873580295.jpg';
import vitruvianImg from '../assets/images/code_da_vinci_vitruvian_1784873592521.jpg';
import idleImg from '../assets/images/michael_idle_mode_1784873607184.jpg';

export const MICHAEL_IMAGES = {
  PAINTER: painterImg,
  ARCHITECT: architectImg,
  HARAKIRI: harakiriImg,
  VITRUVIAN: vitruvianImg,
  IDLE: idleImg,
  VERIFYING: architectImg,
  ALERT: harakiriImg,
};

export const INITIAL_MICHAEL_STATE: MichaelState = {
  currentMood: 'IDLE',
  activeMissionId: 'msn-001',
  thoughtProcess:
    'Michael Angelo Daemon 24/7 active. SQLite WAL transaction boundary locked. Awaiting mission queue signals.',
  heartbeatCount: 1482,
  daemonUptimeSeconds: 98420,
  activeLeases: 1,
  lastVerifiedHash: 'a8f3b92c109d4e5f7823b418a9023f89e71239c81203948e71b23940192384bc',
};

export const SAFETY_GATES: SafetyGate[] = [
  {
    gateNumber: 1,
    name: 'Brama I: Path-Confined Sandbox',
    latinName: 'Porta I: Ingressus Claustrum',
    description: 'Confines file and process execution to a strict mission sandbox path without external side-effects.',
    status: 'PASSED',
    vitruvianBodyPart: 'head',
    rule: 'PAINTER prototype execution strictly prohibited from root system paths and external network socket creation.',
    failureAction: 'Immediate process isolation and sandbox tear-down.',
  },
  {
    gateNumber: 2,
    name: 'Brama II: Mission-Bound Capabilities',
    latinName: 'Porta II: Auctoritas Limitata',
    description: 'Requires explicit grant declaration for every disk write, network fetch, or subprocess launch.',
    status: 'PASSED',
    vitruvianBodyPart: 'chest',
    rule: 'No capability grant may be issued directly by LLM proposal without Michael Angelo Verifier signature.',
    failureAction: 'Revocate all current mission tokens; transition to FAILED state.',
  },
  {
    gateNumber: 3,
    name: 'Brama III: Pinocchio Integrity Check',
    latinName: 'Porta III: Veritas Pinoculus',
    description: 'Validates worker output declarations against physical execution evidence and output schema.',
    status: 'PASSED',
    vitruvianBodyPart: 'left_arm',
    rule: 'Worker output text confidence must exceed 0.92. Unparsed or ambiguous status fails closed.',
    failureAction: 'Flag as hallucinated attempt; discard proposal.',
  },
  {
    gateNumber: 4,
    name: 'Brama IV: SHA-256 Ledger Chaining',
    latinName: 'Porta IV: Catenatio Cryptographica',
    description: 'Every state transition and evidence artifact is atomically appended to SQLite WAL with SHA-256 hash chaining.',
    status: 'PASSED',
    vitruvianBodyPart: 'right_arm',
    rule: 'State mutation and ledger event insertion share a single BEGIN IMMEDIATE transaction.',
    failureAction: 'Rollback SQLite transaction; prevent state divergence.',
  },
  {
    gateNumber: 5,
    name: 'Brama V: Independent APR Verifier',
    latinName: 'Porta V: Iudicium Libera',
    description: 'COMPLETED state requires positive verification by the independent Michael Angelo Verifier module.',
    status: 'PASSED',
    vitruvianBodyPart: 'pelvis',
    rule: 'A worker claim of "success" is strictly uncredited until APR evidence is verified independently.',
    failureAction: 'Reject transition to COMPLETED; return to VERIFYING or RETRY_SCHEDULED.',
  },
  {
    gateNumber: 6,
    name: 'Brama VI: Harakiri Killswitch',
    latinName: 'Porta VI: Exscissio Subita',
    description: 'Immediate atomic cancellation, capability revocation, process termination, and evidence securing.',
    status: 'PASSED',
    vitruvianBodyPart: 'left_leg',
    rule: 'HARAKIRI command overrides all leases, terminates child processes, secures artifacts, and destroys sandbox.',
    failureAction: 'Sigkill remaining worker PIDs; issue emergency ledger alert.',
  },
  {
    gateNumber: 7,
    name: 'Brama VII: Self-Hashed Proof Bundle',
    latinName: 'Porta VII: Sigillum Integris',
    description: 'Materializes an immutable, self-referential cryptographic proof bundle upon successful mission closure.',
    status: 'PASSED',
    vitruvianBodyPart: 'right_leg',
    rule: 'Proof bundle contains full ledger trace, artifact SHA-256 checksums, and Verifier receipt.',
    failureAction: 'Seal mission as UNVERIFIED; mark proof bundle incomplete.',
  },
];

export const CODE_DA_VINCI_RULES: CodeDaVinciRule[] = [
  {
    id: 'cdv-01',
    section: 'De Proportionibus Systematis (Symmetry of Mind)',
    title: 'The Cortex Ratio & Source of Truth',
    latinSubtitle: 'Michael Angelo est Caput et Mens',
    description:
      'Michael Angelo is the sole Director, Scheduler, Verifier, and Source of Truth. No external worker or LLM proposal may alter system invariants.',
    invariantText:
      'As the head commands the limbs, Michael Angelo governs state transitions. Hermes and external agents operate under restricted delegation contracts.',
    bodyAnchor: 'head',
    status: 'ENFORCED',
  },
  {
    id: 'cdv-02',
    section: 'De Corde Rhythmi (Durable Pulse)',
    title: 'Durable 24/7 Heartbeat & SQLite WAL Ledger',
    latinSubtitle: 'Pulsus Perpetuus in Tabula Lapidea',
    description:
      'Orchestration and queue state persist in SQLite in WAL mode. Memory state is a transient projection; stone ledger is reality.',
    invariantText:
      'Every state mutation and evidence artifact shares a single atomic transaction with SHA-256 hash chaining.',
    bodyAnchor: 'chest',
    status: 'ENFORCED',
  },
  {
    id: 'cdv-03',
    section: 'De Modis Operandi (Painter vs Architect)',
    title: 'Duality of Creation: Painter Prototype & Architect Execution',
    latinSubtitle: 'Pictor Explorat, Architectus Aedificat',
    description:
      'PAINTER mode prototypes freely inside zero-side-effect sandboxes. ARCHITECT mode executes deterministic, gated, evidence-verified production changes.',
    invariantText:
      'PAINTER cannot receive materialize.write or external network grants. ARCHITECT demands 7 Safety Gates compliance.',
    bodyAnchor: 'left_arm',
    status: 'ACTIVE_GUARD',
  },
  {
    id: 'cdv-04',
    section: 'De Ponte Hermes (Restricted Delegation)',
    title: 'Hermes Worker Bridge Isolation Boundary',
    latinSubtitle: 'Nuntius Hermes in Fines Constrictus',
    description:
      'Hermes is a restricted subprocess worker for research, analysis, and draft proposals. It receives no secret keys or parent release keys.',
    invariantText:
      'Hermes output is untrusted input. Raw stdout/stderr are hashed and submitted to Pinocchio integrity check.',
    bodyAnchor: 'right_arm',
    status: 'ACTIVE_GUARD',
  },
  {
    id: 'cdv-05',
    section: 'De Integritate Pinoculi (Pinocchio Check)',
    title: 'Declaration vs Reality Verification',
    latinSubtitle: 'Naso Longo Mendacii Detectio',
    description:
      'Worker claims are tested against cryptographic hashes and acceptance criteria. Hallucinated reports fail closed.',
    invariantText:
      'Low parser-confidence scores trigger immediate job rejection and lease revocation.',
    bodyAnchor: 'pelvis',
    status: 'VERIFIED',
  },
  {
    id: 'cdv-06',
    section: 'De Gladio Harakiri (Sacred Killswitch)',
    title: 'Harakiri Termination & Evidence Securing',
    latinSubtitle: 'Mors Involuntaria Pro Protections',
    description:
      'Upon threat or emergency, HARAKIRI revokes tokens, kills subprocesses, secures evidence, and incinerates the sandbox.',
    invariantText:
      'Status mutation alone is incomplete HARAKIRI; zero surviving PIDs and secured proof must be verified.',
    bodyAnchor: 'left_leg',
    status: 'ENFORCED',
  },
  {
    id: 'cdv-07',
    section: 'De Fasce Probationis (Proof Bundle Seal)',
    title: 'Self-Hashed Cryptographic Proof Bundle',
    latinSubtitle: 'Probacio Inviolabilis et Aeterna',
    description:
      'Every completed mission outputs a self-contained ZIP/JSON Proof Bundle verified by independent APR algorithms.',
    invariantText:
      'The dashboard is a visual projection of backend state. It cannot issue capabilities or alter proof bundles.',
    bodyAnchor: 'right_leg',
    status: 'ENFORCED',
  },
];

export const INITIAL_HERMES_CONFIG: HermesBridgeConfig = {
  workerId: 'hermes-local',
  status: 'HEALTHY',
  trustScore: 0.94,
  allowedTasks: [
    'research',
    'code_analysis',
    'draft_generation',
    'plan_proposals',
    'read_only_review',
    'classification',
  ],
  deniedTasks: [
    'deploy_push_merge',
    'external_side_effects',
    'spending_credits',
    'production_mutation',
    'secret_access',
    'grant_capabilities',
    'complete_parent_mission',
  ],
  lastConfidenceScore: 0.98,
  processPid: 41029,
  environmentIsolated: true,
};

export const INITIAL_MISSIONS: Mission[] = [
  {
    id: 'msn-001',
    title: 'Cortex Model Fabric & System Health Synthesis',
    objective:
      'Analyze multi-model inference latencies, verify SQLite WAL integrity, and synthesize optimal routing thresholds for Gemini 2.5 Flash.',
    mode: 'PAINTER',
    state: 'RUNNING',
    createdAt: '2026-07-23 22:45:10 UTC',
    updatedAt: '2026-07-23 23:10:02 UTC',
    assignedWorker: 'michael-local',
    progressPercentage: 65,
    idempotencyKey: 'idemp-cortex-synth-20260723-001',
    capabilities: [
      { id: 'cap-1', name: 'process.read', type: 'read', allowed: true, scope: './src/michael_angelo' },
      { id: 'cap-2', name: 'ledger.append', type: 'write', allowed: true, scope: 'sqlite_wal' },
      { id: 'cap-3', name: 'network.external', type: 'network', allowed: false, scope: 'none' },
    ],
    proofHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    ledgerEventCount: 14,
    lastLog: '[PAINTER] Generating non-destructive simulation layout for Cortex Fabric latency comparison.',
    logs: [
      { timestamp: '22:45:10', level: 'INFO', message: 'Mission created with idempotency key idemp-cortex-synth-20260723-001' },
      { timestamp: '22:45:12', level: 'INFO', message: 'Brama I Path-confined sandbox initialized at ./sandbox/msn-001' },
      { timestamp: '22:50:00', level: 'INFO', message: 'Lease acquired by Michael Angelo local director process.' },
      { timestamp: '23:05:14', level: 'SUCCESS', message: 'Model latency benchmark complete. Gemini 2.5 Flash selected for real-time response.' },
      { timestamp: '23:10:02', level: 'INFO', message: '[PAINTER] Simulating zero-effect state graph.' },
    ],
    delegationContract: {
      missionId: 'msn-001',
      workerId: 'michael-local',
      objective: 'Cortex Fabric benchmarks and safe prototyping.',
      inputArtifacts: ['/artifacts/cortex_specs.json'],
      allowedTools: ['read_file', 'analyze_latency', 'compute_hash'],
      deniedTools: ['execute_shell', 'write_production', 'send_external_network'],
      workspace: './sandbox/msn-001',
      timeoutSeconds: 300,
      budgetCredits: 15,
      expectedOutput: 'Structured latency profile JSON and model route recommendation.',
      acceptanceCriteria: ['JSON schema valid', 'Zero external side effects', 'SHA-256 hash chained to ledger'],
    },
    evidenceArtifacts: [
      { name: 'cortex_benchmarks.json', sha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08', sizeBytes: 4096 },
      { name: 'wal_health_snapshot.bin', sha256: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8', sizeBytes: 16384 },
    ],
  },
  {
    id: 'msn-002',
    title: 'Durable Queue Catch-Up & Hermes Bridge Validation',
    objective:
      'Execute catch-up limited scheduling for 5 pending cron jobs, dispatch research sub-task to Hermes subprocess, and run independent APR Verifier.',
    mode: 'ARCHITECT',
    state: 'VERIFYING',
    createdAt: '2026-07-23 21:00:00 UTC',
    updatedAt: '2026-07-23 23:08:44 UTC',
    assignedWorker: 'hermes-local',
    progressPercentage: 90,
    idempotencyKey: 'idemp-queue-hermes-20260723-002',
    capabilities: [
      { id: 'cap-4', name: 'subprocess.hermes', type: 'process', allowed: true, scope: 'hermes-cli-bridge' },
      { id: 'cap-5', name: 'ledger.append', type: 'write', allowed: true, scope: 'sqlite_wal' },
      { id: 'cap-6', name: 'materialize.write', type: 'materialize', allowed: true, scope: './run-output/proof' },
    ],
    proofHash: '8f43b2a19e8c7d6543b2a109876543210fedcba9876543210fedcba987654321',
    ledgerEventCount: 28,
    lastLog: '[ARCHITECT] Hermes task completed with 0.98 confidence. Pinocchio check passed. Running Verifier.',
    logs: [
      { timestamp: '21:00:00', level: 'INFO', message: 'ARCHITECT mission initialized under strict 7 Safety Gates enforcement.' },
      { timestamp: '21:05:00', level: 'INFO', message: 'Delegation contract issued to hermes-local with 300s timeout limit.' },
      { timestamp: '22:15:30', level: 'SUCCESS', message: 'Hermes subprocess output captured. Parser confidence score: 0.98.' },
      { timestamp: '23:08:44', level: 'INFO', message: 'Pinocchio integrity check PASSED. Submitting to independent Michael Angelo Verifier.' },
    ],
    delegationContract: {
      missionId: 'msn-002',
      workerId: 'hermes-local',
      objective: 'Research queue catchup and generate execution proposal.',
      inputArtifacts: ['/artifacts/queue_state.json'],
      allowedTools: ['hermes_research', 'format_json', 'check_hash'],
      deniedTools: ['git_push', 'secret_read', 'deploy_container', 'release_gate'],
      workspace: './sandbox/msn-002-hermes',
      timeoutSeconds: 600,
      budgetCredits: 50,
      expectedOutput: 'Hermes research summary and verified execution checklist.',
      acceptanceCriteria: ['Zero secret leak in logs', 'Subprocess PID terminated cleanly', 'Verified APR proof generated'],
    },
    evidenceArtifacts: [
      { name: 'hermes_output_raw.txt', sha256: '7d3540306c50ec1f251cbe5efa56c078f4019a27c00624ea8cf3ef9f61b7f94d', sizeBytes: 12800 },
      { name: 'proof_bundle_msn_002.zip', sha256: '14b533fdd15f1f7d4c09d57a972c3d5e23631f4a9b5f58c734316d2f3c7e0f80', sizeBytes: 450920 },
    ],
  },
];

export const INITIAL_LEDGER_EVENTS: LedgerEvent[] = [
  {
    sequence: 1,
    eventId: 'evt-001',
    missionId: 'msn-001',
    eventType: 'MISSION_CREATED',
    timestamp: '2026-07-23T22:45:10Z',
    prevHash: '0000000000000000000000000000000000000000000000000000000000000000',
    currentHash: '3a18e9842c12b7f6e80d4c51e9f1a23847b2c1d09e8a7f6543b2a10987654321',
    payload: { creator: 'Michael Angelo Director', mode: 'PAINTER', idempotencyKey: 'idemp-cortex-synth-20260723-001' },
  },
  {
    sequence: 2,
    eventId: 'evt-002',
    missionId: 'msn-001',
    eventType: 'CAPABILITY_GRANTED',
    timestamp: '2026-07-23T22:45:12Z',
    prevHash: '3a18e9842c12b7f6e80d4c51e9f1a23847b2c1d09e8a7f6543b2a10987654321',
    currentHash: 'b72d1f9408e7c6543a21b09876543210fedcba9876543210fedcba9876543210',
    payload: { grantId: 'cap-1', type: 'process.read', scope: './src/michael_angelo' },
  },
  {
    sequence: 3,
    eventId: 'evt-003',
    missionId: 'msn-002',
    eventType: 'LEASE_ACQUIRED',
    timestamp: '2026-07-23T23:00:00Z',
    prevHash: 'b72d1f9408e7c6543a21b09876543210fedcba9876543210fedcba9876543210',
    currentHash: 'c94f2e817a65b432109876543210fedcba9876543210fedcba9876543210fedc',
    payload: { leaseOwner: 'hermes-local', durationSeconds: 600 },
  },
  {
    sequence: 4,
    eventId: 'evt-004',
    missionId: 'msn-002',
    eventType: 'PINOCCHIO_VERIFIED',
    timestamp: '2026-07-23T23:08:44Z',
    prevHash: 'c94f2e817a65b432109876543210fedcba9876543210fedcba9876543210fedc',
    currentHash: 'a8f3b92c109d4e5f7823b418a9023f89e71239c81203948e71b23940192384bc',
    payload: { parserConfidence: 0.98, stdoutHash: '7d3540306c50ec1f251cbe5efa56c078f4019a27c00624ea8cf3ef9f61b7f94d' },
  },
];

export const INITIAL_WATCHERS: WatcherItem[] = [
  {
    id: 'wtc-001',
    name: 'Kernel Health Endpoint Monitor',
    type: 'http_status_changed',
    target: 'http://127.0.0.1:8000/health',
    baselineValue: 'HTTP 200 OK',
    currentValue: 'HTTP 200 OK',
    matchesConsecutive: 1420,
    requiredMatches: 1,
    status: 'ACTIVE',
    dailyBudgetRemaining: 98580,
    lastChecked: '2026-07-23 23:11:00 UTC',
  },
  {
    id: 'wtc-002',
    name: 'Architecture Lock SHA-256 Watcher',
    type: 'file_content_hash_changed',
    target: './ARCHITECTURE_LOCK_v0.1.md',
    baselineValue: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    currentValue: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    matchesConsecutive: 890,
    requiredMatches: 2,
    status: 'ACTIVE',
    dailyBudgetRemaining: 99110,
    lastChecked: '2026-07-23 23:11:30 UTC',
  },
];

export const CORTEX_MODELS: CortexModel[] = [
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    provider: 'Google AI Studio',
    alias: 'gemini-flash-latest',
    tier: 'Fast',
    latencyMs: 180,
    active: true,
    maxTokens: 1048576,
    temperature: 0.2,
  },
  {
    id: 'gemini-1.5-pro',
    name: 'Gemini 1.5 Pro',
    provider: 'Google AI Studio',
    alias: 'gemini-pro-reasoning',
    tier: 'Reasoning',
    latencyMs: 420,
    active: true,
    maxTokens: 2097152,
    temperature: 0.1,
  },
  {
    id: 'deep-research-agent',
    name: 'Antigravity Deep Research',
    provider: 'Interactions API',
    alias: 'antigravity-research-v1',
    tier: 'Multimodal',
    latencyMs: 1200,
    active: true,
    maxTokens: 131072,
    temperature: 0.3,
  },
  {
    id: 'local-ollama-llama3',
    name: 'Local Llama-3 8B (Fallback)',
    provider: 'Local Bridge',
    alias: 'ollama-llama3-local',
    tier: 'Local',
    latencyMs: 65,
    active: false,
    maxTokens: 32768,
    temperature: 0.0,
  },
];
