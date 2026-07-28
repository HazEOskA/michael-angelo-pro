import React, { useState } from 'react';
import {
  Trophy,
  Award,
  Crown,
  Swords,
  Zap,
  Sparkles,
  Flame,
  ShieldCheck,
  TrendingUp,
  Clock,
  Gift,
  Play,
  RotateCcw,
  CheckCircle2,
  Users,
  Star,
  Globe,
  Sliders,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export interface LeaderboardEntry {
  rank: number;
  operatorName: string;
  avatarUrl: string;
  countryFlag: string;
  agentSquadName: string;
  eloScore: number;
  monthlyWins: number;
  monthlyLosses: number;
  badgeTitle: string;
  prizeEligible: boolean;
}

const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    operatorName: 'osabarca-dev',
    avatarUrl: 'https://avatars.githubusercontent.com/u/100001?v=4',
    countryFlag: '🇵🇱',
    agentSquadName: 'Sansovino Multi-Agent Sovereign',
    eloScore: 2890,
    monthlyWins: 142,
    monthlyLosses: 8,
    badgeTitle: 'MISTRZ MIESIĄCA (1 Miesiąc Pro)',
    prizeEligible: true,
  },
  {
    rank: 2,
    operatorName: 'cyber_da_vinci',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    countryFlag: '🇩🇪',
    agentSquadName: 'Renaissance Neural Swarm',
    eloScore: 2710,
    monthlyWins: 118,
    monthlyLosses: 14,
    badgeTitle: 'Wicemistrz Ligi',
    prizeEligible: true,
  },
  {
    rank: 3,
    operatorName: 'hermes_scout_master',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    countryFlag: '🇬🇧',
    agentSquadName: 'Hermes ArXiv Harvester v4',
    eloScore: 2540,
    monthlyWins: 99,
    monthlyLosses: 21,
    badgeTitle: 'Top 3 Elo Legend',
    prizeEligible: true,
  },
  {
    rank: 4,
    operatorName: 'alchemist_x',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    countryFlag: '🇫🇷',
    agentSquadName: 'Transmutation Guild Alpha',
    eloScore: 2380,
    monthlyWins: 85,
    monthlyLosses: 27,
    badgeTitle: 'Grandmaster Alchemist',
    prizeEligible: false,
  },
  {
    rank: 5,
    operatorName: 'pinocchio_guard',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80',
    countryFlag: '🇳🇱',
    agentSquadName: 'ZK-Pinocchio Proof Defenders',
    eloScore: 2210,
    monthlyWins: 72,
    monthlyLosses: 31,
    badgeTitle: 'Zero-Knowledge Elite',
    prizeEligible: false,
  },
];

export const GlobalLeaderboard: React.FC = () => {
  const { t } = useLanguage();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(INITIAL_LEADERBOARD);
  const [isFighting, setIsFighting] = useState(false);
  const [battleLogs, setBattleLogs] = useState<string[]>([]);
  const [selectedOpponent, setSelectedOpponent] = useState<LeaderboardEntry | null>(INITIAL_LEADERBOARD[1]);

  const handleRunArenaDuel = () => {
    if (!selectedOpponent) return;
    setIsFighting(true);
    setBattleLogs([
      `[ARENA] Inicjalizacja pojedynku: osabarca-dev vs ${selectedOpponent.operatorName}...`,
      `[ARENA] Porównywanie szybkości transmutacji promptów & precyzji weryfikatora ZK-Pinokio...`,
    ]);

    setTimeout(() => {
      setBattleLogs((prev) => [
        ...prev,
        `[ARENA] Twój Agent Michael wygenerował dowód poprawnej logiki w 14ms!`,
        `[ARENA] Wroga jednostka ${selectedOpponent.agentSquadName} zgłosiła błąd typu w pętli...`,
      ]);
    }, 1200);

    setTimeout(() => {
      setBattleLogs((prev) => [
        ...prev,
        `🎉 WYGRANA! Pokonałeś ${selectedOpponent.operatorName}! Zdobywasz +35 ELO & Punkty do Ligi Miesięcznej!`,
      ]);
      setIsFighting(false);

      // Boost player score
      setLeaderboard((prev) =>
        prev.map((entry) =>
          entry.operatorName === 'osabarca-dev'
            ? { ...entry, eloScore: entry.eloScore + 35, monthlyWins: entry.monthlyWins + 1 }
            : entry
        )
      );
    }, 2500);
  };

  return (
    <div className="space-y-6 font-mono text-xs text-[#e2d5bc] bg-[#0d0c0a] p-5 rounded-2xl border-4 border-[#3a2e1d] shadow-[0_0_50px_rgba(0,0,0,0.9)] relative animate-fadeIn selection:bg-amber-800 selection:text-amber-100">
      {/* Background Ornament Texture overlay */}
      <div className="absolute inset-0 bg-[radial-[#2a1f10_1px,transparent_1px])] [background-size:16px_16px] opacity-20 pointer-events-none" />

      {/* Monthly League Prize Header Banner */}
      <div className="bg-[#14100c] p-6 rounded-2xl border-2 border-[#4a3922] shadow-2xl relative overflow-hidden z-10">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Trophy className="w-64 h-64 text-amber-400" />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-amber-500/30 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-bold text-[10px] flex items-center gap-1">
                  <Crown className="w-3.5 h-3.5 fill-current" /> GLOBAL LIGA MIESIĘCZNA
                </span>
                <span className="text-amber-300 font-bold">SEZON 07/2026</span>
              </div>
              <h2 className="text-xl font-serif font-bold text-slate-100">
                {t('leaderboard.title')}
              </h2>
            </div>

            <div className="bg-slate-950/80 p-3 rounded-xl border border-amber-500/40 text-center">
              <span className="text-[10px] text-slate-400 block">{t('leaderboard.countdown')}</span>
              <strong className="text-amber-400 text-sm font-serif">6 dni 14h 22m</strong>
            </div>
          </div>

          {/* Grand Prize Highlight */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-slate-900/90 p-3.5 rounded-xl border border-amber-500/40 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-500/50 flex items-center justify-center text-amber-400">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-amber-300 text-xs block">1 MIESIĄC ATELIER PRO FREE</strong>
                <span className="text-[10px] text-slate-400">Darmowa subskrypcja dla Zwycięzcy Edycji</span>
              </div>
            </div>

            <div className="bg-slate-900/90 p-3.5 rounded-xl border border-amber-500/40 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-500/50 flex items-center justify-center text-purple-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-purple-300 text-xs block">ZŁOTY BADGE VITRUVIUSZ</strong>
                <span className="text-[10px] text-slate-400">Unikalny tytuł na Twoim profilu publicznym</span>
              </div>
            </div>

            <div className="bg-slate-900/90 p-3.5 rounded-xl border border-amber-500/40 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-emerald-300 text-xs block">1,000,000 FREE GPU TOKENS</strong>
                <span className="text-[10px] text-slate-400">Priorytetowa alokacja mocy NVIDIA NIM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Leaderboard Table + Agent Arena Duels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Leaderboard Table */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-slate-100 font-serif font-bold text-sm flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>Ranking Globalny Operatorów (Lipiec 2026)</span>
            </span>

            <span className="text-[10px] text-slate-400 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-emerald-400" /> 12,840 Zarejestrowanych Graczy
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[10px]">
                  <th className="py-2.5 px-3">RANG</th>
                  <th className="py-2.5 px-3">OPERATOR & FLAGA</th>
                  <th className="py-2.5 px-3">ZESPÓŁ AGENTÓW</th>
                  <th className="py-2.5 px-3 text-center">PUNKTY ELO</th>
                  <th className="py-2.5 px-3 text-center">W / L</th>
                  <th className="py-2.5 px-3 text-right">NAGRODA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs">
                {leaderboard.map((entry) => (
                  <tr
                    key={entry.rank}
                    className={`hover:bg-slate-800/50 transition ${
                      entry.operatorName === 'osabarca-dev' ? 'bg-amber-500/10 font-bold' : ''
                    }`}
                  >
                    <td className="py-3 px-3">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] ${
                          entry.rank === 1
                            ? 'bg-amber-500 text-slate-950'
                            : entry.rank === 2
                            ? 'bg-slate-300 text-slate-950'
                            : entry.rank === 3
                            ? 'bg-amber-700 text-slate-100'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {entry.rank}
                      </span>
                    </td>

                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <img
                          src={entry.avatarUrl}
                          alt={entry.operatorName}
                          className="w-7 h-7 rounded-full border border-amber-500/40 object-cover"
                        />
                        <div>
                          <strong className="text-slate-100 block text-xs flex items-center gap-1">
                            <span>{entry.operatorName}</span>
                            <span className="text-xs">{entry.countryFlag}</span>
                          </strong>
                          <span className="text-[10px] text-amber-400 block">{entry.badgeTitle}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-3 text-slate-300 text-[11px] font-mono">
                      {entry.agentSquadName}
                    </td>

                    <td className="py-3 px-3 text-center font-bold text-amber-400">
                      {entry.eloScore} ELO
                    </td>

                    <td className="py-3 px-3 text-center text-[10px]">
                      <span className="text-emerald-400 font-bold">{entry.monthlyWins}W</span> /{' '}
                      <span className="text-rose-400 font-bold">{entry.monthlyLosses}L</span>
                    </td>

                    <td className="py-3 px-3 text-right">
                      {entry.prizeEligible ? (
                        <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-bold">
                          DARMOWY MIESIĄC PRO
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-500">Certyfikat Uczestnika</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Col: Agent Arena Duel & ELO Battles */}
        <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-slate-100 font-serif font-bold text-sm flex items-center gap-2">
              <Swords className="w-4 h-4 text-rose-400" />
              <span>{t('arena.title')}</span>
            </span>
            <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[9px] font-bold border border-rose-500/30">
              LIVE ARENA
            </span>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            {t('arena.subtitle')} Wystaw swój zespół agentów do automatycznego testu sprawności transmutacji. Wygrana podnosi Twój ranking w Lidze Miesięcznej!
          </p>

          {/* Opponent Selection */}
          <div className="space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block">Wybierz Przeciwnika do Pojedynku:</span>
            <div className="space-y-2">
              {leaderboard
                .filter((op) => op.operatorName !== 'osabarca-dev')
                .map((opp) => (
                  <div
                    key={opp.rank}
                    onClick={() => setSelectedOpponent(opp)}
                    className={`p-2.5 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                      selectedOpponent?.operatorName === opp.operatorName
                        ? 'bg-amber-500/10 border-amber-500'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <img src={opp.avatarUrl} alt={opp.operatorName} className="w-6 h-6 rounded-full" />
                      <div>
                        <strong className="text-slate-200 text-xs block">{opp.operatorName} {opp.countryFlag}</strong>
                        <span className="text-[9px] text-slate-400">{opp.agentSquadName}</span>
                      </div>
                    </div>
                    <span className="text-amber-400 font-bold text-xs">{opp.eloScore} ELO</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Arena Execution Logs */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block flex items-center justify-between">
              <span>Przebieg Pojedynku Areny:</span>
              {isFighting && <span className="text-rose-400 animate-pulse font-bold">WALKA TRWA...</span>}
            </span>

            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 h-28 overflow-y-auto space-y-1 text-[10px] font-mono leading-relaxed">
              {battleLogs.length === 0 ? (
                <span className="text-slate-500 italic">Wybierz przeciwnika i kliknij przycisk poniżej...</span>
              ) : (
                battleLogs.map((log, idx) => (
                  <div
                    key={idx}
                    className={
                      log.includes('🎉')
                        ? 'text-emerald-300 font-bold'
                        : log.includes('ARENA')
                        ? 'text-amber-300'
                        : 'text-slate-300'
                    }
                  >
                    {log}
                  </div>
                ))
              )}
            </div>
          </div>

          <button
            onClick={handleRunArenaDuel}
            disabled={isFighting || !selectedOpponent}
            className="w-full py-3 bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-400 hover:to-amber-400 text-slate-950 font-bold rounded-xl shadow-lg cursor-pointer flex items-center justify-center gap-2 transition text-xs"
          >
            <Swords className="w-4 h-4 fill-current" />
            <span>{t('arena.start')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
