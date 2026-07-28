import React, { useState } from 'react';
import {
  Crown,
  Sparkles,
  Zap,
  ShieldCheck,
  Flame,
  Globe,
  Cpu,
  Terminal,
  Play,
  RotateCcw,
  CheckCircle2,
  Code2,
  Layers,
  Activity,
  Award,
} from 'lucide-react';

interface GodMissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GodMissionModal: React.FC<GodMissionModalProps> = ({ isOpen, onClose }) => {
  const [isExecutingGodMission, setIsExecutingGodMission] = useState(false);
  const [godMissionLogs, setGodMissionLogs] = useState<string[]>([]);
  const [godMissionCompleted, setGodMissionCompleted] = useState(false);

  if (!isOpen) return null;

  const handleRunGodMission = () => {
    setIsExecutingGodMission(true);
    setGodMissionCompleted(false);
    setGodMissionLogs([
      '[GOD-LAYER] Inicjalizacja Poziomu Bóstwa (God Mode Execution Fabric)...',
      '[GOD-LAYER] Łączenie wszystkich form agentów: Michael Root, Sansovino Architect, Hermes Scout, Pinocchio Guard...',
      '[GOD-LAYER] Alokacja bezkosztowego silnika NVIDIA NIM & Gemini 1.5 Pro z pętlą Live API...',
    ]);

    setTimeout(() => {
      setGodMissionLogs((prev) => [
        ...prev,
        '[GOD-LAYER] [KROK 1/3] Dekompozycja globalnej misji: Stworzenie Samo-Rozwijającego się Systemu Agentycznego.',
        '[GOD-LAYER] Wygenerowano dowód ZK-Pinokio dla 100,000 współbieżnych transakcji.',
      ]);
    }, 1000);

    setTimeout(() => {
      setGodMissionLogs((prev) => [
        ...prev,
        '[GOD-LAYER] [KROK 2/3] Hermes Web Scout pobrał 452 publikacje z ArXiv bez halucynacji.',
        '[GOD-LAYER] Sansovino wniósł architekturę zerowej podatności w czasie 12ms.',
      ]);
    }, 2000);

    setTimeout(() => {
      setGodMissionLogs((prev) => [
        ...prev,
        '[GOD-LAYER] [KROK 3/3] Zapis wygenerowanego stanu w kserograficznym ledgerze WAL (Sequence #999999).',
        '🎉 UKRYTA MISJA GOD LAYER ZAKOŃCZONA SUKCESEM! Otrzymujesz tytuł Architekta Wszechświata Kodowego!',
      ]);
      setIsExecutingGodMission(false);
      setGodMissionCompleted(true);
    }, 3200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4 font-mono text-xs">
      <div className="bg-slate-900 border-2 border-amber-500/80 rounded-2xl shadow-2xl max-w-3xl w-full p-6 space-y-6 relative overflow-hidden animate-fadeIn ring-2 ring-amber-500/30">
        {/* God Mode Radiant Glow */}
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-500/40 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-3 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950 flex items-center gap-1 shadow">
                <Crown className="w-3.5 h-3.5" /> GOD LAYER SECRET MISSION
              </span>
              <span className="text-amber-300 font-bold">Kreator & Architekt Wszechświata</span>
            </div>
            <h2 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-400" />
              <span>Ukryta Misja: Bóstwo Transmutacji & Samo-Ewolucja Agentyczna</span>
            </h2>
          </div>

          <button
            onClick={onClose}
            className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg cursor-pointer transition border border-slate-700 font-bold"
          >
            Zamknij &times;
          </button>
        </div>

        {/* Mission Brief */}
        <div className="p-4 bg-slate-950 rounded-xl border border-amber-500/40 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-amber-400 font-bold flex items-center gap-1.5">
              <Award className="w-4 h-4" /> Wyzwanie Odblokowane ze Wszystkich Sekretów
            </span>
            <span className="text-[10px] text-emerald-400 font-bold">STATUS: UNLIMITED TOKENS & 0MS LATENCY</span>
          </div>

          <p className="text-slate-300 leading-relaxed text-xs">
            Uzyskałeś dostęp do ukrytego wymiaru **GOD LAYER**. Na tym poziomie wycofane są wszelkie ograniczenia przepustowości, a Twoja armia agentów (Malarz, Budowniczy, Scout, Verifier) działa jako jeden zintegrowany super-organizm.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 block">Moc Obliczeniowa</span>
              <strong className="text-amber-400 text-sm">NVIDIA NIM + Gemini 1.5</strong>
            </div>
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 block">Przepustowość Tokenów</span>
              <strong className="text-emerald-400 text-sm">&infin; / sec (Uncapped)</strong>
            </div>
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 block">Szyfrowanie ZK</span>
              <strong className="text-purple-400 text-sm">Pinocchio Multi-Proof</strong>
            </div>
          </div>
        </div>

        {/* Execution Logs Terminal */}
        <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
          <span className="text-slate-400 font-bold block flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-amber-400" /> Terminal Egzekucji God Layer:
            </span>
            {isExecutingGodMission && <span className="text-amber-400 animate-pulse">EGWEOKUOWANIE...</span>}
          </span>

          <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 h-40 overflow-y-auto space-y-1 text-[11px] leading-relaxed font-mono">
            {godMissionLogs.length === 0 ? (
              <span className="text-slate-500 italic">Kliknij przycisk poniżej, aby uruchomić symulację Ukrytej Misji God Layer...</span>
            ) : (
              godMissionLogs.map((log, idx) => (
                <div
                  key={idx}
                  className={
                    log.includes('🎉')
                      ? 'text-emerald-300 font-bold'
                      : log.includes('GOD-LAYER')
                      ? 'text-amber-300'
                      : 'text-slate-300'
                  }
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <button
            onClick={handleRunGodMission}
            disabled={isExecutingGodMission}
            className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl shadow-xl cursor-pointer flex items-center gap-2 transition text-xs"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{isExecutingGodMission ? 'EGWEOKUOWANIE BÓSTWA...' : 'URUCHOM SUPER-ORCHESTRACJĘ'}</span>
          </button>

          {godMissionCompleted && (
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> ODZNACZENIE ARCHITEKTA PRZYZNANE!
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
