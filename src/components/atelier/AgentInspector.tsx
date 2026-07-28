import React from 'react';
import { AgentNode, AgentStatus } from '../../atelier/types';
import {
  ShieldCheck,
  Pause,
  Play,
  XCircle,
  AlertTriangle,
  Folder,
  Key,
  ShieldAlert,
  Activity,
  Cpu,
} from 'lucide-react';

interface AgentInspectorProps {
  agent: AgentNode | undefined;
  onUpdateStatus: (agentId: string, status: AgentStatus) => void;
  onTriggerHarakiri: (agentId: string) => void;
  onClose: () => void;
}

export const AgentInspector: React.FC<AgentInspectorProps> = ({
  agent,
  onUpdateStatus,
  onTriggerHarakiri,
  onClose,
}) => {
  if (!agent) {
    return (
      <div className="bg-slate-900/80 rounded-2xl p-6 border border-slate-800 text-center text-slate-500 text-xs font-mono">
        Wybierz agenta z drzewa hierarchii, aby wyświetlić szczegóły inspektora.
      </div>
    );
  }

  return (
    <div className="bg-slate-900/90 rounded-2xl p-5 border border-amber-500/30 space-y-5 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex items-start justify-between border-b border-slate-800 pb-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              INSPEKTOR AGENTA
            </span>
            <span className="text-xs font-mono text-slate-400">ID: {agent.id}</span>
          </div>
          <h3 className="text-lg font-serif font-bold text-slate-100 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-amber-400" />
            <span>{agent.name}</span>
          </h3>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-200 font-mono text-xs cursor-pointer px-2 py-1 bg-slate-800 rounded border border-slate-700"
        >
          &times; Zamknij
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
        <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
          <span className="text-slate-500 text-[10px] block">STATUS</span>
          <strong
            className={`font-bold ${
              agent.status === 'RUNNING' ? 'text-emerald-400' : 'text-amber-400'
            }`}
          >
            {agent.status}
          </strong>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
          <span className="text-slate-500 text-[10px] block">KOSZT & TOKENY</span>
          <strong className="text-slate-200">
            ${agent.costUSD.toFixed(3)} ({agent.tokensUsed})
          </strong>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
          <span className="text-slate-500 text-[10px] block">UPTIME</span>
          <strong className="text-slate-200">{agent.uptimeSeconds}s</strong>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
          <span className="text-slate-500 text-[10px] block">PEWNOŚĆ (VERIFIER)</span>
          <strong className="text-purple-300">{(agent.confidenceScore * 100).toFixed(0)}%</strong>
        </div>
      </div>

      {/* Workspace & Capabilities */}
      <div className="space-y-3 font-mono text-xs">
        <div className="flex items-center gap-2 text-slate-300 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
          <Folder className="w-4 h-4 text-sky-400 shrink-0" />
          <span className="text-slate-400">Workspace:</span>
          <span className="text-slate-200 font-bold truncate">{agent.workspacePath}</span>
        </div>

        <div className="space-y-1.5">
          <span className="text-slate-400 text-[11px] flex items-center gap-1">
            <Key className="w-3.5 h-3.5 text-amber-400" />
            Uprawnienia & Capabilities ({agent.capabilities.length}):
          </span>
          <div className="flex flex-wrap gap-1.5">
            {agent.capabilities.map((cap) => (
              <span
                key={cap}
                className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 border border-slate-700"
              >
                {cap}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Governance Actions Bar */}
      <div className="pt-3 border-t border-slate-800 flex items-center gap-2 flex-wrap">
        <button
          onClick={() => onUpdateStatus(agent.id, agent.status === 'RUNNING' ? 'WAITING' : 'RUNNING')}
          className="px-3 py-1.5 rounded-lg font-mono text-xs font-semibold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 cursor-pointer flex items-center gap-1.5"
        >
          {agent.status === 'RUNNING' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{agent.status === 'RUNNING' ? 'PAUSE AGENT' : 'RESUME AGENT'}</span>
        </button>

        <button
          onClick={() => onUpdateStatus(agent.id, 'QUARANTINED')}
          className="px-3 py-1.5 rounded-lg font-mono text-xs font-semibold bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 cursor-pointer flex items-center gap-1.5"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>QUARANTINE</span>
        </button>

        <button
          onClick={() => onUpdateStatus(agent.id, 'CANCELLED')}
          className="px-3 py-1.5 rounded-lg font-mono text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 cursor-pointer flex items-center gap-1.5"
        >
          <XCircle className="w-3.5 h-3.5 text-slate-400" />
          <span>CANCEL</span>
        </button>

        <button
          onClick={() => onTriggerHarakiri(agent.id)}
          className="px-3 py-1.5 rounded-lg font-mono text-xs font-bold bg-rose-600/80 hover:bg-rose-600 text-white border border-rose-400 cursor-pointer flex items-center gap-1.5 ml-auto"
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>HARAKIRI AGENT</span>
        </button>
      </div>
    </div>
  );
};
