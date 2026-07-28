import React, { useState } from 'react';
import { BrowserSession } from '../../atelier/types';
import {
  Globe,
  RefreshCw,
  Download,
  AlertOctagon,
  History,
  Lock,
  ExternalLink,
  ShieldCheck,
  MousePointer,
} from 'lucide-react';

interface BrowserViewerProps {
  session: BrowserSession;
  onToggleTakeover?: () => void;
}

export const BrowserViewer: React.FC<BrowserViewerProps> = ({ session, onToggleTakeover }) => {
  const [activeTab, setActiveTab] = useState<'VIEW' | 'HISTORY' | 'DOWNLOADS' | 'ERRORS'>('VIEW');

  const latestFrame = session.frames[session.frames.length - 1];

  return (
    <div className="bg-slate-900/90 rounded-2xl border border-slate-800 shadow-2xl flex flex-col font-mono overflow-hidden">
      {/* Address Bar Navigation */}
      <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1">
          <div className="flex items-center gap-1.5 mr-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>

          <div className="flex-1 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-2 text-xs text-slate-300">
            <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="font-semibold text-slate-200 truncate">{session.current_url}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-500/10 text-sky-300 border border-sky-500/20">
            1 FPS ACTIVE / 5S IDLE
          </span>

          <button
            onClick={onToggleTakeover}
            className={`px-3 py-1 rounded text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              session.takeover_state
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
            }`}
          >
            <MousePointer className="w-3.5 h-3.5" />
            <span>{session.takeover_state ? 'TAKEOVER ACTIVE' : 'TAKE CONTROL'}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-slate-950/60 px-4 py-1.5 border-b border-slate-800/80 flex items-center gap-4 text-xs font-mono">
        <button
          onClick={() => setActiveTab('VIEW')}
          className={`pb-1 border-b-2 font-bold cursor-pointer transition ${
            activeTab === 'VIEW' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400'
          }`}
        >
          LIVE FRAME
        </button>
        <button
          onClick={() => setActiveTab('HISTORY')}
          className={`pb-1 border-b-2 font-bold cursor-pointer transition ${
            activeTab === 'HISTORY' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400'
          }`}
        >
          HISTORIA ({session.navigation_history.length})
        </button>
        <button
          onClick={() => setActiveTab('DOWNLOADS')}
          className={`pb-1 border-b-2 font-bold cursor-pointer transition ${
            activeTab === 'DOWNLOADS' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400'
          }`}
        >
          POBRANE ({session.downloads.length})
        </button>
      </div>

      {/* View Content */}
      <div className="p-4 bg-slate-950 flex-1 min-h-[280px]">
        {activeTab === 'VIEW' && (
          <div className="space-y-3">
            {/* Simulated Browser Frame Display */}
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
                <Globe className="w-8 h-8 animate-pulse" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-100">{session.title}</h3>
                <p className="text-xs text-slate-400">{session.current_url}</p>
              </div>

              {latestFrame && (
                <div className="inline-flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-[11px] text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>FRAME HASH: <strong className="text-purple-300">{latestFrame.frame_hash}</strong></span>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'HISTORY' && (
          <ul className="space-y-2 text-xs font-mono">
            {session.navigation_history.map((url, idx) => (
              <li key={idx} className="p-2 bg-slate-900 rounded-lg border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300">{url}</span>
                <span className="text-[10px] text-slate-500">Step #{idx + 1}</span>
              </li>
            ))}
          </ul>
        )}

        {activeTab === 'DOWNLOADS' && (
          <div className="space-y-2 text-xs font-mono">
            {session.downloads.map((dl, idx) => (
              <div key={idx} className="p-3 bg-slate-900 rounded-lg border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Download className="w-4 h-4 text-amber-400" />
                  <span className="text-slate-200 font-bold">{dl.filename}</span>
                </div>
                <span className="text-slate-400">{dl.sizeBytes} B &bull; {dl.sha256.slice(0, 16)}...</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
