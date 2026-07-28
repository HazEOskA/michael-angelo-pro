import { useState, useEffect } from 'react';
import {
  MichaelState,
  Mission,
  MissionState,
  MichaelMood,
  SafetyGate,
  HermesBridgeConfig,
  WatcherItem,
  CortexModel,
  CodeDaVinciRule,
} from './types';
import {
  INITIAL_MICHAEL_STATE,
  SAFETY_GATES,
  CODE_DA_VINCI_RULES,
  INITIAL_HERMES_CONFIG,
  INITIAL_MISSIONS,
  INITIAL_WATCHERS,
  CORTEX_MODELS,
} from './data/initialData';

import { Navbar } from './components/Navbar';
import { MichaelAvatar } from './components/MichaelAvatar';
import { CodeDaVinci } from './components/CodeDaVinci';
import { WorkforceOrchestrator } from './components/WorkforceOrchestrator';
import { MissionLifecycle } from './components/MissionLifecycle';
import { CortexFabric } from './components/CortexFabric';
import { LedgerAndProof } from './components/LedgerAndProof';
import { WatchersAndCron } from './components/WatchersAndCron';
import { AtelierLiveWorkspace } from './components/atelier/AtelierLiveWorkspace';
import { GlobalLeaderboard } from './components/atelier/GlobalLeaderboard';
import { LocalObsidianVault } from './components/atelier/LocalObsidianVault';
import { AgentChatPanel } from './components/atelier/AgentChatPanel';
import { SafetyGatesComplianceWidget } from './components/atelier/SafetyGatesComplianceWidget';
import { MichaelAngeloOperatingSystemDashboard } from './components/atelier/MichaelAngeloOperatingSystemDashboard';
import { Login } from './components/Login';
import { api, SessionUser } from './api/client';

import vitruvianCyberImg from './assets/images/michael_vitruvian_cyber_1784993777789.jpg';
import creationAiImg from './assets/images/michelangelo_creation_ai_1784993821148.jpg';

import { Activity, AlertTriangle, Compass, ExternalLink, Sparkles } from 'lucide-react';

export default function App() {
  const [authUser, setAuthUser] = useState<SessionUser | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('CHAT');
  const [michaelState, setMichaelState] = useState<MichaelState>(INITIAL_MICHAEL_STATE);
  const [missions, setMissions] = useState<Mission[]>(INITIAL_MISSIONS);
  const [safetyGates] = useState<SafetyGate[]>(SAFETY_GATES);
  const [codeDaVinciRules] = useState<CodeDaVinciRule[]>(CODE_DA_VINCI_RULES);
  const [hermesConfig, setHermesConfig] = useState<HermesBridgeConfig>(INITIAL_HERMES_CONFIG);
  const [watchers, setWatchers] = useState<WatcherItem[]>(INITIAL_WATCHERS);
  const [cortexModels, setCortexModels] = useState<CortexModel[]>(CORTEX_MODELS);

  const [selectedMissionId, setSelectedMissionId] = useState<string>('msn-001');
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Periodic heartbeat timer to simulate 24/7 daemon pulse
  useEffect(() => {
    const interval = setInterval(() => {
      setMichaelState((prev) => ({
        ...prev,
        heartbeatCount: prev.heartbeatCount + 1,
        daemonUptimeSeconds: prev.daemonUptimeSeconds + 2,
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const notify = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 4000);
  };

  // Restore an existing server session on load so a refresh does not log out.
  useEffect(() => {
    api
      .currentUser()
      .then(({ user }) => setAuthUser(user))
      .catch(() => setAuthUser(null))
      .finally(() => setSessionChecked(true));
  }, []);

  /**
   * Appends to the durable ledger and mirrors the resulting head hash into the
   * kernel state. Ledger writes require a session, so a failure is surfaced to
   * the operator instead of being silently swallowed.
   */
  const recordLedgerEvent = async (
    missionId: string,
    eventType: string,
    payload: Record<string, unknown>
  ) => {
    try {
      const event = await api.appendLedgerEvent({ missionId, eventType, payload });
      setMichaelState((prev) => ({ ...prev, lastVerifiedHash: event.currentHash }));
      return event;
    } catch (error) {
      notify(
        `Nie udało się zapisać zdarzenia w rejestrze: ${
          error instanceof Error ? error.message : 'błąd sieci'
        }`
      );
      return null;
    }
  };

  const handleSelectMood = (newMood: MichaelMood) => {
    let thought = '';
    if (newMood === 'PAINTER') {
      thought =
        'Przełączono w wersję PAINTER. Prototypowanie w piaskownicy o zerowym wpływie na otoczenie. Brama I aktywna.';
    } else if (newMood === 'ARCHITECT') {
      thought =
        'Przełączono w wersję ARCHITECT. Wykonanie deterministyczne z pełną weryfikacją 7 Bram i dowodami APR.';
    } else if (newMood === 'HARAKIRI') {
      thought = 'Wyzwolono procedurę HARAKIRI! Unicestwienie piaskownicy i zabezpieczenie dowodów.';
    } else {
      thought = 'Status Daemon 24/7. Czuwanie nad pętlą zdarzeń i spójnością WAL.';
    }

    setMichaelState((prev) => ({
      ...prev,
      currentMood: newMood,
      thoughtProcess: thought,
    }));
    notify(`Zmieniono postawę i nastroje Michaela Anioła na: ${newMood}`);
  };

  // HARAKIRI Trigger: Emergency Revocation & Sandbox Destruction
  const handleTriggerHarakiri = (missionId?: string) => {
    const targetId = missionId || selectedMissionId;

    // 1. Update Michael state to HARAKIRI mode
    setMichaelState((prev) => ({
      ...prev,
      currentMood: 'HARAKIRI',
      thoughtProcess:
        'HARAKIRI EXECUTED: All active leases revoked. Subprocesses killed (PID terminated). Capabilities reset. Sandbox destroyed.',
    }));

    // 2. Mark targeted mission as HARAKIRI
    setMissions((prev) =>
      prev.map((m) =>
        m.id === targetId || !missionId
          ? {
              ...m,
              state: 'HARAKIRI',
              progressPercentage: 0,
              capabilities: m.capabilities.map((c) => ({ ...c, allowed: false })),
              lastLog: '[HARAKIRI] Emergency termination executed. Sandbox destroyed.',
              logs: [
                ...m.logs,
                { timestamp: new Date().toLocaleTimeString(), level: 'ERROR', message: 'HARAKIRI killswitch activated by operator.' },
              ],
            }
          : m
      )
    );

    // 3. Seal the event in the durable ledger. The server computes the SHA-256
    //    digest over the canonical event and chains it to the previous head.
    void recordLedgerEvent(targetId, 'HARAKIRI_TERMINATION_EXECUTED', {
      revokedLeases: 1,
      terminatedPid: hermesConfig.processPid,
      sandboxDestroyed: true,
      proofSecured: true,
    });

    notify('HARAKIRI EXECUTED: Subprocesy unicestwione, uprawnienia cofnięte, dowody zabezpieczone.');
  };

  const handleCreateMission = (newMission: Partial<Mission>) => {
    // Derive the next id from the highest existing number rather than the list
    // length, so ids stay unique and stay zero-padded past msn-009.
    const highest = missions.reduce((max, m) => {
      const parsed = Number(m.id.replace('msn-', ''));
      return Number.isFinite(parsed) && parsed > max ? parsed : max;
    }, 0);
    const id = `msn-${String(highest + 1).padStart(3, '0')}`;
    const fullMission: Mission = {
      id,
      title: newMission.title || 'Nowa Misja',
      objective: newMission.objective || '',
      mode: newMission.mode || 'PAINTER',
      state: 'CREATED',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      assignedWorker: newMission.assignedWorker || 'michael-local',
      progressPercentage: 10,
      idempotencyKey: `idemp-${Date.now()}`,
      capabilities: [
        { id: `cap-${Date.now()}-1`, name: 'sandbox.read', type: 'read', allowed: true, scope: `./sandbox/${id}` },
        { id: `cap-${Date.now()}-2`, name: 'ledger.append', type: 'write', allowed: true, scope: 'sqlite_wal' },
      ],
      ledgerEventCount: 1,
      lastLog: 'Utworzono immutowalny manifest misji.',
      logs: [
        { timestamp: new Date().toLocaleTimeString(), level: 'INFO', message: 'Utworzono immutowalny manifest misji.' },
      ],
      evidenceArtifacts: [
        { name: `manifest_${id}.json`, sha256: `sha256_${Date.now()}_manifest`, sizeBytes: 2048 },
      ],
    };

    setMissions((prev) => [fullMission, ...prev]);
    setSelectedMissionId(id);

    // Auto update Michael mood based on mode
    if (newMission.mode === 'PAINTER') {
      handleSelectMood('PAINTER');
    } else {
      handleSelectMood('ARCHITECT');
    }

    void recordLedgerEvent(id, 'MISSION_CREATED', {
      title: fullMission.title,
      mode: fullMission.mode,
      assignedWorker: fullMission.assignedWorker,
      idempotencyKey: fullMission.idempotencyKey,
    });

    notify(`Utworzono misję ${id} (${newMission.mode} MODE)`);
  };

  const handleTransitionMission = (missionId: string, newState: MissionState) => {
    setMissions((prev) =>
      prev.map((m) => {
        if (m.id !== missionId) return m;

        let pct = m.progressPercentage;
        if (newState === 'QUEUED') pct = 25;
        if (newState === 'LEASED') pct = 45;
        if (newState === 'RUNNING') pct = 70;
        if (newState === 'VERIFYING') pct = 90;
        if (newState === 'COMPLETED') pct = 100;

        return {
          ...m,
          state: newState,
          progressPercentage: pct,
          lastLog: `Przejście do stanu: ${newState}`,
          logs: [
            ...m.logs,
            { timestamp: new Date().toLocaleTimeString(), level: newState === 'COMPLETED' ? 'SUCCESS' : 'INFO', message: `Deterministyczne przejście do stanu ${newState}` },
          ],
        };
      })
    );

    void recordLedgerEvent(missionId, `MISSION_STATE_${newState}`, { newState });

    // Update Michael's pose accordingly
    if (newState === 'RUNNING') {
      const m = missions.find((x) => x.id === missionId);
      handleSelectMood(m?.mode === 'PAINTER' ? 'PAINTER' : 'ARCHITECT');
    } else if (newState === 'VERIFYING') {
      handleSelectMood('VERIFYING');
    } else if (newState === 'COMPLETED') {
      notify(`Misja ${missionId} została zweryfikowana i zatwierdzona!`);
    }
  };

  const handleUpdateTrustScore = (score: number) => {
    setHermesConfig((prev) => ({ ...prev, trustScore: score }));
  };

  const handleToggleHermesStatus = () => {
    setHermesConfig((prev) => ({
      ...prev,
      status: prev.status === 'HEALTHY' ? 'REVOKED' : 'HEALTHY',
    }));
    notify('Zmieniono status Hermes Worker Bridge.');
  };

  const handleToggleModel = (id: string) => {
    setCortexModels((prev) =>
      prev.map((m) => (m.id === id ? { ...m, active: !m.active } : m))
    );
  };

  const handleUpdateTemperature = (id: string, temp: number) => {
    setCortexModels((prev) =>
      prev.map((m) => (m.id === id ? { ...m, temperature: temp } : m))
    );
  };

  const handleTriggerCheckWatcher = (id: string) => {
    setWatchers((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              matchesConsecutive: w.matchesConsecutive + 1,
              lastChecked: new Date().toUTCString(),
            }
          : w
      )
    );
    notify(`Wykonano sprawdzanie obserwatora #${id}. Stan zachowany.`);
  };

  // Avoid flashing the login screen while the session cookie is being checked.
  if (!sessionChecked) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-amber-300 font-mono text-sm">
        Weryfikacja sesji operatora...
      </div>
    );
  }

  if (!authUser) {
    return (
      <Login
        onLoginSuccess={(user) => {
          setAuthUser(user);
          notify(`Zalogowano pomyślnie jako ${user.name} (${user.provider})`);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950 flex flex-col">
      {/* Top Fixed Navigation */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        michaelMood={michaelState.currentMood}
        onTriggerHarakiri={() => handleTriggerHarakiri()}
        authUser={authUser}
        onLogout={() => {
          void api.logout().finally(() => {
            setAuthUser(null);
            notify('Wylogowano operatora.');
          });
        }}
      />

      {/* Floating Action Banner Notification */}
      {actionNotice && (
        <div className="fixed top-20 right-4 z-50 bg-amber-500 text-slate-950 px-4 py-2.5 rounded-xl font-mono text-xs font-bold shadow-2xl border border-amber-300 flex items-center gap-2 animate-bounce">
          <AlertTriangle className="w-4 h-4" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Main Container Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Agent Chat Command Center Tab */}
        {activeTab === 'CHAT' && <AgentChatPanel />}

        {/* Main Dashboard Tab */}
        {activeTab === 'DASHBOARD' && (
          <div className="space-y-8">
            {/* 1:1 Michael Angelo AI Agent Operating System Renaissance Cyber Dashboard */}
            <MichaelAngeloOperatingSystemDashboard />

            {/* Dynamic Character Showcase View */}
            <MichaelAvatar
              currentMood={michaelState.currentMood}
              onSelectMood={handleSelectMood}
              thoughtProcess={michaelState.thoughtProcess}
              heartbeatCount={michaelState.heartbeatCount}
              lastVerifiedHash={michaelState.lastVerifiedHash}
              onTriggerHarakiri={() => handleTriggerHarakiri()}
            />

            {/* 7 Safety Gates Compliance & Evidence Scanner Widget */}
            <SafetyGatesComplianceWidget />

            {/* Quick Access Grid: Modern Equal-Height Bento Cards with Framed Artwork */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {/* ATELIER LIVE Quick Access Card */}
              <div
                onClick={() => setActiveTab('ATELIER_LIVE')}
                className="bg-slate-900 rounded-2xl p-5 border-2 border-amber-500/40 hover:border-amber-400 transition-all cursor-pointer space-y-3 group shadow-2xl flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      STUDIO LIVE
                    </span>
                    <ExternalLink className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-slate-100 group-hover:text-amber-200">
                    Atelier Studio v0.4 Observability
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Obserwuj hierarchię subagentów, terminal, klatki przeglądarki (1 fps), diffy plików, protokół takeover i odtwarzacz replay w czasie rzeczywistym.
                  </p>
                </div>

                <div className="relative rounded-xl overflow-hidden border border-amber-500/30 h-28 mt-2">
                  <img
                    src={vitruvianCyberImg}
                    alt="Atelier Live Vitruvian"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2 text-[10px] font-mono text-amber-300 font-bold">
                    Wielowątkowość Subagentów
                  </span>
                </div>
              </div>

              {/* Code Da Vinci Quick Preview */}
              <div
                onClick={() => setActiveTab('CODE_DA_VINCI')}
                className="bg-slate-900 rounded-2xl p-5 border-2 border-purple-500/40 hover:border-purple-400 transition-all cursor-pointer space-y-3 group shadow-2xl flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      CODE DA VINCI (SOUL.MD)
                    </span>
                    <Compass className="w-5 h-5 text-purple-400 group-hover:rotate-45 transition-transform" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-slate-100 group-hover:text-purple-200">
                    Rysunek Człowieka Witrwiańskiego & 7 Bram
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Interaktywny model z naniesionymi węzłami architektury, niezmiennikami jądra oraz regułami bezpieczeństwa.
                  </p>
                </div>

                <div className="relative rounded-xl overflow-hidden border border-purple-500/30 h-28 mt-2">
                  <img
                    src={creationAiImg}
                    alt="Creation of AI Spark"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2 text-[10px] font-mono text-purple-300 font-bold">
                    Stworzenie Iskry AI
                  </span>
                </div>
              </div>

              {/* Obsidian Vault Quick Access */}
              <div
                onClick={() => setActiveTab('OBSIDIAN')}
                className="bg-slate-900 rounded-2xl p-5 border-2 border-emerald-500/40 hover:border-emerald-400 transition-all cursor-pointer space-y-3 group shadow-2xl flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      OBSIDIAN VAULT
                    </span>
                    <Activity className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-slate-100 group-hover:text-emerald-200">
                    Lokalny Skarbiec memories.md
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Każde wykonane zadanie, raport oraz notatka są automatycznie indeksowane w pliku memories.md powiązanym z pamięcią agenta.
                  </p>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[10px] font-mono text-emerald-300 flex items-center justify-between mt-2">
                  <span>Przeszukiwanie Pamięci</span>
                  <span className="font-bold underline">Otwórz memories.md &rarr;</span>
                </div>
              </div>
            </div>

            {/* Embedded Live Agent Chat Command Center directly on Dashboard */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-amber-500/30 pb-2">
                <h3 className="text-base font-serif font-bold text-slate-100 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  Najważniejszy Panel: Centrum Dowodzenia i Czat Agenta Michael
                </h3>
                <span className="text-xs font-mono text-amber-300">Live Agent Intelligence Bridge</span>
              </div>
              <AgentChatPanel />
            </div>
          </div>
        )}

        {/* Atelier Live v0.4 Tab */}
        {activeTab === 'ATELIER_LIVE' && (
          <AtelierLiveWorkspace
            missionId={selectedMissionId}
            onBackToDashboard={() => setActiveTab('DASHBOARD')}
            onTriggerHarakiri={(id) => handleTriggerHarakiri(id)}
          />
        )}

        {/* Global Leaderboard & Agent Arena Tab */}
        {activeTab === 'LEADERBOARD' && <GlobalLeaderboard />}

        {/* Local Obsidian Vault & Memories Tab */}
        {activeTab === 'OBSIDIAN' && <LocalObsidianVault />}

        {/* Code Da Vinci Tab */}
        {activeTab === 'CODE_DA_VINCI' && (
          <CodeDaVinci
            safetyGates={safetyGates}
            rules={codeDaVinciRules}
            onTriggerHarakiri={() => handleTriggerHarakiri()}
          />
        )}

        {/* Workforce Orchestrator Tab */}
        {activeTab === 'WORKFORCE' && (
          <WorkforceOrchestrator
            hermesConfig={hermesConfig}
            missions={missions}
            onUpdateTrustScore={handleUpdateTrustScore}
            onToggleHermesStatus={handleToggleHermesStatus}
          />
        )}

        {/* Mission Lifecycle Tab */}
        {activeTab === 'LIFECYCLE' && (
          <MissionLifecycle
            missions={missions}
            onCreateMission={handleCreateMission}
            onTransitionMission={handleTransitionMission}
            onTriggerHarakiri={(id) => handleTriggerHarakiri(id)}
            selectedMissionId={selectedMissionId}
            onSelectMission={setSelectedMissionId}
          />
        )}

        {/* Cortex Model Fabric Tab */}
        {activeTab === 'CORTEX' && (
          <CortexFabric
            models={cortexModels}
            onToggleModel={handleToggleModel}
            onUpdateTemperature={handleUpdateTemperature}
          />
        )}

        {/* Ledger and Proof Tab */}
        {activeTab === 'LEDGER' && (
          <LedgerAndProof />
        )}

        {/* Daemon & Watchers Tab */}
        {activeTab === 'DAEMON' && (
          <WatchersAndCron
            watchers={watchers}
            onTriggerCheckWatcher={handleTriggerCheckWatcher}
            uptimeSeconds={michaelState.daemonUptimeSeconds}
            heartbeats={michaelState.heartbeatCount}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs font-mono text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>MICHAEL ANGELO KERNEL v0.3 &copy; 2026 — Evidence-First Autonomous Agent Runtime</span>
          <span className="text-amber-500/80">Code Da Vinci &bull; 7 Safety Gates &bull; SQLite WAL</span>
        </div>
      </footer>
    </div>
  );
}
