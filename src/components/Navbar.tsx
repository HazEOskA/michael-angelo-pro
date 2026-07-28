import React from 'react';
import { Compass, Users, Layers, Cpu, Database, Activity, FileCode2, Flame, Sparkles, LogOut, Trophy, Globe, BookOpen, MessageSquare } from 'lucide-react';
import { MichaelMood } from '../types';
import { SessionUser } from '../api/client';
import { useLanguage, LanguageCode } from '../context/LanguageContext';

interface NavbarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  michaelMood: MichaelMood;
  onTriggerHarakiri: () => void;
  authUser?: SessionUser | null;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  michaelMood,
  onTriggerHarakiri,
  authUser,
  onLogout,
}) => {
  const { language, setLanguage, t } = useLanguage();

  const languages: { code: LanguageCode; name: string; flag: string }[] = [
    { code: 'pl', name: 'Polski', flag: '🇵🇱' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  ];

  const tabs = [
    { id: 'CHAT', label: 'Czat Agenta Michael', icon: MessageSquare, highlight: true },
    { id: 'DASHBOARD', label: t('nav.dashboard'), icon: Compass },
    { id: 'ATELIER_LIVE', label: 'Atelier Studio v0.4', icon: Sparkles },
    { id: 'LEADERBOARD', label: t('nav.leaderboard'), icon: Trophy },
    { id: 'OBSIDIAN', label: 'Obsidian Vault (memories.md)', icon: BookOpen },
    { id: 'CODE_DA_VINCI', label: 'Code Da Vinci', icon: FileCode2 },
    { id: 'WORKFORCE', label: 'Orkiestrator & Hermes', icon: Users },
    { id: 'LIFECYCLE', label: 'Cykl Misji', icon: Layers },
    { id: 'CORTEX', label: 'Cortex Fabric', icon: Cpu },
    { id: 'LEDGER', label: 'Rejestr WAL & Proof', icon: Database },
    { id: 'DAEMON', label: 'Daemon 24/7', icon: Activity },
  ];

  return (
    <header className="bg-slate-950/90 border-b border-amber-500/30 sticky top-0 z-40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectTab('DASHBOARD')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-serif font-bold text-lg shadow-lg shadow-amber-950 border border-amber-300">
              M
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-serif font-bold text-slate-100 tracking-wide">MICHAEL ANGELO</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  v0.3
                </span>
              </div>
              <p className="text-[10px] font-mono text-slate-400">Durable Mission Runtime & Cortex Fabric</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1">
            {tabs.map((tb) => {
              const Icon = tb.icon;
              const isActive = activeTab === tb.id;
              return (
                <button
                  key={tb.id}
                  onClick={() => onSelectTab(tb.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold shadow-md shadow-amber-950'
                      : tb.highlight
                      ? 'text-amber-200 bg-amber-950/40 border border-amber-500/30 hover:bg-amber-900/40'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>{tb.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls & State Badge */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Selector (PL, EN, DE, TR, FR, NL) */}
            <div className="flex items-center gap-1 px-2 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono">
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-transparent text-slate-200 text-xs focus:outline-none cursor-pointer font-bold"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code} className="bg-slate-900 text-slate-100">
                    {l.flag} {l.code.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            {authUser && (
              <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 text-xs font-mono">
                <img
                  src={authUser.avatarUrl}
                  alt={authUser.name}
                  className="w-5 h-5 rounded-full border border-amber-500/40 object-cover"
                />
                <span className="font-bold">{authUser.name}</span>
                <span className="text-[10px] text-amber-400">({authUser.provider})</span>
              </div>
            )}

            <span className="hidden sm:flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{michaelMood} MODE</span>
            </span>

            <button
              onClick={onTriggerHarakiri}
              className="px-3 py-1.5 rounded-lg bg-rose-950/80 text-rose-300 border border-rose-600/50 hover:bg-rose-900 font-mono text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-rose-950"
              title="Awaryjne Przerwanie i Unicestwienie (HARAKIRI)"
            >
              <Flame className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
              <span className="hidden sm:inline">HARAKIRI</span>
            </button>

            {onLogout && (
              <button
                onClick={onLogout}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 text-xs font-mono flex items-center gap-1 cursor-pointer transition"
                title="Wyloguj operatora"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-400" />
                <span className="hidden md:inline">Wyloguj</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Tab Strip */}
      <div className="md:hidden flex overflow-x-auto px-4 py-2 bg-slate-950 border-t border-slate-800 gap-2">
        {tabs.map((tb) => (
          <button
            key={tb.id}
            onClick={() => onSelectTab(tb.id)}
            className={`px-3 py-1 rounded-lg text-[11px] font-mono whitespace-nowrap ${
              activeTab === tb.id ? 'bg-amber-500/30 text-amber-200 font-bold' : 'text-slate-400'
            }`}
          >
            {tb.label}
          </button>
        ))}
      </div>
    </header>
  );
};
