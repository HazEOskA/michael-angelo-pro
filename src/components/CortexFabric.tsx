import React from 'react';
import { CortexModel } from '../types';
import { Cpu, Zap, Activity, ShieldCheck, Sliders } from 'lucide-react';

interface CortexFabricProps {
  models: CortexModel[];
  onToggleModel: (id: string) => void;
  onUpdateTemperature: (id: string, temp: number) => void;
}

export const CortexFabric: React.FC<CortexFabricProps> = ({ models, onToggleModel, onUpdateTemperature }) => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl border border-amber-500/20 p-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                CORTEX MODEL FABRIC v0.2
              </span>
              <span className="text-xs font-mono text-slate-400">Multi-Model Routing & Latency Optimization</span>
            </div>
            <h2 className="text-xl font-serif font-bold text-slate-100 mt-1 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-amber-400" />
              Siatka Modeli AI i Progi Weryfikacji
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {models.map((model) => (
            <div
              key={model.id}
              className={`p-4 rounded-xl border transition-all flex flex-col justify-between space-y-3 ${
                model.active
                  ? 'bg-slate-950 border-amber-500/40 shadow-xl'
                  : 'bg-slate-950/50 border-slate-800 opacity-60'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                    {model.provider}
                  </span>
                  <button
                    onClick={() => onToggleModel(model.id)}
                    className={`w-4 h-4 rounded-full border transition-all ${
                      model.active ? 'bg-emerald-400 border-emerald-300 shadow-md shadow-emerald-950' : 'bg-slate-800 border-slate-600'
                    }`}
                    title={model.active ? 'Wyłącz model' : 'Włącz model'}
                  />
                </div>

                <h3 className="text-base font-serif font-bold text-slate-100">{model.name}</h3>
                <p className="text-xs font-mono text-amber-300">{model.alias}</p>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>Opóźnienie (Latency):</span>
                  <span className="text-emerald-400 font-bold">{model.latencyMs} ms</span>
                </div>

                <div className="flex justify-between text-slate-400">
                  <span>Kontekst Max:</span>
                  <span className="text-slate-200">{(model.maxTokens / 1024).toFixed(0)}k tokenów</span>
                </div>

                <div className="space-y-1 pt-1">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>Temperatura Propozycji:</span>
                    <span className="text-amber-300 font-bold">{model.temperature}</span>
                  </div>
                  <input
                    type="range"
                    min="0.0"
                    max="1.0"
                    step="0.05"
                    value={model.temperature}
                    onChange={(e) => onUpdateTemperature(model.id, parseFloat(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
