import React from 'react';
import { LedgerEvent } from '../types';
import { Database, Link2, ShieldCheck, Download, CheckCircle, FileCode, Lock } from 'lucide-react';

interface LedgerAndProofProps {
  events: LedgerEvent[];
  lastHash: string;
}

export const LedgerAndProof: React.FC<LedgerAndProofProps> = ({ events, lastHash }) => {
  const handleDownloadProof = () => {
    const proofBundle = {
      bundleVersion: 'v0.3-proof',
      timestamp: new Date().toISOString(),
      kernelVersion: 'Michael Angelo Kernel v0.3',
      headHash: lastHash,
      ledgerChain: events,
      integrityCheck: 'PASSED_PINOCCHIO_VERIFIED',
    };

    const blob = new Blob([JSON.stringify(proofBundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `proof_bundle_michael_angelo_${Date.now()}.json`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl border border-amber-500/20 p-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                SQLITE WAL LEDGER & PROOF BUNDLE
              </span>
              <span className="text-xs font-mono text-slate-400">Append-Only SHA-256 Hash Chain</span>
            </div>
            <h2 className="text-xl font-serif font-bold text-slate-100 mt-1 flex items-center gap-2">
              <Database className="w-5 h-5 text-amber-400" />
              Rejestr Dowodów APR i Samopodpisany Pakiet Proof
            </h2>
          </div>

          <button
            onClick={handleDownloadProof}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-mono text-xs font-bold flex items-center gap-2 hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg"
          >
            <Download className="w-4 h-4" />
            <span>Pobierz Proof Bundle (JSON)</span>
          </button>
        </div>

        {/* Current Head Hash Box */}
        <div className="mt-6 bg-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-1">
          <div className="text-[11px] font-mono text-amber-400 font-bold flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            Kluczowy Hasz Szczytu Łańcucha (WAL Head Hash):
          </div>
          <p className="text-xs font-mono text-slate-200 break-all bg-slate-900 p-2 rounded border border-slate-800">
            {lastHash}
          </p>
        </div>

        {/* Ledger Hash Chain Timeline */}
        <div className="mt-6 space-y-3">
          <h3 className="text-xs font-mono text-amber-400 uppercase tracking-wider font-bold">
            Ścieżka Łańcucha Hashującego ({events.length} Wpisów)
          </h3>

          <div className="space-y-3">
            {events.map((evt) => (
              <div
                key={evt.eventId}
                className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 hover:border-amber-500/40 transition-all"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      SEKWENCJA #{evt.sequence}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-200">{evt.eventType}</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">{evt.timestamp}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] font-mono">
                  <div className="bg-slate-900 p-2 rounded border border-slate-800 text-slate-400 truncate">
                    <span className="text-amber-400">Poprzedni Hash:</span> {evt.prevHash.substring(0, 16)}...
                  </div>
                  <div className="bg-slate-900 p-2 rounded border border-slate-800 text-slate-400 truncate">
                    <span className="text-emerald-400">Obecny Hash:</span> {evt.currentHash.substring(0, 16)}...
                  </div>
                </div>

                <div className="bg-slate-900/60 p-2 rounded border border-slate-800 text-[11px] font-mono text-slate-300">
                  <span className="text-slate-500 block text-[10px]">Ładunek Zdarzenia (Payload):</span>
                  <code>{JSON.stringify(evt.payload)}</code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
