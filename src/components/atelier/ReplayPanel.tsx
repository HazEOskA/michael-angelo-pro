import React, { useState, useEffect } from 'react';
import { AtelierEvent, ReplayManifest } from '../../atelier/types';
import { globalReplayEngine } from '../../atelier/replay';
import { Play, Pause, FastForward, RotateCcw, ShieldCheck, FileCheck, Layers } from 'lucide-react';

interface ReplayPanelProps {
  manifest: ReplayManifest;
  events: AtelierEvent[];
}

export const ReplayPanel: React.FC<ReplayPanelProps> = ({ manifest, events }) => {
  const [currentSeq, setCurrentSeq] = useState<number>(manifest.first_sequence);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);

  useEffect(() => {
    globalReplayEngine.startReplay(manifest.mission_id, (seq) => {
      setCurrentSeq(seq);
    });

    // Leaving the tab must stop the ticker, otherwise it keeps running against
    // an unmounted component.
    return () => globalReplayEngine.pause();
  }, [manifest.mission_id]);

  const togglePlay = () => {
    if (isPlaying) {
      globalReplayEngine.pause();
      setIsPlaying(false);
    } else {
      globalReplayEngine.play(manifest.mission_id, () => setIsPlaying(false));
      setIsPlaying(true);
    }
  };

  const handleSeek = (newSeq: number) => {
    // seek() pauses the engine, so the button has to follow.
    globalReplayEngine.seek(newSeq, manifest.mission_id);
    setIsPlaying(false);
    setCurrentSeq(newSeq);
  };

  const handleSpeedChange = (newSpeed: number) => {
    setSpeed(newSpeed);
    globalReplayEngine.setSpeed(newSpeed, manifest.mission_id);
  };

  const activeEvent = events.find((e) => e.sequence === currentSeq) || events[0];

  return (
    <div className="bg-slate-900/90 rounded-2xl border border-slate-800 shadow-2xl p-6 space-y-5 font-mono">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <RotateCcw className="w-5 h-5 text-amber-400" />
          <h2 className="text-base font-serif font-bold text-slate-100">Deterministic Replay Engine (v0.4)</h2>
        </div>

        {manifest.integrity_valid ? (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" /> HASH CHAIN INTEGRITY VERIFIED
          </span>
        ) : (
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
            INTEGRITY GAP DETECTED
          </span>
        )}
      </div>

      {/* Scrubber Controls */}
      <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
        <div className="flex items-center justify-between text-xs text-slate-300">
          <span>Krok sekwencji: <strong className="text-amber-400">#{currentSeq}</strong> / {manifest.event_count}</span>
          <span>Checkpoint Ledger: <strong className="text-purple-300">{manifest.ledger_checkpoint.slice(0, 16)}...</strong></span>
        </div>

        <input
          type="range"
          min={manifest.first_sequence}
          max={manifest.last_sequence}
          value={currentSeq}
          onChange={(e) => handleSeek(Number(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer"
        />

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs cursor-pointer flex items-center gap-1.5"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{isPlaying ? 'PAUSE REPLAY' : 'START REPLAY'}</span>
            </button>

            <button
              onClick={() => handleSeek(manifest.first_sequence)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs cursor-pointer"
            >
              RESET
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span>Prędkość:</span>
            {[1, 2, 5, 10].map((s) => (
              <button
                key={s}
                onClick={() => handleSpeedChange(s)}
                className={`px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer ${
                  speed === s ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Event Frame Inspection */}
      {activeEvent && (
        <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2 text-xs">
          <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-slate-800">
            <span>Typ zdarzenia: <strong className="text-amber-300">{activeEvent.event_type}</strong></span>
            <span>Agent: <strong className="text-slate-200">{activeEvent.agent_id}</strong></span>
          </div>

          <div className="space-y-1">
            <span className="text-slate-500 text-[11px] block">PAYLOAD (SANITY REDACTED):</span>
            <pre className="p-3 bg-slate-900 rounded-lg text-slate-200 text-[11px] overflow-x-auto border border-slate-800">
              {JSON.stringify(activeEvent.payload, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
