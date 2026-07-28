import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mission, MissionMode, MissionState } from '../types';
import {
  Compass,
  Sparkles,
  Play,
  CheckCircle2,
  Clock,
  PlusCircle,
  Flame,
  FileCode2,
  Terminal,
  Layers,
  ArrowRight,
  RotateCw,
  AlertOctagon,
  ShieldAlert,
} from 'lucide-react';

interface MissionLifecycleProps {
  missions: Mission[];
  onCreateMission: (newMission: Partial<Mission>) => void;
  onTransitionMission: (missionId: string, newState: MissionState) => void;
  onTriggerHarakiri: (missionId?: string) => void;
  selectedMissionId: string;
  onSelectMission: (id: string) => void;
}

export const MissionLifecycle: React.FC<MissionLifecycleProps> = ({
  missions,
  onCreateMission,
  onTransitionMission,
  onTriggerHarakiri,
  selectedMissionId,
  onSelectMission,
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [title, setTitle] = useState('');
  const [objective, setObjective] = useState('');
  const [mode, setMode] = useState<MissionMode>('PAINTER');
  const [assignedWorker, setAssignedWorker] = useState<'michael-local' | 'hermes-local'>('michael-local');

  const selectedMission = missions.find((m) => m.id === selectedMissionId) || missions[0];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !objective) return;

    onCreateMission({
      title,
      objective,
      mode,
      assignedWorker,
      state: 'CREATED',
    });

    setTitle('');
    setObjective('');
    setShowCreateModal(false);
  };

  const getStateBadgeColor = (state: MissionState) => {
    switch (state) {
      case 'COMPLETED':
        return 'bg-emerald-950 text-emerald-300 border-emerald-500/40';
      case 'RUNNING':
        return 'bg-sky-950 text-sky-300 border-sky-500/40';
      case 'VERIFYING':
        return 'bg-amber-950 text-amber-300 border-amber-500/40';
      case 'HARAKIRI':
      case 'FAILED':
        return 'bg-rose-950 text-rose-300 border-rose-500/40';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="bg-slate-900/90 rounded-2xl border border-amber-500/20 p-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                DURABLE MISSION RUNTIME
              </span>
              <span className="text-xs font-mono text-slate-400">Deterministic State Machine v0.3</span>
            </div>
            <h2 className="text-xl font-serif font-bold text-slate-100 mt-1 flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-400" />
              Zarządzanie Misjami i Cykl Życia (Lifecycle Engine)
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-mono text-xs font-bold flex items-center gap-2 hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg shadow-amber-950"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Nowa Misja (Manifest)</span>
            </button>
          </div>
        </div>

        {/* State Machine Flow Pipeline */}
        <div className="mt-6 bg-slate-950 p-4 rounded-xl border border-slate-800 overflow-x-auto">
          <div className="flex items-center justify-between min-w-[650px] text-xs font-mono">
            {['CREATED', 'QUEUED', 'LEASED', 'RUNNING', 'VERIFYING', 'COMPLETED'].map((st, idx, arr) => {
              const isActive = selectedMission?.state === st;
              return (
                <React.Fragment key={st}>
                  <motion.div
                    layout
                    initial={false}
                    animate={{
                      scale: isActive ? 1.06 : 1,
                      backgroundColor: isActive ? 'rgba(245, 158, 11, 0.15)' : 'rgba(15, 23, 42, 0.8)',
                      borderColor: isActive ? 'rgba(251, 191, 36, 0.8)' : 'rgba(30, 41, 59, 1)',
                    }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    className={`flex flex-col items-center p-2 rounded-lg border cursor-pointer relative ${
                      isActive ? 'text-amber-300 font-bold shadow-lg shadow-amber-500/10' : 'text-slate-400'
                    }`}
                  >
                    <span className="text-[10px] text-slate-500 uppercase">Krok #{idx + 1}</span>
                    <span>{st}</span>
                    {isActive && (
                      <motion.div
                        layoutId="active-step-glow"
                        className="absolute -bottom-1 w-8 h-0.5 bg-amber-400 rounded-full shadow-[0_0_8px_#f59e0b]"
                        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                      />
                    )}
                  </motion.div>
                  {idx < arr.length - 1 && <ArrowRight className="w-4 h-4 text-slate-600 shrink-0" />}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Missions Grid & Detail Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
          {/* Mission List Side */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-xs font-mono text-amber-400 uppercase tracking-wider font-bold">
              Kolejka Trwałych Misji ({missions.length})
            </h3>

            <AnimatePresence mode="popLayout">
              {missions.map((m) => (
                <motion.div
                  key={m.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  onClick={() => onSelectMission(m.id)}
                  className={`p-4 rounded-xl border transition-colors cursor-pointer space-y-2 relative overflow-hidden ${
                    selectedMissionId === m.id
                      ? 'bg-slate-900 border-amber-500/60 shadow-xl shadow-amber-500/5'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-slate-400">ID: {m.id}</span>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${
                          m.mode === 'PAINTER'
                            ? 'bg-sky-950 text-sky-300 border-sky-500/30'
                            : 'bg-amber-950 text-amber-300 border-amber-500/30'
                        }`}
                      >
                        {m.mode}
                      </span>

                      <AnimatePresence mode="wait">
                        <motion.span
                          key={m.state}
                          initial={{ scale: 0.75, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.75, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                          className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${getStateBadgeColor(m.state)}`}
                        >
                          {m.state}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </div>

                  <h4 className="text-sm font-serif font-bold text-slate-100">{m.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2">{m.objective}</p>

                  {/* Progress Bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-slate-400">
                      <span>Postęp Weryfikacji</span>
                      <motion.span key={m.progressPercentage} initial={{ scale: 1.2 }} animate={{ scale: 1 }}>
                        {m.progressPercentage}%
                      </motion.span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <motion.div
                        className="bg-amber-400 h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${m.progressPercentage}%` }}
                        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Selected Mission Inspector Side */}
          <AnimatePresence mode="wait">
            {selectedMission && (
              <motion.div
                key={selectedMission.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="lg:col-span-7 bg-slate-950 rounded-2xl p-5 border border-amber-500/30 space-y-5 shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-mono text-amber-400 uppercase font-bold">
                      IDEMPOTENCY KEY: {selectedMission.idempotencyKey}
                    </span>
                    <h3 className="text-lg font-serif font-bold text-slate-100 mt-0.5">{selectedMission.title}</h3>
                  </div>

                  {/* State Transition Action Trigger */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {selectedMission.state === 'CREATED' && (
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onTransitionMission(selectedMission.id, 'QUEUED')}
                        className="px-3 py-1.5 bg-amber-500 text-slate-950 font-mono text-xs font-bold rounded-lg hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20 cursor-pointer"
                      >
                        Uruchom Misję (QUEUED) &rarr;
                      </motion.button>
                    )}
                    {selectedMission.state === 'QUEUED' && (
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onTransitionMission(selectedMission.id, 'LEASED')}
                        className="px-3 py-1.5 bg-sky-500 text-slate-950 font-mono text-xs font-bold rounded-lg hover:bg-sky-400 transition-colors shadow-lg shadow-sky-500/20 cursor-pointer"
                      >
                        Pobierz Dzierżawę (LEASED) &rarr;
                      </motion.button>
                    )}
                    {selectedMission.state === 'LEASED' && (
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onTransitionMission(selectedMission.id, 'RUNNING')}
                        className="px-3 py-1.5 bg-emerald-500 text-slate-950 font-mono text-xs font-bold rounded-lg hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/20 cursor-pointer"
                      >
                        Rozpocznij Wykonanie (RUNNING) &rarr;
                      </motion.button>
                    )}
                    {selectedMission.state === 'RUNNING' && (
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onTransitionMission(selectedMission.id, 'VERIFYING')}
                        className="px-3 py-1.5 bg-purple-500 text-slate-950 font-mono text-xs font-bold rounded-lg hover:bg-purple-400 transition-colors shadow-lg shadow-purple-500/20 cursor-pointer"
                      >
                        Przekaż do Weryfikacji (VERIFYING) &rarr;
                      </motion.button>
                    )}
                    {selectedMission.state === 'VERIFYING' && (
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onTransitionMission(selectedMission.id, 'COMPLETED')}
                        className="px-3 py-1.5 bg-emerald-500 text-slate-950 font-mono text-xs font-bold rounded-lg hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/20 cursor-pointer flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Zatwierdź Dowód (COMPLETED)</span>
                      </motion.button>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onTriggerHarakiri(selectedMission.id)}
                      className="px-3 py-1.5 bg-rose-900/60 text-rose-300 border border-rose-600/50 font-mono text-xs font-bold rounded-lg hover:bg-rose-800 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Flame className="w-3.5 h-3.5 text-rose-400" />
                      HARAKIRI
                    </motion.button>
                  </div>
                </div>

                {/* Capability Grants Section */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono text-amber-400 font-bold uppercase">
                    Wydane Granty Uprawnień (Capability Grants)
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    {selectedMission.capabilities.map((cap) => (
                      <div
                        key={cap.id}
                        className={`p-2.5 rounded-lg border font-mono ${
                          cap.allowed
                            ? 'bg-emerald-950/30 text-emerald-300 border-emerald-500/30'
                            : 'bg-rose-950/30 text-rose-300 border-rose-500/30'
                        }`}
                      >
                        <div className="font-bold">{cap.name}</div>
                        <div className="text-[10px] text-slate-400 truncate">Zakres: {cap.scope}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Evidence Artifacts Section */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono text-amber-400 font-bold uppercase">
                    Zabezpieczone Artefakty Dowodowe (APR Evidence)
                  </h4>
                  <div className="space-y-1.5">
                    {selectedMission.evidenceArtifacts.map((art) => (
                      <div
                        key={art.name}
                        className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center text-xs font-mono"
                      >
                        <div className="flex items-center gap-2">
                          <FileCode2 className="w-4 h-4 text-amber-400" />
                          <span className="text-slate-200">{art.name}</span>
                        </div>
                        <span className="text-slate-500 truncate max-w-[200px]" title={art.sha256}>
                          SHA-256: {art.sha256.substring(0, 12)}...
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Log Terminal Window */}
                <div className="bg-slate-900 rounded-xl p-3 border border-slate-800 space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-1 border-b border-slate-800 pb-1">
                    <span className="flex items-center gap-1">
                      <Terminal className="w-3 h-3 text-amber-400" />
                      Rejestr Zdarzeń Zleceń (SQLite WAL Stream)
                    </span>
                    <span>{selectedMission.logs.length} Logów</span>
                  </div>

                  <div className="max-h-36 overflow-y-auto space-y-1 font-mono text-[11px]">
                    {selectedMission.logs.map((lg, i) => (
                      <div key={i} className="flex gap-2">
                        <span className="text-slate-500">[{lg.timestamp}]</span>
                        <span
                          className={
                            lg.level === 'SUCCESS'
                              ? 'text-emerald-400 font-bold'
                              : lg.level === 'WARN'
                              ? 'text-amber-400'
                              : lg.level === 'ERROR'
                              ? 'text-rose-400'
                              : 'text-slate-300'
                          }
                        >
                          {lg.message}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Create Mission Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="bg-slate-900 rounded-2xl border border-amber-500/40 p-6 max-w-lg w-full space-y-4 shadow-2xl"
            >
              <h3 className="text-lg font-serif font-bold text-amber-200">Tworzenie Nowej Misji (Manifest Entry)</h3>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Tytuł Misji:</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="np. Weryfikacja Niezmienników Bazy SQLite"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1">Cel Deklaratywny (Objective):</label>
                  <textarea
                    required
                    rows={3}
                    value={objective}
                    onChange={(e) => setObjective(e.target.value)}
                    placeholder="Opisz oczekiwane rezultaty oraz kryteria akceptacji..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-xs font-mono text-slate-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Tryb Działania:</label>
                    <select
                      value={mode}
                      onChange={(e: any) => setMode(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs font-mono text-amber-300"
                    >
                      <option value="PAINTER">PAINTER (Prototypowanie w piaskownicy)</option>
                      <option value="ARCHITECT">ARCHITECT (Gated Deterministyczne Wykonanie)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1">Worker Domyślny:</label>
                    <select
                      value={assignedWorker}
                      onChange={(e: any) => setAssignedWorker(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs font-mono text-sky-300"
                    >
                      <option value="michael-local">michael-local (Dyrektor)</option>
                      <option value="hermes-local">hermes-local (Subproces)</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 rounded-lg text-xs font-mono text-slate-400 hover:text-slate-200 cursor-pointer"
                  >
                    Anuluj
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-500 text-slate-950 font-mono text-xs font-bold rounded-lg hover:bg-amber-400 cursor-pointer"
                  >
                    Utwórz Manifest
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
