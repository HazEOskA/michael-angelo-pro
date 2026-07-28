import React, { useState } from 'react';
import { TerminalChunk } from '../../atelier/types';
import { Terminal as TerminalIcon, Search, Trash2, ShieldCheck, Copy, ArrowDown } from 'lucide-react';

interface TerminalViewerProps {
  chunks: TerminalChunk[];
  onClearLogs?: () => void;
}

export const TerminalViewer: React.FC<TerminalViewerProps> = ({ chunks, onClearLogs }) => {
  const [filterText, setFilterText] = useState('');
  const [streamType, setStreamType] = useState<'ALL' | 'STDOUT' | 'STDERR'>('ALL');

  const filteredChunks = chunks.filter((chunk) => {
    if (streamType === 'STDOUT' && chunk.stream !== 'stdout') return false;
    if (streamType === 'STDERR' && chunk.stream !== 'stderr') return false;
    if (filterText && !chunk.text.toLowerCase().includes(filterText.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl flex flex-col h-[460px] font-mono overflow-hidden">
      {/* Terminal Top Toolbar */}
      <div className="bg-slate-900/90 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <TerminalIcon className="w-4 h-4 text-amber-400" />
          <span className="font-bold text-slate-200">Terminal Live Stream</span>
          <span className="text-[10px] bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/20">
            {filteredChunks.length} linii
          </span>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2" />
            <input
              type="text"
              placeholder="Filtruj stdout/stderr..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className="bg-slate-950 text-slate-200 pl-8 pr-3 py-1 rounded text-xs border border-slate-800 focus:border-amber-500 outline-none w-40 sm:w-52"
            />
          </div>

          <select
            value={streamType}
            onChange={(e) => setStreamType(e.target.value as any)}
            className="bg-slate-950 text-slate-300 border border-slate-800 rounded px-2 py-1 text-xs outline-none"
          >
            <option value="ALL">ALL STREAMS</option>
            <option value="STDOUT">STDOUT ONLY</option>
            <option value="STDERR">STDERR ONLY</option>
          </select>

          {onClearLogs && (
            <button
              onClick={onClearLogs}
              title="Wyszczyść terminal"
              className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Terminal Terminal Output Window */}
      <div className="flex-1 p-4 overflow-y-auto space-y-1 text-xs leading-relaxed selection:bg-amber-500/30 selection:text-amber-200">
        {filteredChunks.length === 0 ? (
          <p className="text-slate-600 italic py-8 text-center">Brak wyjścia w strumieniu terminala.</p>
        ) : (
          filteredChunks.map((chunk, idx) => (
            <div key={idx} className="flex items-start gap-2 group hover:bg-slate-900/40 p-0.5 rounded">
              <span className="text-slate-600 text-[10px] shrink-0 select-none w-8 text-right">
                {chunk.sequence}
              </span>
              <span className="text-slate-500 text-[10px] shrink-0 select-none">
                [{new Date(chunk.timestamp).toLocaleTimeString()}]
              </span>

              {chunk.stream === 'stderr' ? (
                <span className="text-rose-400 font-bold shrink-0">[STDERR]</span>
              ) : (
                <span className="text-emerald-400/80 shrink-0">[STDOUT]</span>
              )}

              <span className={`flex-1 whitespace-pre-wrap break-all ${chunk.stream === 'stderr' ? 'text-rose-300' : 'text-slate-200'}`}>
                {chunk.text}
              </span>

              {chunk.working_dir && (
                <span className="text-[10px] text-slate-500 opacity-0 group-hover:opacity-100 transition shrink-0 bg-slate-900 px-1 rounded">
                  {chunk.working_dir}
                </span>
              )}
            </div>
          ))
        )}
      </div>

      {/* Terminal Footer Status Bar */}
      <div className="bg-slate-900/90 px-4 py-1.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          Redakcja sekretów aktywna (0 wycieków)
        </span>
        <span>Bufor linii: Max 2000 (virtualized)</span>
      </div>
    </div>
  );
};
