import React, { useState } from 'react';
import {
  ShieldCheck,
  Github,
  Globe,
  Key,
  Sparkles,
  Lock,
  ArrowRight,
  Cpu,
  CheckCircle2,
  Terminal,
  Zap,
  Sliders,
  ShieldAlert,
} from 'lucide-react';

export interface AuthUser {
  name: string;
  email: string;
  provider: 'Google' | 'GitHub' | 'Discord' | 'Guest';
  avatarUrl: string;
  trustScore: number;
}

interface LoginProps {
  onLoginSuccess: (user: AuthUser) => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);
  const [customName, setCustomName] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'BEGINNER' | 'CASUAL' | 'HARDCORE'>('BEGINNER');

  const handleOAuthLogin = (provider: 'Google' | 'GitHub' | 'Discord') => {
    setLoadingProvider(provider);

    // Simulate OAuth authentication handshake
    setTimeout(() => {
      let user: AuthUser;
      if (provider === 'Google') {
        user = {
          name: customName.trim() || 'osabarca',
          email: 'osabarca@gmail.com',
          provider: 'Google',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
          trustScore: 99,
        };
      } else if (provider === 'GitHub') {
        user = {
          name: customName.trim() || 'osabarca-dev',
          email: 'osabarca-dev@github.com',
          provider: 'GitHub',
          avatarUrl: 'https://avatars.githubusercontent.com/u/100001?v=4',
          trustScore: 98,
        };
      } else {
        user = {
          name: customName.trim() || 'Osabarca#1337',
          email: 'osabarca@discord.gg',
          provider: 'Discord',
          avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
          trustScore: 95,
        };
      }

      setLoadingProvider(null);
      onLoginSuccess(user);
    }, 900);
  };

  const handleGuestLogin = () => {
    setLoadingProvider('Guest');
    setTimeout(() => {
      onLoginSuccess({
        name: customName.trim() || 'Operator Gość',
        email: 'guest@atelier-live.local',
        provider: 'Guest',
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
        trustScore: 80,
      });
      setLoadingProvider(null);
    }, 500);
  };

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
            <span>ATELIER LIVE OPERATOR GATE</span>
          </div>

          <h1 className="text-2xl font-serif font-bold text-slate-100 tracking-tight pt-1">
            Michael Angelo Kernel
          </h1>
          <p className="text-slate-400 text-xs">
            Wymagana weryfikacja tożsamości operatora przed uzyskaniem dostępu do pulpitu nawigacyjnego i wykonania misji.
          </p>
        </div>

        {/* Custom Nickname / Identity handle (Optional) */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-slate-300 block">
            Pseudonim / Identyfikator Operatora (Opcjonalnie):
          </label>
          <input
            type="text"
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            placeholder="np. osabarca-dev"
            className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none text-slate-200 text-xs transition"
          />
        </div>

        {/* OAuth Buttons Section */}
        <div className="space-y-3">
          <span className="text-[11px] font-bold text-slate-400 block border-b border-slate-800 pb-1">
            Zaloguj się przez Dostawcę Tożsamości OAuth:
          </span>

          {/* Google */}
          <button
            onClick={() => handleOAuthLogin('Google')}
            disabled={loadingProvider !== null}
            className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-800 text-slate-100 rounded-xl border border-slate-800 hover:border-sky-500/50 cursor-pointer flex items-center justify-between transition group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <Globe className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="text-xs font-bold block text-slate-200">Kontynuuj przez Google</span>
                <span className="text-[10px] text-slate-400">google.com / OpenID Connect</span>
              </div>
            </div>
            {loadingProvider === 'Google' ? (
              <span className="text-[10px] text-amber-400 animate-pulse font-bold">Łączenie...</span>
            ) : (
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 transition" />
            )}
          </button>

          {/* GitHub */}
          <button
            onClick={() => handleOAuthLogin('GitHub')}
            disabled={loadingProvider !== null}
            className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-800 text-slate-100 rounded-xl border border-slate-800 hover:border-amber-500/50 cursor-pointer flex items-center justify-between transition group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Github className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="text-xs font-bold block text-slate-200">Kontynuuj przez GitHub</span>
                <span className="text-[10px] text-slate-400">github.com / OAuth 2.0</span>
              </div>
            </div>
            {loadingProvider === 'GitHub' ? (
              <span className="text-[10px] text-amber-400 animate-pulse font-bold">Łączenie...</span>
            ) : (
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition" />
            )}
          </button>

          {/* Discord */}
          <button
            onClick={() => handleOAuthLogin('Discord')}
            disabled={loadingProvider !== null}
            className="w-full py-2.5 px-4 bg-slate-950 hover:bg-slate-800 text-slate-100 rounded-xl border border-slate-800 hover:border-purple-500/50 cursor-pointer flex items-center justify-between transition group"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Key className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="text-xs font-bold block text-slate-200">Kontynuuj przez Discord</span>
                <span className="text-[10px] text-slate-400">discord.com / User Identity</span>
              </div>
            </div>
            {loadingProvider === 'Discord' ? (
              <span className="text-[10px] text-amber-400 animate-pulse font-bold">Łączenie...</span>
            ) : (
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 transition" />
            )}
          </button>
        </div>

        {/* Guest Mode Fallback */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
          <span className="text-[10px] text-slate-400">Brak konta?</span>
          <button
            onClick={handleGuestLogin}
            className="text-[11px] text-amber-400 hover:text-amber-300 font-bold underline cursor-pointer transition"
          >
            Wejdź jako Gość (Tryb Lokalny) &rarr;
          </button>
        </div>

        {/* Security / System Badges */}
        <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-[10px] text-slate-400 space-y-1">
          <div className="flex items-center justify-between text-slate-300 font-bold">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" /> Szyfrowanie Ed25519 Active
            </span>
            <span>Brama ZK-Pinocchio</span>
          </div>
          <p className="text-[9px] text-slate-500 leading-tight">
            Autoryzacja generuje sesyjny dowód tożsamości chroniący zapisy w kserograficznym ledgerze WAL.
          </p>
        </div>
      </div>
    </div>
  );
};
