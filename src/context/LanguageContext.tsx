import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Catalogue, TranslationKey, de, en, fr, nl, pl, tr } from './translations';

export type LanguageCode = 'pl' | 'en' | 'de' | 'tr' | 'fr' | 'nl';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'pl', name: 'Polski', flag: '🇵🇱' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
];

const CATALOGUES: Record<LanguageCode, Catalogue> = { pl, en, de, tr, fr, nl };
const STORAGE_KEY = 'ma_language';

export interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: TranslationKey) => string;
}

function isLanguageCode(value: string | null): value is LanguageCode {
  return value !== null && value in CATALOGUES;
}

/** Stored choice first, then the browser's preferred language, then Polish. */
function detectInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'pl';

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (isLanguageCode(stored)) return stored;

  for (const candidate of window.navigator.languages ?? []) {
    const base = candidate.split('-')[0];
    if (isLanguageCode(base)) return base;
  }
  return 'pl';
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'pl',
  setLanguage: () => {},
  t: (key) => pl[key],
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(detectInitialLanguage);

  // Keep <html lang> in sync so screen readers and browser translation behave.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Private-mode storage failures must not break language switching.
    }
  }, []);

  const t = useCallback(
    (key: TranslationKey) => CATALOGUES[language][key] ?? pl[key],
    [language]
  );

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
export type { TranslationKey };
