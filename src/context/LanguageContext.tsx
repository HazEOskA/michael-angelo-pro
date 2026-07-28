import React, { createContext, useContext, useState } from 'react';

export type LanguageCode = 'pl' | 'en' | 'de' | 'tr' | 'fr' | 'nl';

export interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
}

const translations: Record<LanguageCode, Record<string, string>> = {
  pl: {
    'nav.dashboard': 'Dashboard Kernel',
    'nav.workspace': 'Atelier Studio Live',
    'nav.agents': 'Silnik Agentyczny',
    'nav.leaderboard': 'Liga Miesięczna & Ranking',
    'nav.arena': 'Agent Arena Duel',
    'nav.care': 'Opieka & Kuźnia',
    'nav.workshop': 'Pracownia Promptów',
    'nav.research': 'Hermes Research',
    'nav.obsidian': 'Obsidian Vault (memories.md)',
    'nav.logout': 'Wyloguj',
    'leaderboard.title': 'Ogólnoświatowa Liga Operatorów & Scoring Agentyczny',
    'leaderboard.subtitle': 'Czołówka graczy rywalizuje o darmowy subskrypcyjny miesiąc Atelier PRO!',
    'leaderboard.countdown': 'Koniec Sezonu Lipiec 2026 za:',
    'leaderboard.reward': 'Nagroda Główna: 1 Miesiąc Atelier PRO + Złoty Badge Vitruvian',
    'arena.title': 'Agent Arena & Pojedynki ELO',
    'arena.subtitle': 'Wystaw swój skompletowany zespół agentów do rywalizacji z innymi operatorami!',
    'arena.start': 'ROZPOCZNIJ POJEDYNEK ARENY',
  },
  en: {
    'nav.dashboard': 'Dashboard Kernel',
    'nav.workspace': 'Atelier Studio Live',
    'nav.agents': 'Agentic Engine',
    'nav.leaderboard': 'Monthly League & Ranks',
    'nav.arena': 'Agent Arena Duel',
    'nav.care': 'Care & Forge',
    'nav.workshop': 'Prompt Workshop',
    'nav.research': 'Hermes Research',
    'nav.logout': 'Logout',
    'leaderboard.title': 'Global Operator League & Agent Scoring System',
    'leaderboard.subtitle': 'Top operators compete for a FREE month of Atelier PRO subscription!',
    'leaderboard.countdown': 'July 2026 Season Ends in:',
    'leaderboard.reward': 'Grand Prize: 1 Month Atelier PRO + Golden Vitruvian Badge',
    'arena.title': 'Agent Arena & ELO Duels',
    'arena.subtitle': 'Pit your trained agent squad against other operators in real-time!',
    'arena.start': 'START ARENA DUEL',
  },
  de: {
    'nav.dashboard': 'Dashboard Kernel',
    'nav.workspace': 'Atelier Studio Live',
    'nav.agents': 'Agenten-Engine',
    'nav.leaderboard': 'Monatliche Liga & Rangliste',
    'nav.arena': 'Agenten-Arena Duell',
    'nav.care': 'Pflege & Schmiede',
    'nav.workshop': 'Prompt-Werkstatt',
    'nav.research': 'Hermes Recherche',
    'nav.logout': 'Abmelden',
    'leaderboard.title': 'Globale Operatoren-Liga & Agenten-Scoring',
    'leaderboard.subtitle': 'Top-Spieler kämpfen um einen KOSTENLOSEN Monat Atelier PRO!',
    'leaderboard.countdown': 'Saisonende Juli 2026 in:',
    'leaderboard.reward': 'Hauptpreis: 1 Monat Atelier PRO + Goldene Vitruvian-Medaille',
    'arena.title': 'Agenten-Arena & ELO-Duelle',
    'arena.subtitle': 'Lass dein geschultes Agenten-Team gegen andere Operatoren antreten!',
    'arena.start': 'ARENA-DUELL STARTEN',
  },
  tr: {
    'nav.dashboard': 'Kontrol Paneli',
    'nav.workspace': 'Atelier Canlı Stüdyo',
    'nav.agents': 'Ajan Motoru',
    'nav.leaderboard': 'Aylık Lig & Sıralama',
    'nav.arena': 'Ajan Arenası Düellosu',
    'nav.care': 'Bakım & Dövme',
    'nav.workshop': 'Komut Atölyesi',
    'nav.research': 'Hermes Araştırma',
    'nav.logout': 'Çıkış Yap',
    'leaderboard.title': 'Küresel Operatör Ligi ve Ajan Puanlama Sistemi',
    'leaderboard.subtitle': 'En iyi oyuncular 1 Aylık ÜCRETSİZ Atelier PRO aboneliği için yarışıyor!',
    'leaderboard.countdown': 'Temmuz 2026 Sezon Sonu Kalan Süre:',
    'leaderboard.reward': 'Büyük Ödül: 1 Ay Atelier PRO + Altın Vitruvian Rozeti',
    'arena.title': 'Ajan Arenası ve ELO Düelloları',
    'arena.subtitle': 'Eğitilmiş ajan ekibinizi diğer operatörlerle karşı karşıya getirin!',
    'arena.start': 'ARENA DÜELLOSUNU BAŞLAT',
  },
  fr: {
    'nav.dashboard': 'Tableau de bord Kernel',
    'nav.workspace': 'Atelier Studio Live',
    'nav.agents': 'Moteur d\'Agents',
    'nav.leaderboard': 'Ligue Mensuelle & Classement',
    'nav.arena': 'Duel d\'Arène d\'Agents',
    'nav.care': 'Soin & Forge',
    'nav.workshop': 'Atelier de Prompts',
    'nav.research': 'Recherche Hermes',
    'nav.logout': 'Déconnexion',
    'leaderboard.title': 'Ligue Mondiale des Opérateurs & Score des Agents',
    'leaderboard.subtitle': 'Les meilleurs joueurs s\'affrontent pour un mois GRATUIT d\'Atelier PRO!',
    'leaderboard.countdown': 'Fin de saison Juillet 2026 dans:',
    'leaderboard.reward': 'Grand Prix: 1 Mois Atelier PRO + Badge Vitruvien d\'Or',
    'arena.title': 'Arène d\'Agents & Duels ELO',
    'arena.subtitle': 'Faites affronter votre escouade d\'agents à d\'autres opérateurs!',
    'arena.start': 'LANCER LE DUEL D\'ARÈNE',
  },
  nl: {
    'nav.dashboard': 'Dashboard Kernel',
    'nav.workspace': 'Atelier Studio Live',
    'nav.agents': 'Agenten-Engine',
    'nav.leaderboard': 'Maandelijkse Liga & Ranglijst',
    'nav.arena': 'Agenten Arena Duel',
    'nav.care': 'Zorg & Smederij',
    'nav.workshop': 'Prompt Werkplaats',
    'nav.research': 'Hermes Research',
    'nav.logout': 'Uitloggen',
    'leaderboard.title': 'Wereldwijde Operators Liga & Agent Scoring',
    'leaderboard.subtitle': 'Topspelers strijden om een GRATIS maand Atelier PRO!',
    'leaderboard.countdown': 'Einde seizoen Juli 2026 over:',
    'leaderboard.reward': 'Hoofdprijs: 1 Maand Atelier PRO + Gouden Vitruviaanse Badge',
    'arena.title': 'Agenten Arena & ELO Duels',
    'arena.subtitle': 'Laat jouw getrainde agententeam strijden tegen andere operators!',
    'arena.start': 'START ARENA DUEL',
  },
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'pl',
  setLanguage: () => {},
  t: (key) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<LanguageCode>('pl');

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['pl']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
