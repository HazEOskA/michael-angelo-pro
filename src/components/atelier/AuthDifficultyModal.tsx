import React, { useState } from 'react';
import {
  ShieldCheck,
  Zap,
  Flame,
  Award,
  Globe,
  Lock,
  Unlock,
  CheckCircle2,
  Sparkles,
  Github,
  Key,
  UserCheck,
  Compass,
  Sliders,
  Crown,
  ChevronRight,
  LogOut,
  Layers,
  Wrench,
  HelpCircle,
} from 'lucide-react';

export type DifficultyMode = 'BEGINNER' | 'CASUAL' | 'HARDCORE';

export interface UserAuthProfile {
  isAuthenticated: boolean;
  provider: 'GitHub' | 'Google' | 'Discord' | 'WalletConnect' | 'Guest' | null;
  username: string;
  avatarUrl: string;
  trustScore: number;
  difficultyMode: DifficultyMode;
  unlockedToolsCount: number;
  unlockedSecretsCount: number;
  totalSecretsCount: number;
  isGodLevelUnlocked: boolean;
}

interface AuthDifficultyModalProps {
  userProfile: UserAuthProfile;
  onUpdateProfile: (updated: Partial<UserAuthProfile>) => void;
  onOpenGodMission: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export const AuthDifficultyModal: React.FC<AuthDifficultyModalProps> = ({
  userProfile,
  onUpdateProfile,
  onOpenGodMission,
  isOpen,
  onClose,
}) => {
  const [selectedMode, setSelectedMode] = useState<DifficultyMode>(userProfile.difficultyMode);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  if (!isOpen) return null;

  const handleSocialLogin = (providerName: 'GitHub' | 'Google' | 'Discord' | 'WalletConnect') => {
    setIsLoggingIn(true);
    setTimeout(() => {
      setIsLoggingIn(false);
      onUpdateProfile({
        isAuthenticated: true,
        provider: providerName,
        username:
          providerName === 'GitHub'
            ? 'osabarca-dev'
            : providerName === 'Google'
            ? 'osabarca@gmail.com'
            : providerName === 'Discord'
            ? 'Osabarca#1337'
            : '0x7F9...3A1e',
        avatarUrl:
          providerName === 'GitHub'
            ? 'https://avatars.githubusercontent.com/u/100001?v=4'
            : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        trustScore: 99,
      });
    }, 800);
  };

  const handleApplyDifficulty = (mode: DifficultyMode) => {
    setSelectedMode(mode);
    let toolsCount = 8;
    if (mode === 'BEGINNER') toolsCount = 20; // All tools unlocked systematically
    else if (mode === 'CASUAL') toolsCount = 14;
    else if (mode === 'HARDCORE') toolsCount = 6;

    onUpdateProfile({
      difficultyMode: mode,
      unlockedToolsCount: toolsCount,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 font-mono text-xs">
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-6 relative overflow-hidden animate-fadeIn">
        {/* Background Ambient Glow */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                PROFIL & TRYBY GRY v0.4
              </span>
              <span className="text-slate-400">Atelier Live Authentication & Difficulty Fabric</span>
            </div>
            <h2 className="text-lg font-serif font-bold text-slate-100 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-amber-400" />
              <span>Logowanie & Wybór Poziomu Trudności</span>
            </h2>
          </div>

          <button
            onClick={onClose}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg cursor-pointer transition border border-slate-700"
          >
            Zamknij &times;
          </button>
        </div>

        {/* Section 1: Authentication Status / Provider Selection */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
          <span className="text-slate-400 font-bold block flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-emerald-400" />
              <span>1. Statut Tożsamości Operatora:</span>
            </span>
            {userProfile.isAuthenticated ? (
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> ZALOGOWANY ({userProfile.provider})
              </span>
            ) : (
              <span className="text-[10px] text-amber-400">WYMAGANA AUTORYZACJA</span>
            )}
          </span>

          {!userProfile.isAuthenticated ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              <button
                onClick={() => handleSocialLogin('GitHub')}
                disabled={isLoggingIn}
                className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg border border-slate-800 hover:border-amber-500/50 cursor-pointer flex flex-col items-center gap-1 transition"
              >
                <Github className="w-5 h-5 text-amber-400" />
                <span className="text-[11px] font-bold">GitHub</span>
              </button>

              <button
                onClick={() => handleSocialLogin('Google')}
                disabled={isLoggingIn}
                className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg border border-slate-800 hover:border-amber-500/50 cursor-pointer flex flex-col items-center gap-1 transition"
              >
                <Globe className="w-5 h-5 text-sky-400" />
                <span className="text-[11px] font-bold">Google</span>
              </button>

              <button
                onClick={() => handleSocialLogin('Discord')}
                disabled={isLoggingIn}
                className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg border border-slate-800 hover:border-amber-500/50 cursor-pointer flex flex-col items-center gap-1 transition"
              >
                <Key className="w-5 h-5 text-purple-400" />
                <span className="text-[11px] font-bold">Discord</span>
              </button>

              <button
                onClick={() => handleSocialLogin('WalletConnect')}
                disabled={isLoggingIn}
                className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg border border-slate-800 hover:border-amber-500/50 cursor-pointer flex flex-col items-center gap-1 transition"
              >
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span className="text-[11px] font-bold">Web3 Wallet</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-800">
              <div className="flex items-center gap-3">
                <img
                  src={userProfile.avatarUrl}
                  alt={userProfile.username}
                  className="w-10 h-10 rounded-full border border-amber-500/50 object-cover"
                />
                <div>
                  <strong className="text-slate-100 text-xs block">{userProfile.username}</strong>
                  <span className="text-[10px] text-slate-400 block">
                    Provider: {userProfile.provider} &bull; Score: {userProfile.trustScore}/100
                  </span>
                </div>
              </div>

              <button
                onClick={() => onUpdateProfile({ isAuthenticated: false, provider: null })}
                className="px-2.5 py-1 bg-slate-800 hover:bg-rose-950 text-rose-300 rounded border border-slate-700 hover:border-rose-800 cursor-pointer flex items-center gap-1 text-[10px]"
              >
                <LogOut className="w-3 h-3" /> Wyloguj
              </button>
            </div>
          )}
        </div>

        {/* Section 2: 3 Difficulty Levels */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-slate-300 font-bold block flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-amber-400" />
              <span>2. Wybór Poziomu Trudności & Dostępu do Narzędzi:</span>
            </span>
            <span className="text-[11px] text-amber-400 font-bold">
              Aktywne Narzędzia: {userProfile.unlockedToolsCount} / 20
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Beginner */}
            <div
              onClick={() => handleApplyDifficulty('BEGINNER')}
              className={`p-4 rounded-xl border cursor-pointer transition space-y-2 relative ${
                selectedMode === 'BEGINNER'
                  ? 'bg-emerald-500/10 border-emerald-500 ring-1 ring-emerald-500/40'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                  BEGINNER (Początkujący)
                </span>
                {selectedMode === 'BEGINNER' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
              </div>

              <strong className="text-slate-100 block text-xs">Wszystkie Tools Od Razm Odblokowane</strong>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Nie musisz wszystkiego szukać ani transmutować. System automatycznie przydziela 20+ zestawów narzędzi i podpowiada receptury.
              </p>
              <span className="text-[10px] text-emerald-400 font-bold block">★ 20 Narzędzi &bull; Pełne Podpowiedzi</span>
            </div>

            {/* Casual */}
            <div
              onClick={() => handleApplyDifficulty('CASUAL')}
              className={`p-4 rounded-xl border cursor-pointer transition space-y-2 relative ${
                selectedMode === 'CASUAL'
                  ? 'bg-amber-500/10 border-amber-500 ring-1 ring-amber-500/40'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300">
                  CASUAL (Rzemieślnik)
                </span>
                {selectedMode === 'CASUAL' && <CheckCircle2 className="w-4 h-4 text-amber-400" />}
              </div>

              <strong className="text-slate-100 block text-xs">Równomierny Postęp & Sekrety</strong>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Narzędzia i formy agentów odblokowują się stopniowo z realizacją misji. Zbalansowane wskazówki alchemiczne.
              </p>
              <span className="text-[10px] text-amber-400 font-bold block">★ 14 Narzędzi &bull; Standardowy XP (1.0x)</span>
            </div>

            {/* Hardcore */}
            <div
              onClick={() => handleApplyDifficulty('HARDCORE')}
              className={`p-4 rounded-xl border cursor-pointer transition space-y-2 relative ${
                selectedMode === 'HARDCORE'
                  ? 'bg-rose-500/10 border-rose-500 ring-1 ring-rose-500/40'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300">
                  HARDCORE (Alchemik)
                </span>
                {selectedMode === 'HARDCORE' && <CheckCircle2 className="w-4 h-4 text-rose-400" />}
              </div>

              <strong className="text-slate-100 block text-xs">Prawdziwe Odkrywanie w Kuźni</strong>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                Zero podpowiedzi. Narzędzia i ukryte formy musisz samemu wypróbować i odkryć w Kuźni Rzemiosła. Maksymalny mnożnik XP!
              </p>
              <span className="text-[10px] text-rose-400 font-bold block">★ 6 Narzędzi &bull; Mnożnik XP 2.5x</span>
            </div>
          </div>
        </div>

        {/* Section 3: God Level Secret Mission Trigger */}
        <div className="p-4 bg-slate-950 rounded-xl border border-amber-500/50 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-amber-300 font-bold flex items-center gap-2 text-xs">
              <Crown className="w-4 h-4 text-amber-400" />
              <span>3. Ukryta Misja GOD LEVEL (Stan Odkrycia Sekretów)</span>
            </span>

            <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
              Sekrety: {userProfile.unlockedSecretsCount} / {userProfile.totalSecretsCount}
            </span>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            Odkrycie wszystkich sekretów w Kuźni Alchemicznej odblokowuje legendarny poziom **GOD LAYER CREATOR**, pozwalający na nielimitowane wykonywanie misji z bezkosztowym przepływem tokenów i absolutną kontrolą nad ledgerem WAL.
          </p>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800">
            <div className="flex items-center gap-2">
              {userProfile.isGodLevelUnlocked || userProfile.unlockedSecretsCount >= userProfile.totalSecretsCount ? (
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <Unlock className="w-4 h-4" /> GOD LAYER ODBLOKOWANY!
                </span>
              ) : (
                <span className="text-slate-500 flex items-center gap-1">
                  <Lock className="w-4 h-4" /> Wymagane odkrycie wszystkich sekretów
                </span>
              )}
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenGodMission();
              }}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-lg shadow-lg cursor-pointer flex items-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4 fill-current" />
              <span>URUCHOM UKRYTĄ MISJĘ GOD LAYER</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
