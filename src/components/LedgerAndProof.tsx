import React, { useCallback, useEffect, useState } from 'react';
import { api, ApiLedgerEvent, IntegrityReport, StorageInfo } from '../api/client';
import { useLanguage } from '../context/LanguageContext';
import { Database, Download, Lock, RefreshCw, ShieldAlert, ShieldCheck } from 'lucide-react';

/**
 * Reads the durable ledger over the API. Hashes shown here are real SHA-256
 * digests computed server-side, and "verify" re-walks the whole chain rather
 * than reporting a hardcoded status.
 */
export const LedgerAndProof: React.FC = () => {
  const { t } = useLanguage();
  const [events, setEvents] = useState<ApiLedgerEvent[]>([]);
  const [headHash, setHeadHash] = useState<string>('');
  const [integrity, setIntegrity] = useState<IntegrityReport | null>(null);
  const [storage, setStorage] = useState<StorageInfo | null>(null);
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
      setStorage(listing.storage);
      setIntegrity(report);
    } catch (err) {
      setError(err instanceof Error ? err.message : t('ledger.loadFailed'));
    } finally {
      setLoading(false);
    }
  }, [t]);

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
      setError(err instanceof Error ? err.message : t('ledger.bundleFailed'));
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 rounded-2xl border border-amber-500/20 p-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {t('ledger.badge')}
              </span>
              <span className="text-xs font-mono text-slate-400">{t('ledger.subtitle')}</span>
            </div>
            <h2 className="text-xl font-serif font-bold text-slate-100 mt-1 flex items-center gap-2">
              <Database className="w-5 h-5 text-amber-400" />
              {t('ledger.title')}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => void load()}
              disabled={loading}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 font-mono text-xs font-bold flex items-center gap-2 transition"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>{t('ledger.refresh')}</span>
            </button>
            <button
              onClick={() => void handleDownloadProof()}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-mono text-xs font-bold flex items-center gap-2 hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg"
            >
              <Download className="w-4 h-4" />
              <span>{t('ledger.download')}</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 font-mono text-xs">
            {error}
          </div>
        )}

        {/* An append-only chain that cannot outlive the process is worth saying
            out loud rather than presenting as durable evidence. */}
        {storage && !storage.durable && (
          <div className="mt-4 p-3 rounded-xl bg-amber-950/50 border border-amber-500/40 text-amber-200 font-mono text-xs flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 text-amber-400" />
            <div>
              <p className="font-bold">
                {t('ledger.ephemeral')} ({storage.kind})
              </p>
              {storage.reason && <p className="opacity-80 mt-0.5">{storage.reason}</p>}
            </div>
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
                  ? `${t('ledger.verified')} ${integrity.checkedEvents} ${t('ledger.verifiedSuffix')}`
                  : `${t('ledger.broken')} #${integrity.brokenAtSequence}`}
              </p>
              {!integrity.valid && integrity.reason && <p className="opacity-80">{integrity.reason}</p>}
            </div>
          </div>
        )}

        {/* Current Head Hash Box */}
        <div className="mt-6 bg-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-1">
          <div className="text-[11px] font-mono text-amber-400 font-bold flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            {t('ledger.headHash')}
          </div>
          <p className="text-xs font-mono text-slate-200 break-all bg-slate-900 p-2 rounded border border-slate-800">
            {headHash || '—'}
          </p>
        </div>

        {/* Ledger Hash Chain Timeline */}
        <div className="mt-6 space-y-3">
          <h3 className="text-xs font-mono text-amber-400 uppercase tracking-wider font-bold">
            {t('ledger.chainPath')} ({events.length} {t('ledger.entries')})
          </h3>

          {!loading && events.length === 0 && (
            <p className="text-xs font-mono text-slate-400 bg-slate-950 p-4 rounded-xl border border-slate-800">
              {t('ledger.empty')}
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
                      {t('ledger.sequence')} #{evt.sequence}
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
                    <span className="text-amber-400">{t('ledger.prevHash')}</span> {evt.prevHash.substring(0, 16)}...
                  </div>
                  <div className="bg-slate-900 p-2 rounded border border-slate-800 text-slate-400 truncate">
                    <span className="text-emerald-400">{t('ledger.currentHash')}</span> {evt.currentHash.substring(0, 16)}...
                  </div>
                </div>

                <div className="bg-slate-900/60 p-2 rounded border border-slate-800 text-[11px] font-mono text-slate-300">
                  <span className="text-slate-500 block text-[10px]">
                    {t('ledger.payload')} {evt.actor}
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
