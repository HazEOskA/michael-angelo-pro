import React from 'react';
import { TelemetryHealth, ConnectionStatus } from '../../atelier/types';
import {
  Activity,
  Wifi,
  WifiOff,
  AlertOctagon,
  RefreshCw,
  ShieldAlert,
  Pause,
  Play,
  Zap,
} from 'lucide-react';

interface MissionLiveHeaderProps {
  missionId: string;
  missionTitle: string;
  health: TelemetryHealth;
  activeAgentCount: number;
  isPaused: boolean;
  onTogglePause: () => void;
  onTriggerHarakiri: () => void;
  onSimulateReconnect: () => void;
}

export const MissionLiveHeader: React.FC<MissionLiveHeaderProps> = ({
  missionId,
  missionTitle,
  health,
  activeAgentCount,
  isPaused,
  onTogglePause,
  onTriggerHarakiri,
  onSimulateReconnect,
}) => {
  const getStatusBadge = (status: ConnectionStatus) => {
    switch (status) {
      case 'LIVE':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            LIVE (127.0.0.1:8001)
          </span>
        );
      case 'RECONNECTING':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 animate-pulse">
            <RefreshCw className="w-3 h-3 animate-spin" />
            RECONNECTING...
          </span>
        );
      case 'RECOVERING':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-sky-500/10 text-sky-400 border border-sky-500/30">
            <Activity className="w-3 h-3 animate-bounce" />
            RECOVERING GAP
          </span>
        );
      case 'OFFLINE':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-800 text-slate-400 border border-slate-700">
            <WifiOff className="w-3 h-3" />
            OFFLINE
          </span>
        );
      case 'INTEGRITY ERROR':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
            <AlertOctagon className="w-3 h-3 text-rose-400" />
            HASH GAP ERROR
          </span>
        );
    }
  };

  return (
    <header className="bg-slate-900/90 border-b border-amber-500/20 px-6 py-4 rounded-2xl shadow-2xl space-y-3 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Left: Mission ID & Title */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
              ATELIER LIVE v0.4
            </span>
            <span className="text-xs font-mono text-slate-400">MISSION ID: {missionId}</span>
            {getStatusBadge(health.status)}
          </div>
          <h1 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
            <span>{missionTitle}</span>
          </h1>
        </div>

        {/* Right: Quick Operational Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={onSimulateReconnect}
            title="Simulate WebSocket Cursor Reconnect"
            className="px-3 py-1.5 rounded-lg font-mono text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Test Reconnect</span>
          </button>

          <button
            onClick={onTogglePause}
            className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-semibold border transition flex items-center gap-1.5 cursor-pointer ${
              isPaused
                ? 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400'
                : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border-amber-500/40'
            }`}
          >
            {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5 fill-current" />}
            <span>{isPaused ? 'WZNOW STREAM' : 'PAUSE AGENTS'}</span>
          </button>

          <button
            onClick={onTriggerHarakiri}
            className="px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold bg-rose-600/90 hover:bg-rose-600 text-white border border-rose-400 shadow-lg transition flex items-center gap-1.5 cursor-pointer"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>HARAKIRI</span>
          </button>
        </div>
      </div>

      {/* Stats Ticker */}
      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400 flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-sky-400">
            <Zap className="w-3.5 h-3.5" />
            Aktywni Agenci: <strong className="text-slate-200">{activeAgentCount}</strong>
          </span>
          <span>
            Sekwencja Streamu: <strong className="text-amber-400">#{health.lastSequence}</strong>
          </span>
          <span>
            Opóźnienie Gatewaya: <strong className="text-emerald-400">{health.latencyMs} ms</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <span>Zredagowane Sekrety: <strong className="text-rose-400">{health.redactionCount}</strong></span>
          <span>Host Gateway: <strong className="text-slate-300">http://127.0.0.1:8001</strong></span>
        </div>
      </div>
    </header>
  );
};
