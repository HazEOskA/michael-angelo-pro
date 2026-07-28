import React, { useState } from 'react';
import { SafetyGate, CodeDaVinciRule } from '../types';
import { MICHAEL_IMAGES } from '../data/initialData';
import {
  ShieldCheck,
  Compass,
  FileCode2,
  Lock,
  Sparkles,
  CheckCircle,
  AlertTriangle,
  Flame,
  Key,
  Terminal,
} from 'lucide-react';

interface CodeDaVinciProps {
  safetyGates: SafetyGate[];
  rules: CodeDaVinciRule[];
  onTriggerHarakiri: () => void;
}

export const CodeDaVinci: React.FC<CodeDaVinciProps> = ({ safetyGates, rules, onTriggerHarakiri }) => {
  const [selectedAnchor, setSelectedAnchor] = useState<string>('head');
  const [activeTab, setActiveTab] = useState<'VITRUVIAN' | 'GATES' | 'MANIFESTO'>('VITRUVIAN');

  const activeRule = rules.find((r) => r.bodyAnchor === selectedAnchor) || rules[0];
  const activeGate = safetyGates.find((g) => g.vitruvianBodyPart === selectedAnchor) || safetyGates[0];

  const bodyAnchorLabels: Record<string, { label: string; latin: string; top: string; left: string }> = {
    head: { label: 'Brama I & Cortex', latin: 'Caput & Mens', top: '15%', left: '50%' },
    chest: { label: 'Brama II & Heartbeat', latin: 'Cor & Ledger', top: '35%', left: '50%' },
    left_arm: { label: 'Brama III & Painter', latin: 'Brachium Sinistrum', top: '38%', left: '26%' },
    right_arm: { label: 'Brama IV & Hermes', latin: 'Brachium Dextrum', top: '38%', left: '74%' },
    pelvis: { label: 'Brama V & Pinocchio', latin: 'Pelvis & Veritas', top: '56%', left: '50%' },
    left_leg: { label: 'Brama VI & Harakiri', latin: 'Pes Sinister', top: '78%', left: '32%' },
    right_leg: { label: 'Brama VII & Proof Seal', latin: 'Pes Dexter', top: '78%', left: '68%' },
  };

  return (
    <div className="space-y-6 font-mono text-xs text-[#e2d5bc] bg-[#0d0c0a] p-5 rounded-2xl border-4 border-[#3a2e1d] shadow-[0_0_50px_rgba(0,0,0,0.9)] relative selection:bg-amber-800 selection:text-amber-100">
      {/* Background Ornament Texture overlay */}
      <div className="absolute inset-0 bg-[radial-[#2a1f10_1px,transparent_1px])] [background-size:16px_16px] opacity-20 pointer-events-none" />

      {/* Top Banner & Tab Navigation */}
      <div className="bg-[#14100c] rounded-2xl border-2 border-[#4a3922] p-6 shadow-2xl relative overflow-hidden z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                CODE DA VINCI (SOUL.MD REPLACEMENT)
              </span>
              <span className="text-xs font-serif italic text-slate-400">Homo Vitruvianus Systematis</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-slate-100 mt-1 flex items-center gap-2">
              <Compass className="w-6 h-6 text-amber-400" />
              Proporcje Idealnego Agenta i 7 Bram Bezpieczeństwa
            </h2>
            <p className="text-xs text-slate-400 font-sans mt-0.5">
              Święty kanon architektoniczny Michael Angelo Kernel v0.3 — determinizm, niezmienniki i dowody APR.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('VITRUVIAN')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
                activeTab === 'VITRUVIAN'
                  ? 'bg-amber-500/30 text-amber-200 border border-amber-400/50 shadow-md shadow-amber-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Człowiek Vitruwiański</span>
            </button>

            <button
              onClick={() => setActiveTab('GATES')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
                activeTab === 'GATES'
                  ? 'bg-amber-500/30 text-amber-200 border border-amber-400/50 shadow-md shadow-amber-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>7 Bram Safety Gates</span>
            </button>

            <button
              onClick={() => setActiveTab('MANIFESTO')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
                activeTab === 'MANIFESTO'
                  ? 'bg-amber-500/30 text-amber-200 border border-amber-400/50 shadow-md shadow-amber-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileCode2 className="w-3.5 h-3.5" />
              <span>Traktat Code Da Vinci</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Vitruvian Man Interactive Model */}
        {activeTab === 'VITRUVIAN' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-center">
            {/* Left: Interactive Canvas with Vitruvian Art and Body Anchors */}
            <div className="lg:col-span-7 bg-slate-950 rounded-2xl p-4 border border-amber-500/30 relative flex flex-col items-center justify-center overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />

              {/* Title & Geometry Overlay Legend */}
              <div className="w-full flex justify-between items-center z-10 mb-2 px-2">
                <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Homo Vitruvianus — System Geometry
                </span>
                <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  Golden Ratio Phi &Phi; = 1.618
                </span>
              </div>

              {/* Vitruvian Image with Hotspots */}
              <div className="relative w-full max-w-[420px] aspect-square rounded-xl overflow-hidden border border-amber-500/40 shadow-2xl group">
                <img
                  src={MICHAEL_IMAGES.VITRUVIAN}
                  alt="Code Da Vinci Vitruvian Man"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* SVG Golden Ratio Circle and Square Overlay */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-40 text-amber-400"
                  viewBox="0 0 100 100"
                >
                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 1" />
                  <rect x="10" y="10" width="80" height="80" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.3" strokeDasharray="1 1" />
                  <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.3" strokeDasharray="1 1" />
                </svg>

                {/* Clickable Interactive Hotspots on Body Anchors */}
                {Object.entries(bodyAnchorLabels).map(([anchorKey, meta]) => {
                  const isSelected = selectedAnchor === anchorKey;
                  return (
                    <button
                      key={anchorKey}
                      onClick={() => setSelectedAnchor(anchorKey)}
                      style={{ top: meta.top, left: meta.left }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-20 group/node ${
                        isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                      }`}
                    >
                      <span
                        className={`relative flex h-5 w-5 items-center justify-center rounded-full border shadow-lg ${
                          isSelected
                            ? 'bg-amber-400 text-slate-950 border-amber-200 ring-4 ring-amber-500/40'
                            : 'bg-slate-900/90 text-amber-300 border-amber-500/60 hover:bg-amber-500 hover:text-slate-950'
                        }`}
                      >
                        <span className="text-[10px] font-mono font-bold">
                          {anchorKey === 'head'
                            ? 'I'
                            : anchorKey === 'chest'
                            ? 'II'
                            : anchorKey === 'left_arm'
                            ? 'III'
                            : anchorKey === 'right_arm'
                            ? 'IV'
                            : anchorKey === 'pelvis'
                            ? 'V'
                            : anchorKey === 'left_leg'
                            ? 'VI'
                            : 'VII'}
                        </span>
                      </span>

                      {/* Tooltip on Hover */}
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 bg-slate-950 text-[10px] font-mono text-amber-200 rounded border border-amber-500/40 whitespace-nowrap opacity-0 group-hover/node:opacity-100 transition-opacity pointer-events-none shadow-xl">
                        {meta.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Node Quick Selector Chips below canvas */}
              <div className="w-full flex flex-wrap justify-center gap-1.5 mt-4 z-10">
                {Object.entries(bodyAnchorLabels).map(([anchorKey, meta]) => (
                  <button
                    key={anchorKey}
                    onClick={() => setSelectedAnchor(anchorKey)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all border ${
                      selectedAnchor === anchorKey
                        ? 'bg-amber-500/30 text-amber-200 border-amber-400 font-bold'
                        : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {meta.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Detailed Rule Inspector for Selected Body Anchor */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-slate-950 rounded-2xl p-5 border border-amber-500/30 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      WĘZEŁ ANATOMII #
                      {selectedAnchor === 'head'
                        ? '1 (KAPUT)'
                        : selectedAnchor === 'chest'
                        ? '2 (COR)'
                        : selectedAnchor === 'left_arm'
                        ? '3 (BRACHIUM S.)'
                        : selectedAnchor === 'right_arm'
                        ? '4 (BRACHIUM D.)'
                        : selectedAnchor === 'pelvis'
                        ? '5 (PELVIS)'
                        : selectedAnchor === 'left_leg'
                        ? '6 (PES S.)'
                        : '7 (PES D.)'}
                    </span>
                    <h3 className="text-lg font-serif font-bold text-amber-200 mt-1">{activeRule.title}</h3>
                    <p className="text-xs font-serif italic text-slate-400">{activeRule.latinSubtitle}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                    {activeRule.status}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800">
                    <h4 className="text-xs font-mono text-amber-400 font-bold mb-1 flex items-center gap-1">
                      <Terminal className="w-3.5 h-3.5" />
                      Reguła Traktatu Code Da Vinci
                    </h4>
                    <p className="text-xs text-slate-200 font-sans leading-relaxed">{activeRule.description}</p>
                  </div>

                  <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800">
                    <h4 className="text-xs font-mono text-amber-400 font-bold mb-1 flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" />
                      Niezmiennik Systemowy (Kernel Invariant)
                    </h4>
                    <p className="text-xs text-amber-200/90 font-mono italic leading-relaxed">{activeRule.invariantText}</p>
                  </div>

                  {/* Safety Gate Associated with this Anchor */}
                  <div className="bg-amber-950/20 p-3.5 rounded-xl border border-amber-500/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-amber-300 font-bold flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-amber-400" />
                        {activeGate.name}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30">
                        {activeGate.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">{activeGate.description}</p>
                    <div className="text-[11px] font-mono text-rose-300 bg-rose-950/40 p-2 rounded border border-rose-500/30">
                      <strong>Akcja przy naruszeniu:</strong> {activeGate.failureAction}
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={onTriggerHarakiri}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-900/60 to-red-950 border border-rose-600/50 text-rose-200 text-xs font-mono font-bold flex items-center justify-center gap-2 hover:from-rose-800 hover:to-red-900 transition-all shadow-lg"
                  >
                    <Flame className="w-4 h-4 text-rose-400 animate-bounce" />
                    Wyzwól Test Procedury HARAKIRI (Asekuracja Dowodów)
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: All 7 Safety Gates */}
        {activeTab === 'GATES' && (
          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {safetyGates.map((gate) => (
                <div
                  key={gate.gateNumber}
                  className="bg-slate-950 rounded-xl p-4 border border-amber-500/20 hover:border-amber-500/50 transition-all flex flex-col justify-between space-y-3 shadow-lg group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        BRAMA #{gate.gateNumber}
                      </span>
                      <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        {gate.status}
                      </span>
                    </div>
                    <h4 className="text-sm font-serif font-bold text-slate-100 group-hover:text-amber-300 transition-colors">
                      {gate.name}
                    </h4>
                    <p className="text-[11px] font-serif italic text-slate-400">{gate.latinName}</p>
                    <p className="text-xs text-slate-300 leading-relaxed">{gate.description}</p>
                  </div>

                  <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800 space-y-1">
                    <div className="text-[10px] font-mono text-amber-400 font-semibold">Reguła Bramy:</div>
                    <p className="text-[11px] text-slate-300 font-sans">{gate.rule}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Code Da Vinci Manifesto Treaty */}
        {activeTab === 'MANIFESTO' && (
          <div className="mt-6 bg-slate-950 rounded-2xl p-6 border border-amber-500/30 space-y-6 text-slate-200 font-sans leading-relaxed">
            <div className="border-b border-amber-500/30 pb-4 text-center space-y-1">
              <h3 className="text-2xl font-serif font-bold text-amber-300">CODE DA VINCI</h3>
              <p className="text-sm font-serif italic text-amber-200/80">
                Kanon Architektury Agenta Autonomicznego i Niezmienników Jądra Michael Angelo
              </p>
              <p className="text-xs font-mono text-slate-400">Lock v0.3 — W1_LOCAL — Data obowiązywania: 2026-07-24</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="space-y-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <h4 className="font-serif font-bold text-sm text-amber-300 flex items-center gap-1.5">
                  <Key className="w-4 h-4 text-amber-400" />
                  I. Tożsamość Dyrektora
                </h4>
                <p>
                  Michael Angelo nie jest czatem, SaaS-em ani interfejsem graficznym. Jest bezstronnym, dowodowym
                  środowiskiem wykonawczym (runtime).
                </p>
                <p>
                  Hermes i inne agenty zewnętrzne są podległymi workerami o ograniczonych uprawnieniach. Nie posiadają
                  prawa wydawania grantów ani zatwierdzania własnych misji.
                </p>
              </div>

              <div className="space-y-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <h4 className="font-serif font-bold text-sm text-amber-300 flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-amber-400" />
                  II. Dowód Przed Zakończeniem
                </h4>
                <p>
                  Żadna misja nie osiąga stanu <code className="text-amber-300">COMPLETED</code> bez pozytywnej,
                  niezależnej weryfikacji modułu APR oraz utworzenia samopodpisanego Proof Bundle.
                </p>
                <p>Status zgłoszony przez dowolnego workera jest traktowany wyłącznie jako niezweryfikowana propozycja.</p>
              </div>

              <div className="space-y-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <h4 className="font-serif font-bold text-sm text-amber-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  III. Wyłącznik HARAKIRI
                </h4>
                <p>
                  W przypadku wykrycia nieuprawnionej operacji lub na żądanie operatora, HARAKIRI niezwłocznie wygasza
                  dzierżawy, zabija procesy potomne, unieważnia uprawnienia i niszczy piaskownicę.
                </p>
                <p>Dowody i logi są zabezpieczane i haszowane przed zniszczeniem środowiska.</p>
              </div>

              <div className="space-y-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <h4 className="font-serif font-bold text-sm text-amber-300 flex items-center gap-1.5">
                  <FileCode2 className="w-4 h-4 text-amber-400" />
                  IV. Niezmiennik Bazy SQLite WAL
                </h4>
                <p>
                  SQLite w trybie WAL jest jedynym trwałym źródłem prawdy. Żaden stan kolejki, dzierżawy ani weryfikacji
                  nie istnieje wyłącznie w pamięci operacyjnej Pythona/JS.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
