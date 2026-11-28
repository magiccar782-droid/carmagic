import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Language } from '../data/catalog';
import { TRANSLATIONS, TranslationSchema } from './translations';

const STORAGE_KEY = 'carmagic_lang';
const SUPPORTED_LANGUAGES: Language[] = ['hy', 'ru', 'en'];

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'hy';
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang') as Language | null;
    if (urlLang && SUPPORTED_LANGUAGES.includes(urlLang)) {
      return urlLang;
    }
    const saved = window.localStorage.getItem(STORAGE_KEY) as Language | null;
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted frames
  }
  return 'hy';
}

interface I18nContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  t: TranslationSchema;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Safe fallback
    }
  };

  useEffect(() => {
    const schema = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.title = schema.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', schema.meta.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', schema.meta.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', schema.meta.description);
    }
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
