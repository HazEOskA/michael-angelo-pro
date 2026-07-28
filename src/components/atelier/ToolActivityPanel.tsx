import React from 'react';
import { AtelierEvent } from '../../atelier/types';
import { Terminal, ShieldCheck, CheckCircle2, XCircle, Clock, AlertTriangle } from 'lucide-react';

interface ToolActivityPanelProps {
  events: AtelierEvent[];
  onApproveTool?: (eventId: string) => void;
  onDenyTool?: (eventId: string) => void;
}

export const ToolActivityPanel: React.FC<ToolActivityPanelProps> = ({
  events,
  onApproveTool,
  onDenyTool,
}) => {
  const toolEvents = events.filter((e) => e.event_type.startsWith('tool.'));

  return (
    <div className="bg-slate-900/90 rounded-2xl border border-slate-800 shadow-2xl p-5 space-y-4 font-mono">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-amber-400" />
          <h2 className="text-base font-serif font-bold text-slate-100">Live Tool Activities & Gate Approvals</h2>
        </div>
        <span className="text-xs text-slate-400">Wywołania: {toolEvents.length}</span>
      </div>

      <div className="space-y-2 text-xs">
        {toolEvents.length === 0 ? (
          <p className="text-slate-500 italic py-6 text-center">Brak wywołań narzędzi w strumieniu.</p>
        ) : (
          toolEvents.map((evt) => (
            <div
              key={evt.event_id}
              className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between gap-3"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-amber-400">[{evt.event_type}]</span>
                  <span className="text-slate-200">{evt.agent_id}</span>
                </div>
                <p className="text-slate-400 text-[11px]">{JSON.stringify(evt.payload)}</p>
              </div>

              {evt.event_type === 'tool.requested' && onApproveTool && onDenyTool && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onApproveTool(evt.event_id)}
                    className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded text-[11px] cursor-pointer"
                  >
                    Zatwierdź
                  </button>
                  <button
                    onClick={() => onDenyTool(evt.event_id)}
                    className="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded text-[11px] cursor-pointer"
                  >
                    Odrzuć
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
