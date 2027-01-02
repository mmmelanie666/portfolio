import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { reachGoal } from '@/utils/metrika';

export type Language = 'ru' | 'en';

const STORAGE_KEY = 'melanchonie_lang_v1';

const SEO_META: Record<Language, { title: string; description: string }> = {
  ru: {
    title: 'Мелана Ваниосова — Веб-дизайнер',
    description:
      'Проектирую сайты для бизнеса с продуманной структурой и крутым визуалом. Многостраничные сайты, лендинги, интернет-магазины и брендинг.',
  },
  en: {
    title: 'Melanie Vaniosova — Web Designer',
    description:
      'Websites for business with smart structure and bold visuals. Multi-page websites, landing pages, online stores, and branding.',
  },
};

function parseLang(value: string | null | undefined): Language | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === 'ru' || normalized === 'en') return normalized;
  return null;
}

export function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'ru';

  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = parseLang(params.get('lang'));
    if (queryLang) return queryLang;
  } catch {
    // Ignore URL parsing issues
  }

  try {
    const storedLang = parseLang(window.localStorage.getItem(STORAGE_KEY));
    if (storedLang) return storedLang;
  } catch {
    // Ignore storage errors in private browsing modes
  }

  try {
    const browserLang =
      (Array.isArray(window.navigator.languages) && window.navigator.languages[0]) ||
      window.navigator.language ||
      'ru';
    return browserLang.toLowerCase().startsWith('ru') ? 'ru' : 'en';
  } catch {
    return 'ru';
  }
}

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'ru',
  setLang: () => {},
  toggleLang: () => {},
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(detectInitialLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in private browsing modes
    }
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', next);
        window.history.replaceState(null, '', url.toString());
      }
    } catch {
      // Ignore history API errors
    }
    reachGoal('language_switch', { lang: next });
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'ru' ? 'en' : 'ru');
  }, [lang, setLang]);

  useEffect(() => {
    const meta = SEO_META[lang];
    document.documentElement.lang = lang;
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
