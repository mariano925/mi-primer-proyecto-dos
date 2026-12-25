
import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Lang, LocalizedText } from '@/data/types';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'gualeguay_turismo_lang';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('es');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === 'es' || saved === 'en') {
          setLangState(saved);
        }
      } catch {
        // Ignore storage errors
      }
    };
    const id = window.requestAnimationFrame(syncFromStorage);
    window.addEventListener('storage', syncFromStorage);
    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener('storage', syncFromStorage);
    };
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLang = () => setLang(lang === 'es' ? 'en' : 'es');

  const t = (text: LocalizedText) => text[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
