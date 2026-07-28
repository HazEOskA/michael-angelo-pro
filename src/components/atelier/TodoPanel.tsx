import React from 'react';
import { MissionTask, MissionTaskStatus } from '../../atelier/types';
import {
  ListTodo,
  CheckCircle2,
  Clock,
  AlertOctagon,
  ArrowRight,
  ShieldCheck,
  DollarSign,
  FileCheck,
} from 'lucide-react';

interface TodoPanelProps {
  tasks: MissionTask[];
  onSelectTask?: (taskId: string) => void;
}

export const TodoPanel: React.FC<TodoPanelProps> = ({ tasks }) => {
  const completedCount = tasks.filter((t) => t.status === 'COMPLETED').length;
  const overallProgress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const getStatusBadge = (status: MissionTaskStatus) => {
    switch (status) {
      case 'COMPLETED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> COMPLETED
          </span>
        );
      case 'RUNNING':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1 animate-pulse">
            <Clock className="w-3 h-3" /> RUNNING
          </span>
        );
      case 'BLOCKED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
            <AlertOctagon className="w-3 h-3" /> BLOCKED
          </span>
        );
      case 'VERIFYING':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> VERIFYING
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-slate-400 border border-slate-700">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 space-y-4 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <ListTodo className="w-4 h-4 text-amber-400" />
          <h2 className="text-base font-serif font-bold text-slate-100">Live Mission Task Graph (TODO)</h2>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-slate-400">
            Postęp zwalidowany: <strong className="text-emerald-400">{overallProgress}%</strong>
          </span>
          <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <div
              className="h-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Task List Items */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.task_id}
            className={`p-4 rounded-xl border transition-all space-y-2.5 ${
              task.status === 'BLOCKED'
                ? 'bg-rose-950/20 border-rose-500/40'
                : task.status === 'RUNNING'
                ? 'bg-amber-500/5 border-amber-500/40 ring-1 ring-amber-500/20'
                : 'bg-slate-950/60 border-slate-800'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono font-bold text-amber-400">{task.task_id}</span>
                  <h3 className="text-sm font-semibold text-slate-100">{task.title}</h3>
                  {getStatusBadge(task.status)}
                </div>
                <p className="text-xs text-slate-400">{task.description}</p>
              </div>

              <div className="text-right shrink-0 font-mono text-xs">
                <span className="text-slate-400 block">Agent: <strong className="text-slate-200">{task.owner_agent_id}</strong></span>
                <span className="text-emerald-400">${task.actual_cost.toFixed(3)} / est. ${task.estimated_cost.toFixed(3)}</span>
              </div>
            </div>

            {/* Dependency & Blocker Tags */}
            <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-slate-800/80 flex-wrap gap-2">
              <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                {task.dependencies.length > 0 && (
                  <span className="flex items-center gap-1">
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                    Zależy od: {task.dependencies.join(', ')}
                  </span>
                )}
                {task.blocker && (
                  <span className="text-rose-400 font-bold bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
                    BLOKER: {task.blocker}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 text-[11px]">
                <span className="text-slate-400 flex items-center gap-1">
                  <FileCheck className="w-3 h-3 text-purple-400" />
                  Dowody APR: {task.evidence_refs.length}
                </span>
                <span className="text-slate-400">Postęp: <strong className="text-amber-300">{task.progress_percent}%</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
