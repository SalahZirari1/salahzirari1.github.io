import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import type { Lang, Text } from './content';
import { prefersReducedMotion } from './motion';

type LangState = { lang: Lang; setLang: (l: Lang) => void; t: (s: Text) => string };

const LangContext = createContext<LangState | null>(null);

function initialLang(): Lang {
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'fr';
  } catch {
    return 'fr';
  }
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, applyLang] = useState<Lang>(initialLang);

  const setLang = (next: Lang) => {
    if (!document.startViewTransition || prefersReducedMotion()) return applyLang(next);
    document.startViewTransition(() => flushSync(() => applyLang(next)));
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // storage blocked: the choice just won't persist
    }
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang, t: (s) => s[lang] }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
