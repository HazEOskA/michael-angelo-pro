import React from 'react';
import { WatcherItem } from '../types';
import { Activity, Clock, ShieldCheck, Play, RefreshCw, Layers } from 'lucide-react';

interface WatchersAndCronProps {
  watchers: WatcherItem[];
  onTriggerCheckWatcher: (id: string) => void;
  uptimeSeconds: number;
  heartbeats: number;
}

export const WatchersAndCron: React.FC<WatchersAndCronProps> = ({
  watchers,
  onTriggerCheckWatcher,
  uptimeSeconds,
  heartbeats,
}) => {
  const formatUptime = (sec: number) => {
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    return `${hrs}g ${mins}m`;
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl border border-amber-500/20 p-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                DURABLE DAEMON 24/7 & WATCHERS
              </span>
              <span className="text-xs font-mono text-slate-400">Continuous Monitoring Loop v0.3</span>
            </div>
            <h2 className="text-xl font-serif font-bold text-slate-100 mt-1 flex items-center gap-2">
              <Activity className="w-5 h-5 text-amber-400" />
              Obserwatorzy Zdarzeń i Pętla Czasowa
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-300 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            <div>
              <span className="text-slate-500">Uptime Daemon:</span>{' '}
              <strong className="text-emerald-400">{formatUptime(uptimeSeconds)}</strong>
            </div>
            <div className="w-px h-4 bg-slate-800" />
            <div>
              <span className="text-slate-500">Heartbeats:</span>{' '}
              <strong className="text-amber-300">#{heartbeats}</strong>
            </div>
          </div>
        </div>

        {/* Watchers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {watchers.map((wtc) => (
            <div key={wtc.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 shadow-lg">
              <div className="flex justify-between items-center">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-sky-950 text-sky-300 border border-sky-500/30">
                  {wtc.type}
                </span>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30">
                  {wtc.status}
                </span>
              </div>

              <h4 className="text-sm font-serif font-bold text-slate-100">{wtc.name}</h4>
              <p className="text-xs font-mono text-slate-400 truncate">Cel: {wtc.target}</p>

              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-1 text-xs font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>Wartość Bazowa:</span>
                  <span className="text-slate-200">{wtc.baselineValue}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Kolejne Dopasowania:</span>
                  <span className="text-amber-300 font-bold">
                    {wtc.matchesConsecutive} / {wtc.requiredMatches}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-1">
                <span className="text-[10px] font-mono text-slate-500">Ostatnia kontrola: {wtc.lastChecked}</span>
                <button
                  onClick={() => onTriggerCheckWatcher(wtc.id)}
                  className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 text-xs font-mono rounded-lg transition-all flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  Sprawdź Teraz
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
