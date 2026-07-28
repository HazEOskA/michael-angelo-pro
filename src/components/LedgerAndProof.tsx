import React, { useCallback, useEffect, useState } from 'react';
import { api, ApiLedgerEvent, IntegrityReport } from '../api/client';
import { Database, Download, Lock, RefreshCw, ShieldAlert, ShieldCheck } from 'lucide-react';

/**
 * Reads the durable ledger over the API. Hashes shown here are real SHA-256
 * digests computed server-side, and "verify" re-walks the whole chain rather
 * than reporting a hardcoded status.
 */
export const LedgerAndProof: React.FC = () => {
  const [events, setEvents] = useState<ApiLedgerEvent[]>([]);
  const [headHash, setHeadHash] = useState<string>('');
  const [integrity, setIntegrity] = useState<IntegrityReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [listing, report] = await Promise.all([
        api.listLedgerEvents({ limit: 200 }),
        api.verifyLedger(),
      ]);
      setEvents(listing.events);
      setHeadHash(listing.headHash);
      setIntegrity(report);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nie udało się pobrać rejestru.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleDownloadProof = async () => {
    try {
      const bundle = await api.proofBundle();
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `proof_bundle_michael_angelo_${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nie udało się wygenerować pakietu dowodowego.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl border border-amber-500/20 p-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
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

          <div className="flex items-center gap-2">
            <button
              onClick={() => void load()}
              disabled={loading}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 font-mono text-xs font-bold flex items-center gap-2 transition"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Odśwież & Zweryfikuj</span>
            </button>
            <button
              onClick={() => void handleDownloadProof()}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-mono text-xs font-bold flex items-center gap-2 hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg"
            >
              <Download className="w-4 h-4" />
              <span>Pobierz Proof Bundle (JSON)</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 font-mono text-xs">
            {error}
          </div>
        )}

        {/* Integrity verdict computed by re-walking the chain server-side */}
        {integrity && (
          <div
            className={`mt-6 p-4 rounded-xl border font-mono text-xs flex items-start gap-3 ${
              integrity.valid
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/50 border-rose-500/50 text-rose-200'
            }`}
          >
            {integrity.valid ? (
              <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-400" />
            ) : (
              <ShieldAlert className="w-5 h-5 shrink-0 text-rose-400" />
            )}
            <div className="space-y-0.5">
              <p className="font-bold">
                {integrity.valid
                  ? `Łańcuch zweryfikowany: ${integrity.checkedEvents} zdarzeń, wszystkie skróty przeliczone ponownie.`
                  : `Naruszenie integralności w sekwencji #${integrity.brokenAtSequence}`}
              </p>
              {!integrity.valid && integrity.reason && <p className="opacity-80">{integrity.reason}</p>}
            </div>
          </div>
        )}

        {/* Current Head Hash Box */}
        <div className="mt-6 bg-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-1">
          <div className="text-[11px] font-mono text-amber-400 font-bold flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            Kluczowy Hasz Szczytu Łańcucha (WAL Head Hash):
          </div>
          <p className="text-xs font-mono text-slate-200 break-all bg-slate-900 p-2 rounded border border-slate-800">
            {headHash || '—'}
          </p>
        </div>

        {/* Ledger Hash Chain Timeline */}
        <div className="mt-6 space-y-3">
          <h3 className="text-xs font-mono text-amber-400 uppercase tracking-wider font-bold">
            Ścieżka Łańcucha Hashującego ({events.length} Wpisów)
          </h3>

          {!loading && events.length === 0 && (
            <p className="text-xs font-mono text-slate-400 bg-slate-950 p-4 rounded-xl border border-slate-800">
              Rejestr jest pusty. Każda operacja misji (utworzenie, przejście stanu, HARAKIRI) dopisze tu
              zdarzenie z realnym skrótem SHA-256.
            </p>
          )}

          <div className="space-y-3">
            {events.map((evt) => (
              <div
                key={evt.eventId}
                className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 hover:border-amber-500/40 transition-all"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      SEKWENCJA #{evt.sequence}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-200">{evt.eventType}</span>
                    <span className="text-[10px] font-mono text-slate-500">{evt.missionId}</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">
                    {new Date(evt.timestamp).toLocaleString()}
                  </span>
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
                  <span className="text-slate-500 block text-[10px]">
                    Ładunek Zdarzenia (Payload) — autor: {evt.actor}
                  </span>
                  <code className="break-all">{JSON.stringify(evt.payload)}</code>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
