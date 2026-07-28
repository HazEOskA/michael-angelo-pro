import React from 'react';
import { AtelierEvent } from '../../atelier/types';
import { ShieldCheck, GitCommit, FileCheck, Lock, Link } from 'lucide-react';

interface EvidenceTimelineProps {
  events: AtelierEvent[];
}

export const EvidenceTimeline: React.FC<EvidenceTimelineProps> = ({ events }) => {
  return (
    <div className="bg-slate-900/90 rounded-2xl border border-slate-800 shadow-2xl p-5 space-y-4 font-mono">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-purple-400" />
          <h2 className="text-base font-serif font-bold text-slate-100">Evidence Audit Stream (SHA-256 Hash Chain)</h2>
        </div>
        <span className="text-xs text-purple-300">WAL Ledger Linked</span>
      </div>

      <div className="space-y-2 text-xs">
        {events.map((evt) => (
          <div
            key={evt.event_id}
            className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-400">
                #{evt.sequence} &bull; {evt.event_type}
              </span>
              <span className="text-[10px] text-slate-500">
                Ledger Seq: <strong className="text-purple-300">#{evt.source_ledger_sequence}</strong>
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <Link className="w-3 h-3 text-slate-500 shrink-0" />
              <span className="truncate">Prev: {evt.previous_event_hash.slice(0, 16)}...</span>
              <span className="text-slate-600">&rarr;</span>
              <span className="text-purple-300 font-bold truncate">Hash: {evt.event_hash.slice(0, 16)}...</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
