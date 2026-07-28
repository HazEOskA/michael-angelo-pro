import React, { useState } from 'react';
import { HermesBridgeConfig, Mission } from '../types';
import { MICHAEL_IMAGES } from '../data/initialData';
import {
  Users,
  ShieldCheck,
  ShieldAlert,
  Terminal,
  Cpu,
  Bot,
  Layers,
  ArrowRight,
  Zap,
  Sliders,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

interface WorkforceOrchestratorProps {
  hermesConfig: HermesBridgeConfig;
  missions: Mission[];
  onUpdateTrustScore: (score: number) => void;
  onToggleHermesStatus: () => void;
}

export const WorkforceOrchestrator: React.FC<WorkforceOrchestratorProps> = ({
  hermesConfig,
  missions,
  onUpdateTrustScore,
  onToggleHermesStatus,
}) => {
  const [dispatcherPolicy, setDispatcherPolicy] = useState<
    'michael_only' | 'hermes_preferred' | 'hermes_allowed' | 'parallel_compare'
  >('hermes_allowed');

  const activeDelegationMission = missions.find((m) => m.delegationContract) || missions[0];

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-slate-900/90 rounded-2xl border border-amber-500/20 p-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                WORKFORCE ORCHESTRATOR
              </span>
              <span className="text-xs font-mono text-slate-400">Restricted Subprocess Delegation v0.3</span>
            </div>
            <h2 className="text-xl font-serif font-bold text-slate-100 mt-1 flex items-center gap-2">
              <Users className="w-5 h-5 text-amber-400" />
              Michael Angelo Director & Hermes Worker Bridge
            </h2>
          </div>

          {/* Dispatcher Policy Selector */}
          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <Sliders className="w-4 h-4 text-amber-400 ml-1" />
            <span className="text-xs font-mono text-slate-400">Polityka:</span>
            <select
              value={dispatcherPolicy}
              onChange={(e: any) => setDispatcherPolicy(e.target.value)}
              className="bg-slate-900 text-xs font-mono text-amber-300 border border-slate-700 rounded-lg px-2.5 py-1 focus:outline-none focus:border-amber-400"
            >
              <option value="michael_only">michael_only (Tylko Dyrektor)</option>
              <option value="hermes_preferred">hermes_preferred (Preferuj Hermes)</option>
              <option value="hermes_allowed">hermes_allowed (Dopuszczalny Hermes)</option>
              <option value="parallel_compare">parallel_compare (Porównanie równoległe)</option>
            </select>
          </div>
        </div>

        {/* Worker Nodes Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Node 1: Michael Angelo Local Director */}
          <div className="bg-slate-950 rounded-2xl p-5 border border-amber-500/30 space-y-4 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden border border-amber-500/40">
                  <img
                    src={MICHAEL_IMAGES.ARCHITECT}
                    alt="Michael Angelo Worker"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="text-base font-serif font-bold text-amber-200">Michael Angelo Worker</h3>
                  <p className="text-xs font-mono text-slate-400">Dyrektor, Scheduler, Verifier & Source of Truth</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                AUTHORITATIVE
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-400 font-mono">Uprawnienia:</span>
                <span className="text-amber-300 font-mono font-bold">Wydawanie Grantów & Weryfikacja APR</span>
              </div>
              <div className="flex justify-between items-center bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-400 font-mono">Baza danych:</span>
                <span className="text-slate-200 font-mono">SQLite WAL (Zapis wyłączny)</span>
              </div>
              <div className="flex justify-between items-center bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-400 font-mono">Kontrola Jakości:</span>
                <span className="text-emerald-400 font-mono font-semibold">Brama V Independent Verifier</span>
              </div>
            </div>

            <div className="bg-amber-950/20 p-3 rounded-xl border border-amber-500/20 text-xs text-amber-200/90 font-serif">
              Michael Angelo jest wyłącznym dysponentem uprawnień. Zaden zewnętrzny worker ani model nie może wydać
              sam sobie prawa zapisu do głównej bazy ani oznaczenia misji jako wykonanej.
            </div>
          </div>

          {/* Node 2: Hermes Worker Bridge */}
          <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-4 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-sky-400">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-serif font-bold text-sky-200">Hermes Worker Bridge</h3>
                  <p className="text-xs font-mono text-slate-400">Ograniczony Subproces Zewnętrzny (Restricted)</p>
                </div>
              </div>

              <button
                onClick={onToggleHermesStatus}
                className={`px-2.5 py-1 rounded-full text-xs font-mono font-semibold border transition-all ${
                  hermesConfig.status === 'HEALTHY'
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40 hover:bg-rose-950 hover:text-rose-300'
                    : 'bg-rose-950 text-rose-300 border-rose-500/40 hover:bg-emerald-950 hover:text-emerald-300'
                }`}
              >
                {hermesConfig.status}
              </button>
            </div>

            {/* Trust Controls & Health Stats */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-400 block text-[10px] font-mono">PID Procesu:</span>
                <span className="text-slate-200 font-mono font-bold">PID #{hermesConfig.processPid || 41029}</span>
              </div>

              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-slate-400 block text-[10px] font-mono">Ocena Pewności (Parser):</span>
                <span className="text-emerald-400 font-mono font-bold">
                  {(hermesConfig.lastConfidenceScore * 100).toFixed(0)}%
                </span>
              </div>
            </div>

            {/* Slider for Trust Score */}
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">Współczynnik Zaufania (Trust Threshold):</span>
                <span className="text-amber-300 font-bold">{(hermesConfig.trustScore * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="1.0"
                step="0.01"
                value={hermesConfig.trustScore}
                onChange={(e) => onUpdateTrustScore(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            {/* Allowed vs Denied Tasks Grid */}
            <div className="grid grid-cols-2 gap-3 text-[11px]">
              <div className="bg-emerald-950/20 p-2.5 rounded-lg border border-emerald-500/20 space-y-1">
                <div className="font-mono text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Dozwolone Zadania
                </div>
                <ul className="space-y-0.5 text-slate-300 font-mono">
                  {hermesConfig.allowedTasks.map((t) => (
                    <li key={t}>&bull; {t}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-rose-950/20 p-2.5 rounded-lg border border-rose-500/20 space-y-1">
                <div className="font-mono text-rose-400 font-bold flex items-center gap-1">
                  <XCircle className="w-3 h-3" />
                  Zabronione Kategorycznie
                </div>
                <ul className="space-y-0.5 text-slate-300 font-mono">
                  {hermesConfig.deniedTasks.map((t) => (
                    <li key={t}>&bull; {t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Active Delegation Contract Inspector */}
        {activeDelegationMission && activeDelegationMission.delegationContract && (
          <div className="mt-6 bg-slate-950 rounded-2xl p-5 border border-amber-500/20 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono text-amber-300 font-bold flex items-center gap-2">
                <Terminal className="w-4 h-4 text-amber-400" />
                AKTYWNY KONTRAKT DELEGACJI (Delegation Contract #
                {activeDelegationMission.delegationContract.missionId})
              </span>
              <span className="text-xs font-mono text-slate-400">
                Worker: {activeDelegationMission.delegationContract.workerId}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                <div className="text-slate-400 font-mono">Cel Misji:</div>
                <p className="text-slate-200 font-sans">{activeDelegationMission.delegationContract.objective}</p>
              </div>

              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                <div className="text-slate-400 font-mono">Ograniczenia Czasu & Budżetu:</div>
                <p className="text-amber-300 font-mono font-bold">
                  {activeDelegationMission.delegationContract.timeoutSeconds}s Timeout |{' '}
                  {activeDelegationMission.delegationContract.budgetCredits} Kredytów
                </p>
              </div>

              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                <div className="text-slate-400 font-mono">Ścieżka Piaskownicy:</div>
                <p className="text-slate-300 font-mono truncate">
                  {activeDelegationMission.delegationContract.workspace}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
