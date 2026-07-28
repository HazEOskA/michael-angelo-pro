import React, { useEffect, useState } from 'react';
import { ArrowRight, Github, Key, ShieldCheck, Sparkles, Globe } from 'lucide-react';
import { api, ApiError, AuthProviders, SessionUser } from '../api/client';
import { useLanguage } from '../context/LanguageContext';

interface LoginProps {
  onLoginSuccess: (user: SessionUser) => void;
}

/**
 * Operator gate. Every path here ends in a real server-issued session cookie —
 * there is no client-side "pretend we logged in" branch. Providers the server
 * cannot actually perform are rendered as unavailable rather than simulated.
 */
export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const { t } = useLanguage();
  const [pending, setPending] = useState<string | null>(null);
  const [customName, setCustomName] = useState('');
  const [providers, setProviders] = useState<AuthProviders | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .authProviders()
      .then(setProviders)
      .catch(() =>
        setProviders({
          github: false,
          guest: true,
          google: false,
          discord: false,
          stableSessionKey: true,
        })
      );
  }, []);

  const handleGitHubLogin = () => {
    setPending('GitHub');
    // Full-page redirect into the OAuth authorization-code flow.
    window.location.href = '/api/auth/github/start';
  };

  const handleGuestLogin = async () => {
    setPending('Guest');
    setError(null);
    try {
      const { user } = await api.loginAsGuest(customName.trim());
      onLoginSuccess(user);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : t('login.serverUnreachable')
      );
    } finally {
      setPending(null);
    }
  };

  const githubReady = providers?.github ?? false;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-mono flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 space-y-6 relative z-10 backdrop-blur-md">
        {/* Header Branding */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{t('login.badge')}</span>
          </div>

          <h1 className="text-2xl font-serif font-bold text-slate-100 tracking-tight pt-1">
            {t('login.title')}
          </h1>
          <p className="text-slate-400 text-xs">
            {t('login.subtitle')}
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-[11px]">
            {error}
          </div>
        )}

        {/* A per-process signing key means the operator would be logged out
            again as soon as another instance handles a request. */}
        {providers && !providers.stableSessionKey && (
          <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-500/40 text-amber-200 text-[11px]">
            {t('login.unstableKey')}
          </div>
        )}

        {/* Optional operator handle, used for the guest session name */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-slate-300 block" htmlFor="operator-handle">
            {t('login.handleLabel')}
          </label>
          <input
            id="operator-handle"
            type="text"
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder={t('login.handlePlaceholder')}
            className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none text-slate-200 text-xs transition"
          />
        </div>

        <div className="space-y-3">
          <span className="text-[11px] font-bold text-slate-400 block border-b border-slate-800 pb-1">
            {t('login.providersLabel')}
          </span>

          {/* GitHub — the only provider with a real server-side implementation */}
          <button
            onClick={handleGitHubLogin}
            disabled={!githubReady || pending !== null}
            title={
              githubReady
                ? t('login.githubTitleReady')
                : t('login.githubTitleUnavailable')
            }
            className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-800 disabled:opacity-40 disabled:hover:bg-slate-950 disabled:cursor-not-allowed text-slate-100 rounded-xl border border-slate-800 hover:border-amber-500/50 cursor-pointer flex items-center justify-between transition group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Github className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="text-xs font-bold block text-slate-200">{t('login.github')}</span>
                <span className="text-[10px] text-slate-400">
                  {githubReady ? t('login.githubReady') : t('login.githubUnavailable')}
                </span>
              </div>
            </div>
            {pending === 'GitHub' ? (
              <span className="text-[10px] text-amber-400 animate-pulse font-bold">{t('login.redirecting')}</span>
            ) : (
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition" />
            )}
          </button>

          {/* Providers without a backing implementation are shown as unavailable
              rather than faked with a timer, as the previous version did. */}
          {(['Google', 'Discord'] as const).map((name) => (
            <div
              key={name}
              className="w-full py-2.5 px-4 bg-slate-950/60 text-slate-500 rounded-xl border border-slate-800/60 flex items-center justify-between opacity-60"
              title={t('login.providerDisabledTitle')}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-800/40 border border-slate-700/40 flex items-center justify-center">
                  {name === 'Google' ? <Globe className="w-4 h-4" /> : <Key className="w-4 h-4" />}
                </div>
                <div className="text-left">
                  <span className="text-xs font-bold block">{t('login.continueWith')} {name}</span>
                  <span className="text-[10px]">{t('login.notImplemented')}</span>
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase">{t('login.comingSoon')}</span>
            </div>
          ))}
        </div>

        {/* Guest session — a real, unprivileged server session */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-3">
          <span className="text-[10px] text-slate-400">{t('login.noAccount')}</span>
          <button
            onClick={() => void handleGuestLogin()}
            disabled={pending !== null}
            className="text-[11px] text-amber-400 hover:text-amber-300 disabled:opacity-50 font-bold underline cursor-pointer transition"
          >
            {pending === 'Guest' ? t('login.guestPending') : t('login.guest')}
          </button>
        </div>

        {/* Security / System Badges */}
        <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-[10px] text-slate-400 space-y-1">
          <div className="flex items-center justify-between text-slate-300 font-bold">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" /> {t('login.sessionBadge')}
            </span>
            <span>{t('login.cookieBadge')}</span>
          </div>
          <p className="text-[9px] text-slate-500 leading-tight">
            {t('login.sessionNote')}
          </p>
        </div>
      </div>
    </div>
  );
};
