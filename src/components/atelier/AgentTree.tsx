import React from 'react';
import { AgentNode } from '../../atelier/types';
import { Bot, Cpu, Terminal, ShieldCheck, CornerDownRight, Zap, AlertTriangle } from 'lucide-react';

interface AgentTreeProps {
  agents: AgentNode[];
  selectedAgentId?: string;
  onSelectAgent: (agentId: string) => void;
}

export const AgentTree: React.FC<AgentTreeProps> = ({
  agents,
  selectedAgentId,
  onSelectAgent,
}) => {
  const rootAgent = agents.find((a) => !a.parentId);
  const getSubagents = (parentId: string) => agents.filter((a) => a.parentId === parentId);

  const renderAgentCard = (agent: AgentNode, level: number = 0) => {
    const isSelected = selectedAgentId === agent.id;

    return (
      <div key={agent.id} className="space-y-2">
        <div
          onClick={() => onSelectAgent(agent.id)}
          className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg ${
            isSelected
              ? 'bg-amber-500/10 border-amber-500/60 ring-1 ring-amber-500/40'
              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
          }`}
          style={{ marginLeft: `${level * 20}px` }}
        >
          {/* Left: Icon & Hierarchy Marker & Name */}
          <div className="flex items-center gap-3">
            {level > 0 && <CornerDownRight className="w-4 h-4 text-slate-500 shrink-0" />}
            <div
              className={`p-2 rounded-lg shrink-0 ${
                agent.type === 'COORDINATOR'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : agent.type === 'TRUST_COUNCIL'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                  : agent.type === 'BROWSER_SCOUT'
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                  : 'bg-slate-800 text-slate-300 border border-slate-700'
              }`}
            >
              {agent.type === 'COORDINATOR' ? (
                <Cpu className="w-4 h-4" />
              ) : agent.type === 'TRUST_COUNCIL' ? (
                <ShieldCheck className="w-4 h-4" />
              ) : (
                <Bot className="w-4 h-4" />
              )}
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-100">{agent.name}</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                  {agent.type}
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate max-w-xs">{agent.activeTask || 'Czuwanie...'}</p>
            </div>
          </div>

          {/* Right: Operational Badges */}
          <div className="flex items-center gap-3 font-mono text-xs text-slate-400 flex-wrap">
            <div className="flex items-center gap-1 bg-slate-950/60 px-2 py-1 rounded border border-slate-800">
              <Terminal className="w-3 h-3 text-amber-400" />
              <span className="text-[11px] text-slate-300">{agent.activeTool || 'idle'}</span>
            </div>

            <div className="text-[11px] bg-slate-950/60 px-2 py-1 rounded border border-slate-800">
              <span className="text-emerald-400">${agent.costUSD.toFixed(3)}</span> &bull; {agent.tokensUsed} tokens
            </div>

            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                agent.status === 'RUNNING'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : agent.status === 'WAITING'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : agent.status === 'HARAKIRI'
                  ? 'bg-rose-500/30 text-rose-300 border border-rose-500/50'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {agent.status}
            </span>
          </div>
        </div>

        {/* Render child subagents */}
        {getSubagents(agent.id).map((sub) => renderAgentCard(sub, level + 1))}
      </div>
    );
  };

  return (
    <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" />
          <h2 className="text-base font-serif font-bold text-slate-100">Hierarchia Agentów & Subagentów</h2>
        </div>
        <span className="text-xs font-mono text-slate-400">Łącznie: {agents.length} agentów</span>
      </div>

      <div className="space-y-3">
        {rootAgent ? renderAgentCard(rootAgent, 0) : <p className="text-xs text-slate-500">Brak aktywnego korzenia.</p>}
      </div>
    </div>
  );
};
