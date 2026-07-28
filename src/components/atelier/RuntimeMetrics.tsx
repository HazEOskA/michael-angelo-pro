import React from 'react';
import { TelemetryHealth } from '../../atelier/types';
import { Activity, ShieldCheck, Database, Cpu, Wifi, Server, Zap } from 'lucide-react';

interface RuntimeMetricsProps {
  health: TelemetryHealth;
}

export const RuntimeMetrics: React.FC<RuntimeMetricsProps> = ({ health }) => {
  return (
    <div className="bg-slate-900/90 rounded-2xl border border-slate-800 shadow-2xl p-5 space-y-4 font-mono">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-amber-400" />
          <h2 className="text-base font-serif font-bold text-slate-100">Atelier Telemetry Gateway Metrics</h2>
        </div>
        <span className="text-xs text-slate-400">Port: 8001 (WS/HTTP)</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px] block">STATUS POŁĄCZENIA</span>
          <strong className="text-emerald-400 font-bold flex items-center gap-1">
            <Wifi className="w-3.5 h-3.5" /> {health.status}
          </strong>
        </div>

        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px] block">WSZYSTKIE ZDARZENIA</span>
          <strong className="text-slate-200 font-bold">{health.totalEvents} evt</strong>
        </div>

        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px] block">ZREDAGOWANE SEKRETY</span>
          <strong className="text-rose-400 font-bold">{health.redactionCount} keys</strong>
        </div>

        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
          <span className="text-slate-500 text-[10px] block">RECONNECTS</span>
          <strong className="text-amber-400 font-bold">{health.reconnectCount} times</strong>
        </div>
      </div>

      <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1">
        <div className="flex justify-between">
          <span>Limity retencji: <strong className="text-slate-200">7 DNI (light payload) / 24h (binary frames)</strong></span>
          <span>Max widoczne linie terminala: <strong className="text-amber-300">2,000 lines</strong></span>
        </div>
      </div>
    </div>
  );
};
