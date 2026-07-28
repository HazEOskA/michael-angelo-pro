import React, { useState } from 'react';
import { TakeoverState } from '../../atelier/types';
import { globalTakeoverManager } from '../../atelier/takeover';
import { MousePointer, ShieldAlert, CheckCircle2, Terminal, ArrowRight, Save, Lock } from 'lucide-react';

interface TakeoverPanelProps {
  onNotify: (msg: string) => void;
}

export const TakeoverPanel: React.FC<TakeoverPanelProps> = ({ onNotify }) => {
  const [takeoverState, setTakeoverState] = useState<TakeoverState>(globalTakeoverManager.getState());
  const [commandInput, setCommandInput] = useState('');
  const [notesInput, setNotesInput] = useState('');

  const handleStartTakeover = async () => {
    onNotify('Inicjalizacja protokołu przejęcia kontroli (Takeover Protocol)...');
    const newState = await globalTakeoverManager.requestTakeover('operator-01', 'agent-michael-root');
    setTakeoverState(newState);
    onNotify('Przejęto bezpośrednią kontrolę nad sesją agenta.');
  };

  const handleExecuteOperatorCommand = () => {
    if (!commandInput.trim()) return;
    globalTakeoverManager.recordIntervention('OPERATOR_EXEC', commandInput);
    setCommandInput('');
    setTakeoverState(globalTakeoverManager.getState());
    onNotify('Wykonano ręczną komendę operatora w piaskownicy.');
  };

  const handleReleaseControl = async () => {
    onNotify('Oddawanie kontroli. Generowanie checkpointu i walidacja zmiennych...');
    const newState = await globalTakeoverManager.releaseTakeover();
    setTakeoverState(newState);
    onNotify('Kontrola oddana agentowi. Checkpoint zapisany w APR.');
  };

  return (
    <div className="bg-slate-900/90 rounded-2xl border border-amber-500/40 shadow-2xl p-6 space-y-5 font-mono">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <MousePointer className="w-5 h-5 text-amber-400" />
          <h2 className="text-base font-serif font-bold text-slate-100">Operator Takeover Protocol (v0.4)</h2>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-bold border ${
            takeoverState.status === 'ACTIVE'
              ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 animate-pulse'
              : 'bg-slate-800 text-slate-400 border-slate-700'
          }`}
        >
          STAN: {takeoverState.status}
        </span>
      </div>

      {/* Protocol Progress Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        {['PAUSING', 'CHECKPOINTING', 'READY', 'ACTIVE'].map((step, idx) => (
          <div
            key={step}
            className={`p-2.5 rounded-xl border text-center transition ${
              takeoverState.status === step || (takeoverState.status === 'ACTIVE' && idx <= 3)
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 font-bold'
                : 'bg-slate-950/60 border-slate-800 text-slate-500'
            }`}
          >
            Krok {idx + 1}: {step}
          </div>
        ))}
      </div>

      {/* Main Controls */}
      {takeoverState.status === 'NONE' ? (
        <div className="text-center py-6 space-y-3 bg-slate-950/60 rounded-xl border border-slate-800">
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Przycisk TAKE CONTROL bezpiecznie zatrzymuje operacje podagenta, tworzy punkt przywracania piaskownicy i przyznaje pełną kontrolę operatorowi.
          </p>
          <button
            onClick={handleStartTakeover}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-lg border border-amber-300 transition cursor-pointer flex items-center gap-2 mx-auto"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>PRZEJMIJ KONTROLĘ (TAKE CONTROL)</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Active Operator Terminal Input */}
          <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-3">
            <label className="text-xs text-amber-300 font-bold block flex items-center gap-1.5">
              <Terminal className="w-4 h-4" />
              Terminal Interwencji Operatora:
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Wpisz komendę do wykonania w piaskownicy przejętego agenta..."
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                className="flex-1 bg-slate-900 text-slate-200 px-3 py-2 rounded-lg border border-slate-800 text-xs outline-none focus:border-amber-500"
              />
              <button
                onClick={handleExecuteOperatorCommand}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs cursor-pointer"
              >
                Wykonaj
              </button>
            </div>
          </div>

          {/* Interventions Log */}
          <div className="space-y-1.5">
            <span className="text-xs text-slate-400">Rejestr Akcji Operatora:</span>
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1 max-h-36 overflow-y-auto">
              {takeoverState.interventions.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-slate-300">
                  <span className="text-amber-400 font-bold">[{item.action}]</span>
                  <span className="text-slate-400 truncate flex-1 mx-2">{item.details}</span>
                  <span className="text-[10px] text-slate-500">{new Date(item.timestamp).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleReleaseControl}
            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded-xl border border-emerald-400 transition cursor-pointer flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>ODDAJ KONTROLĘ AGENTOWI (RETURN CONTROL)</span>
          </button>
        </div>
      )}
    </div>
  );
};
