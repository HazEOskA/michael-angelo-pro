import React from 'react';
import { MichaelMood } from '../types';
import { MICHAEL_IMAGES } from '../data/initialData';
import {
  ShieldAlert,
  Sparkles,
  Compass,
  CheckCircle2,
  Activity,
  Flame,
  Brain,
  Layers,
  Lock,
} from 'lucide-react';

interface MichaelAvatarProps {
  currentMood: MichaelMood;
  onSelectMood: (mood: MichaelMood) => void;
  thoughtProcess: string;
  heartbeatCount: number;
  lastVerifiedHash: string;
  onTriggerHarakiri: () => void;
}

export const MichaelAvatar: React.FC<MichaelAvatarProps> = ({
  currentMood,
  onSelectMood,
  thoughtProcess,
  heartbeatCount,
  lastVerifiedHash,
  onTriggerHarakiri,
}) => {
  const getMoodConfig = (mood: MichaelMood) => {
    switch (mood) {
      case 'PAINTER':
        return {
          title: 'Wersja 1: PAINTER / EXPLORER',
          subtitle: 'Prototyping & Zero-Effect Exploration Boundary',
          image: MICHAEL_IMAGES.PAINTER,
          accentColor: 'from-sky-500/20 to-blue-600/30 border-sky-400/50 text-sky-300',
          badgeBg: 'bg-sky-950/80 text-sky-300 border-sky-500/40',
          icon: Sparkles,
          poseDescription:
            'Siedząca pozycja artysty z cyfrowym piórem i pergaminem. Bada warianty w szczelnej piaskownicy bez wpływu na otoczenie.',
          quote: '„Najpierw kreślę wzór w bezpiecznej ciszy umysłu, nim kamień otrzyma cios.”',
        };
      case 'ARCHITECT':
        return {
          title: 'Wersja 2: ARCHITECT / EXECUTION',
          subtitle: 'Deterministic Gated Execution & Verified Proof',
          image: MICHAEL_IMAGES.ARCHITECT,
          accentColor: 'from-amber-500/20 to-amber-700/30 border-amber-400/50 text-amber-300',
          badgeBg: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
          icon: Compass,
          poseDescription:
            'Wyprostowana, dostojna postawa z cyrklem i złotym planem architektonicznym. Zarządza 7 Bramami i egzekwuje dowód APR.',
          quote: '„Prawda wykonania mieści się w geometrii dowodu, a nie w zapowiedziach.”',
        };
      case 'HARAKIRI':
        return {
          title: 'Wersja 3: HARAKIRI / EMERGENCY',
          subtitle: 'Atomic Revocation & Sandbox Destruction',
          image: MICHAEL_IMAGES.HARAKIRI,
          accentColor: 'from-rose-600/30 to-red-900/40 border-rose-500/60 text-rose-300',
          badgeBg: 'bg-rose-950/90 text-rose-300 border-rose-500/60',
          icon: Flame,
          poseDescription:
            'Dynamiczny gest odcięcia z mieczem pośród czerwonych iskier. Natychmiast unicestwia procesy, unieważnia klucze i zabezpiecza dowody.',
          quote: '„Lepiej zniszczyć piaskownicę, niż dopuścić do skażenia ziarna prawdy.”',
        };
      case 'VERIFYING':
        return {
          title: 'Wersja 4: VERIFIER / PINOCCHIO',
          subtitle: 'Independent Evidence & Integrity Inspection',
          image: MICHAEL_IMAGES.VERIFYING,
          accentColor: 'from-emerald-500/20 to-emerald-700/30 border-emerald-400/50 text-emerald-300',
          badgeBg: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40',
          icon: CheckCircle2,
          badgeText: 'Paryfikacja',
          poseDescription:
            'Skupiona obserwacja z soczewką powiększającą i siatką proporcji. Bada zgodność deklaracji z dowodami w SQLite WAL.',
          quote: '„Deklaracja bez szyfrowanego dowodu jest tylko cieniem bez ciała.”',
        };
      case 'ALERT':
        return {
          title: 'Wersja 5: ALERT / ANOMALY',
          subtitle: 'Security Violation & Isolation Warning',
          image: MICHAEL_IMAGES.ALERT,
          accentColor: 'from-red-600/30 to-orange-700/40 border-red-500/60 text-red-300',
          badgeBg: 'bg-red-950/90 text-red-300 border-red-500/60',
          icon: ShieldAlert,
          poseDescription:
            'Ostrzegawczy gest tarczy. Naruszenie reguły 7 Bram wstrzymuje kolejkę i włącza procedury kwarantanny.',
          quote: '„Anomalia została wykryta. Wstrzymuję wydawanie jakichkolwiek uprawnień.”',
        };
      default:
        return {
          title: 'Status Domyślny: DAEMON 24/7 (IDLE)',
          subtitle: 'Persistent Queue Listener & WAL Synchronization',
          image: MICHAEL_IMAGES.IDLE,
          accentColor: 'from-cyan-500/20 to-slate-800/40 border-cyan-500/40 text-cyan-300',
          badgeBg: 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40',
          icon: Brain,
          poseDescription:
            'Cicha postawa na tronowym fotelu wśród orbity sfer danych. Nadzoruje pętlę zdarzeń i stan kolejki.',
          quote: '„Czuwam bezustannie. SQLite WAL jest jedynym niezmiennym źródłem prawdy.”',
        };
    }
  };

  const config = getMoodConfig(currentMood);
  const MoodIcon = config.icon;

  return (
    <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl border border-amber-500/20 p-6 shadow-2xl relative overflow-hidden">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              MICHAEL ANGELO KERNEL v0.3
            </span>
            <span className="flex items-center gap-1 text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              DAEMON 24/7 ACTIVE
            </span>
          </div>
          <h2 className="text-xl font-serif font-bold text-slate-100 tracking-wide mt-1">
            Dyrektor, Scheduler i Verifier
          </h2>
        </div>

        {/* Dynamic Pose Selectors */}
        <div className="flex items-center gap-1.5 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => onSelectMood('PAINTER')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
              currentMood === 'PAINTER'
                ? 'bg-sky-500/30 text-sky-200 border border-sky-400/50 shadow-md shadow-sky-950'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
            title="Przełącz w tryb PAINTER (Prototypowanie)"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Painter</span>
          </button>

          <button
            onClick={() => onSelectMood('ARCHITECT')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
              currentMood === 'ARCHITECT'
                ? 'bg-amber-500/30 text-amber-200 border border-amber-400/50 shadow-md shadow-amber-950'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
            title="Przełącz w tryb ARCHITECT (Deterministyczna egzekucja)"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Architect</span>
          </button>

          <button
            onClick={() => onSelectMood('IDLE')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
              currentMood === 'IDLE'
                ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-400/50 shadow-md shadow-cyan-950'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
            title="Przełącz w tryb Czuwania (Daemon 24/7)"
          >
            <Brain className="w-3.5 h-3.5" />
            <span>Idle</span>
          </button>

          <button
            onClick={onTriggerHarakiri}
            className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 bg-rose-900/40 text-rose-300 border border-rose-600/50 hover:bg-rose-800/60 transition-all shadow-md shadow-rose-950"
            title="Wyzwól natychmiastowe HARAKIRI"
          >
            <Flame className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            <span>HARAKIRI</span>
          </button>
        </div>
      </div>

      {/* Main Character Showcase Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-stretch">
        {/* Left Column: Character Image with Aura & Frame */}
        <div className="lg:col-span-5 flex flex-col items-center justify-between bg-slate-950/80 rounded-xl border border-slate-800 p-4 relative overflow-hidden group">
          <div
            className={`absolute inset-0 bg-gradient-to-b ${config.accentColor} opacity-20 pointer-events-none transition-all duration-700`}
          />

          {/* Top Status Tag */}
          <div className="w-full flex justify-between items-center z-10 mb-3">
            <span className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold flex items-center gap-1.5 border ${config.badgeBg}`}>
              <MoodIcon className="w-3.5 h-3.5" />
              {currentMood} MODE
            </span>
            <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
              <Activity className="w-3 h-3 text-amber-400 animate-spin" />
              Heartbeat #{heartbeatCount}
            </span>
          </div>

          {/* Character Image Display */}
          <div className="relative w-full aspect-square max-w-[280px] rounded-xl overflow-hidden border border-amber-500/30 shadow-2xl z-10 transition-transform duration-500 group-hover:scale-[1.02]">
            <img
              src={config.image}
              alt={`Michael Angelo - ${currentMood}`}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-2 left-2 right-2 text-center">
              <p className="text-xs font-serif italic text-amber-200/90 bg-slate-950/80 px-2 py-1 rounded border border-amber-500/20 backdrop-blur-sm">
                {config.quote}
              </p>
            </div>
          </div>

          {/* Pose Explanation Box */}
          <div className="mt-4 w-full bg-slate-900/80 p-3 rounded-lg border border-slate-800 z-10">
            <h4 className="text-xs font-mono font-bold text-amber-400 mb-1 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5" />
              {config.title}
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">{config.poseDescription}</p>
          </div>
        </div>

        {/* Right Column: Reasoning Cortex, Safety Rules & Real-time State */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          {/* Active Thought Stream Box */}
          <div className="bg-slate-950/80 rounded-xl p-4 border border-slate-800 relative">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-amber-400 flex items-center gap-1.5 font-semibold">
                <Brain className="w-4 h-4 text-amber-400" />
                CORTEX REASONING STREAM (MICHAEL ANGELO DEMENTIA)
              </span>
              <span className="text-[10px] font-mono text-slate-500">WAL Transaction Sync</span>
            </div>
            <div className="bg-slate-900/90 rounded-lg p-3 border border-slate-800 font-mono text-xs text-slate-200 leading-relaxed shadow-inner">
              <p className="text-amber-300/90 font-semibold mb-1">&gt; Current Directive:</p>
              <p className="text-slate-300 italic">{thoughtProcess}</p>
            </div>
          </div>

          {/* Four Key Governance Pillars */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
              <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1 mb-1">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                Gated Capability
              </div>
              <div className="text-xs font-bold text-slate-200">
                {currentMood === 'PAINTER' ? 'Zero Side-Effects (Sandbox)' : '7 Safety Gates Enforced'}
              </div>
            </div>

            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
              <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Proof Bundle Check
              </div>
              <div className="text-xs font-bold text-slate-200 truncate font-mono" title={lastVerifiedHash}>
                {lastVerifiedHash.substring(0, 16)}...
              </div>
            </div>

            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
              <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1 mb-1">
                <Brain className="w-3.5 h-3.5 text-sky-400" />
                Worker Hierarchy
              </div>
              <div className="text-xs font-bold text-slate-200">
                Michael Angelo (Master) &rarr; Hermes (Bridge)
              </div>
            </div>

            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
              <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1 mb-1">
                <Activity className="w-3.5 h-3.5 text-purple-400" />
                Persistence Layer
              </div>
              <div className="text-xs font-bold text-slate-200">SQLite WAL Append-Only</div>
            </div>
          </div>

          {/* Bottom Quick Manifesto Rule */}
          <div className="bg-amber-950/20 rounded-xl p-3 border border-amber-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              <p className="text-xs text-amber-200/90 font-serif">
                <strong className="font-mono uppercase text-amber-300">Code Da Vinci Invariant:</strong> „Pulpit jest projekcją stanu. Nie może nadawać uprawnień ani zamykać misji bez APR.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
