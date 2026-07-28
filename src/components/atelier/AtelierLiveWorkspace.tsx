import React, { useState, useEffect } from 'react';
import {
  AgentNode,
  MissionTask,
  TerminalChunk,
  BrowserSession,
  FileChange,
  AtelierEvent,
  TelemetryHealth,
  AgentStatus,
  ExecutionNarrative,
} from '../../atelier/types';
import {
  INITIAL_AGENTS,
  INITIAL_MISSION_TASKS,
  INITIAL_TERMINAL_CHUNKS,
  INITIAL_BROWSER_SESSIONS,
  INITIAL_FILE_CHANGES,
  INITIAL_NARRATIVE,
  INITIAL_REPLAY_MANIFEST,
} from '../../atelier/initialAtelierData';
import { globalEventStore } from '../../atelier/eventStore';
import { globalTelemetryGateway } from '../../atelier/telemetryGateway';

import { MissionLiveHeader } from './MissionLiveHeader';
import { AgentTree } from './AgentTree';
import { AgentInspector } from './AgentInspector';
import { TodoPanel } from './TodoPanel';
import { TerminalViewer } from './TerminalViewer';
import { BrowserViewer } from './BrowserViewer';
import { FileDiffViewer } from './FileDiffViewer';
import { TakeoverPanel } from './TakeoverPanel';
import { ReplayPanel } from './ReplayPanel';
import { RuntimeMetrics } from './RuntimeMetrics';
import { ToolActivityPanel } from './ToolActivityPanel';
import { EvidenceTimeline } from './EvidenceTimeline';
import { AgentWorkshop } from './AgentWorkshop';
import { ResearchBoard } from './ResearchBoard';
import { AgentCareSanctuary } from './AgentCareSanctuary';
import { AuthDifficultyModal, UserAuthProfile } from './AuthDifficultyModal';
import { GodMissionModal } from './GodMissionModal';

import {
  Zap,
  Terminal,
  Globe,
  FileCode,
  MousePointer,
  RotateCcw,
  Activity,
  Compass,
  AlertTriangle,
  Bot,
  Layers,
  Sparkles,
  BookOpen,
  HeartPulse,
  UserCheck,
  Crown,
  Sliders,
  ShieldCheck,
} from 'lucide-react';
import { localAvatar } from '../../utils/avatar';

/** Retention caps for the live simulation buffers. */
const MAX_TERMINAL_CHUNKS = 500;
const MAX_LIVE_EVENTS = 1000;

interface AtelierLiveWorkspaceProps {
  missionId?: string;
  onBackToDashboard: () => void;
  onTriggerHarakiri: (missionId?: string) => void;
}

export const AtelierLiveWorkspace: React.FC<AtelierLiveWorkspaceProps> = ({
  missionId = 'msn-001',
  onBackToDashboard,
  onTriggerHarakiri,
}) => {
  const [activeTab, setActiveTab] = useState<
    | 'LIVE_WORKSPACE'
    | 'WORKSHOP'
    | 'CARE'
    | 'RESEARCH'
    | 'TERMINAL'
    | 'BROWSER'
    | 'FILE_DIFFS'
    | 'TAKEOVER'
    | 'REPLAY'
    | 'METRICS'
  >('LIVE_WORKSPACE');

  const [agents, setAgents] = useState<AgentNode[]>(INITIAL_AGENTS);
  const [selectedAgentId, setSelectedAgentId] = useState<string>('agent-michael-root');
  const [tasks, setTasks] = useState<MissionTask[]>(INITIAL_MISSION_TASKS);
  const [terminalChunks, setTerminalChunks] = useState<TerminalChunk[]>(INITIAL_TERMINAL_CHUNKS);
  const [browserSession, setBrowserSession] = useState<BrowserSession>(INITIAL_BROWSER_SESSIONS[0]);
  const [fileChanges, setFileChanges] = useState<FileChange[]>(INITIAL_FILE_CHANGES);
  const [events, setEvents] = useState<AtelierEvent[]>(globalEventStore.getEventsForMission(missionId));
  const [narrative, setNarrative] = useState<ExecutionNarrative>(INITIAL_NARRATIVE);
  const [telemetryHealth, setTelemetryHealth] = useState<TelemetryHealth>(globalTelemetryGateway.getHealth());
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [notice, setNotice] = useState<string | null>(null);

  // User Profile & Game Mode State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isGodModalOpen, setIsGodModalOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<UserAuthProfile>({
    isAuthenticated: true,
    provider: 'GitHub',
    username: 'osabarca-dev',
    avatarUrl: localAvatar('osabarca-dev'),
    trustScore: 98,
    difficultyMode: 'BEGINNER',
    unlockedToolsCount: 20,
    unlockedSecretsCount: 2,
    totalSecretsCount: 4,
    isGodLevelUnlocked: true,
  });

  const notify = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 4000);
  };

  // Subscribe to Telemetry Gateway status & event stream
  useEffect(() => {
    const unsubscribeStatus = globalTelemetryGateway.subscribeStatus((health) => {
      setTelemetryHealth(health);
    });

    const unsubscribeEvents = globalTelemetryGateway.subscribeEvents((evt) => {
      setEvents((prev) => {
        // A reconnect replays events from a cursor, so guard against duplicates
        // (they would collide as React keys) and cap the retained window.
        if (prev.some((e) => e.event_id === evt.event_id)) return prev;
        return [...prev, evt].slice(-MAX_LIVE_EVENTS);
      });
    });

    return () => {
      unsubscribeStatus();
      unsubscribeEvents();
    };
  }, []);

  // Live simulation tick interval (generates real runtime events)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      // 1. Update agent heartbeats & uptimes
      setAgents((prev) =>
        prev.map((a) =>
          a.status === 'RUNNING'
            ? {
                ...a,
                uptimeSeconds: a.uptimeSeconds + 2,
                lastHeartbeat: new Date().toISOString(),
                costUSD: a.costUSD + 0.0001,
                tokensUsed: a.tokensUsed + 5,
              }
            : a
        )
      );

      // 2. Append a terminal stdout event periodically
      const newSeq = globalEventStore.getLatestSequence(missionId) + 1;
      const sampleLogs = [
        '[WAL-DB] Checkpoint WAL write committed securely.',
        '[HERMES-WORKER] Execution contract state verified positive.',
        '[ATELIER-STREAM] Event sequence integrity confirmed.',
        '[PINOCCHIO] Zero-knowledge proof gate check passed.',
        '[BROWSER-SCOUT] Captured DOM frame hash matching fixture baseline.',
      ];
      const selectedLog = sampleLogs[Math.floor(Math.random() * sampleLogs.length)];

      const newEvt = globalEventStore.appendEvent(
        missionId,
        'run-001',
        'agent-michael-root',
        'terminal.stdout',
        { text: `${selectedLog}\n`, session_id: 'term-sess-01' }
      );

      globalTelemetryGateway.emitEvent(newEvt);

      // Add to terminal chunks, keeping only the tail so a long-running session
      // does not grow the buffer without bound.
      setTerminalChunks((prev) =>
        [
          ...prev,
          {
            session_id: 'term-sess-01',
            command_id: `cmd-${Date.now().toString().slice(-3)}`,
            agent_id: 'agent-michael-root',
            stream: 'stdout' as const,
            text: selectedLog,
            sequence: newEvt.sequence,
            timestamp: newEvt.timestamp,
            truncated: false,
            working_dir: './data',
          },
        ].slice(-MAX_TERMINAL_CHUNKS)
      );
    }, 3000);

    return () => clearInterval(timer);
  }, [isPaused, missionId]);

  const handleUpdateAgentStatus = (agentId: string, newStatus: AgentStatus) => {
    setAgents((prev) =>
      prev.map((a) => (a.id === agentId ? { ...a, status: newStatus } : a))
    );
    notify(`Zmieniono status agenta ${agentId} na: ${newStatus}`);
  };

  const handleSimulateReconnect = () => {
    notify('Wymuszanie próbnego reconnectu WebSocket z kursorem after_sequence...');
    globalTelemetryGateway.triggerSimulatedReconnect();
  };

  const selectedAgent = agents.find((a) => a.id === selectedAgentId);

  return (
    <div className="space-y-6 font-mono text-xs text-[#e2d5bc] bg-[#0d0c0a] p-5 rounded-2xl border-4 border-[#3a2e1d] shadow-[0_0_50px_rgba(0,0,0,0.9)] relative selection:bg-amber-800 selection:text-amber-100">
      {/* Background Ornament Texture overlay */}
      <div className="absolute inset-0 bg-[radial-[#2a1f10_1px,transparent_1px])] [background-size:16px_16px] opacity-20 pointer-events-none" />

      {/* Floating Action Banner */}
      {notice && (
        <div className="fixed top-20 right-4 z-50 bg-amber-500 text-slate-950 px-4 py-2.5 rounded-xl font-mono text-xs font-bold shadow-2xl border border-amber-300 flex items-center gap-2 animate-bounce">
          <AlertTriangle className="w-4 h-4" />
          <span>{notice}</span>
        </div>
      )}

      {/* Top Header */}
      <MissionLiveHeader
        missionId={missionId}
        missionTitle="Atelier Live v0.4 — Observability Workspace"
        health={telemetryHealth}
        activeAgentCount={agents.filter((a) => a.status === 'RUNNING').length}
        isPaused={isPaused}
        onTogglePause={() => setIsPaused(!isPaused)}
        onTriggerHarakiri={() => onTriggerHarakiri(missionId)}
        onSimulateReconnect={handleSimulateReconnect}
      />

      {/* Primary Sub-Navigation Bar inside Atelier Live */}
      <div className="bg-[#14100c] rounded-xl p-2 border-2 border-[#4a3922] flex items-center justify-between flex-wrap gap-2 font-mono text-xs shadow-xl relative z-10">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => setActiveTab('LIVE_WORKSPACE')}
            className={`px-3.5 py-2 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'LIVE_WORKSPACE'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg'
                : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>AGENTS & TASKS</span>
          </button>

          <button
            onClick={() => setActiveTab('WORKSHOP')}
            className={`px-3.5 py-2 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'WORKSHOP'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg'
                : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>PRACOWNIA AGENTÓW</span>
          </button>

          <button
            onClick={() => setActiveTab('CARE')}
            className={`px-3.5 py-2 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'CARE'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg'
                : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <HeartPulse className="w-4 h-4 text-rose-400" />
            <span>OPIEKA & KUŹNIA</span>
          </button>

          <button
            onClick={() => setActiveTab('RESEARCH')}
            className={`px-3.5 py-2 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'RESEARCH'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg'
                : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4 text-purple-400" />
            <span>HERMES RESEARCH</span>
          </button>

          <button
            onClick={() => setActiveTab('TERMINAL')}
            className={`px-3.5 py-2 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'TERMINAL'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg'
                : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>TERMINAL STREAM</span>
          </button>

          <button
            onClick={() => setActiveTab('BROWSER')}
            className={`px-3.5 py-2 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'BROWSER'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg'
                : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>BROWSER SESSION</span>
          </button>

          <button
            onClick={() => setActiveTab('FILE_DIFFS')}
            className={`px-3.5 py-2 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'FILE_DIFFS'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg'
                : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <FileCode className="w-4 h-4" />
            <span>FILE DIFFS</span>
          </button>

          <button
            onClick={() => setActiveTab('TAKEOVER')}
            className={`px-3.5 py-2 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'TAKEOVER'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg'
                : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <MousePointer className="w-4 h-4" />
            <span>TAKEOVER PROTOCOL</span>
          </button>

          <button
            onClick={() => setActiveTab('REPLAY')}
            className={`px-3.5 py-2 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'REPLAY'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg'
                : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            <span>REPLAY ENGINE</span>
          </button>

          <button
            onClick={() => setActiveTab('METRICS')}
            className={`px-3.5 py-2 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'METRICS'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-lg'
                : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>GATEWAY METRICS</span>
          </button>
        </div>

        <div className="flex items-center gap-2 ml-auto flex-wrap">
          {/* Difficulty & Profile Button */}
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="px-3 py-1.5 rounded-lg font-mono font-bold bg-slate-950 border border-amber-500/40 hover:border-amber-400 text-slate-200 flex items-center gap-2 transition cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[11px]">{userProfile.username}</span>
            <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
              userProfile.difficultyMode === 'BEGINNER'
                ? 'bg-emerald-500/20 text-emerald-300'
                : userProfile.difficultyMode === 'CASUAL'
                ? 'bg-amber-500/20 text-amber-300'
                : 'bg-rose-500/20 text-rose-300'
            }`}>
              {userProfile.difficultyMode}
            </span>
          </button>

          {/* God Layer Mission Button */}
          <button
            onClick={() => setIsGodModalOpen(true)}
            className="px-3 py-1.5 rounded-lg font-mono font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 flex items-center gap-1.5 transition cursor-pointer shadow-lg shadow-amber-500/20"
          >
            <Crown className="w-3.5 h-3.5 fill-current" />
            <span className="text-[11px]">GOD LAYER</span>
          </button>

          <button
            onClick={onBackToDashboard}
            className="px-3 py-1.5 rounded-lg font-mono font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer"
          >
            &larr; POWRÓT
          </button>
        </div>
      </div>

      {/* Auth & Difficulty Modal */}
      <AuthDifficultyModal
        userProfile={userProfile}
        onUpdateProfile={(updated) => setUserProfile((prev) => ({ ...prev, ...updated }))}
        onOpenGodMission={() => setIsGodModalOpen(true)}
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {/* God Mission Secret Modal */}
      <GodMissionModal
        isOpen={isGodModalOpen}
        onClose={() => setIsGodModalOpen(false)}
      />

      {/* Execution Narrative Card */}
      <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 space-y-2 font-mono text-xs shadow-lg">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
          <span className="text-amber-400 font-bold flex items-center gap-1.5">
            <Bot className="w-4 h-4" /> DEKLARACJA AGENTA (EXECUTION NARRATIVE)
          </span>
          <span className="text-purple-300 text-[11px]">Pewność: {(narrative.confidence * 100).toFixed(0)}%</span>
        </div>
        <p className="text-slate-200">{narrative.summary}</p>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] text-slate-400 gap-2">
          <span>Akcja bieżąca: <strong className="text-emerald-400">{narrative.current_action}</strong></span>
          <span>Następny krok: <strong className="text-sky-300">{narrative.next_expected_action}</strong></span>
        </div>
      </div>

      {/* Main Tab Content Display */}
      {activeTab === 'WORKSHOP' && <AgentWorkshop />}

      {activeTab === 'CARE' && <AgentCareSanctuary />}

      {activeTab === 'RESEARCH' && <ResearchBoard />}

      {activeTab === 'LIVE_WORKSPACE' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Agent Tree & Task Graph */}
            <div className="lg:col-span-2 space-y-6">
              <AgentTree
                agents={agents}
                selectedAgentId={selectedAgentId}
                onSelectAgent={setSelectedAgentId}
              />
              <TodoPanel tasks={tasks} />
            </div>

            {/* Right Col: Agent Inspector */}
            <div>
              <AgentInspector
                agent={selectedAgent}
                onUpdateStatus={handleUpdateAgentStatus}
                onTriggerHarakiri={(id) => {
                  onTriggerHarakiri(id);
                  notify(`Wyzwolono procedurę HARAKIRI dla agenta ${id}`);
                }}
                onClose={() => setSelectedAgentId('')}
              />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'TERMINAL' && (
        <TerminalViewer chunks={terminalChunks} onClearLogs={() => setTerminalChunks([])} />
      )}

      {activeTab === 'BROWSER' && (
        <BrowserViewer
          session={browserSession}
          onToggleTakeover={() => {
            setBrowserSession((prev) => ({ ...prev, takeover_state: !prev.takeover_state }));
            notify('Przełączono tryb bezpośredniej kontroli przeglądarki (Takeover Mode)');
          }}
        />
      )}

      {activeTab === 'FILE_DIFFS' && <FileDiffViewer fileChanges={fileChanges} />}

      {activeTab === 'TAKEOVER' && <TakeoverPanel onNotify={notify} />}

      {activeTab === 'REPLAY' && <ReplayPanel manifest={INITIAL_REPLAY_MANIFEST} events={events} />}

      {activeTab === 'METRICS' && (
        <div className="space-y-6">
          <RuntimeMetrics health={telemetryHealth} />
          <ToolActivityPanel events={events} />
          <EvidenceTimeline events={events} />
        </div>
      )}
    </div>
  );
};
