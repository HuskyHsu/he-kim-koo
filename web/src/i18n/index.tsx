import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { en, type Translations } from './en';
import { zhTW } from './zh-TW';

export type Locale = 'en' | 'zh-TW';

export const LOCALE_OPTIONS: Array<{ id: Locale; label: string }> = [
  { id: 'en', label: 'English' },
  { id: 'zh-TW', label: '繁體中文' },
];

const DICTIONARIES: Record<Locale, Translations> = {
  en,
  'zh-TW': zhTW,
};

export function parseLocaleFromSearch(search: string): Locale {
  const params = new URLSearchParams(search);
  const lang = params.get('lang')?.trim().toLowerCase();
  if (lang === 'zh-tw') {
    return 'zh-TW';
  }
  return 'en';
}

export function buildSearchWithLocale(search: string, locale: Locale): string {
  const params = new URLSearchParams(search);
  if (locale === 'en') {
    params.delete('lang');
  } else {
    params.set('lang', locale);
  }
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

interface I18nContextValue {
  locale: Locale;
  t: Translations;
  setLocale: (next: Locale) => void;
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'en',
  t: en,
  setLocale: () => {},
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(() =>
    typeof window !== 'undefined' ? parseLocaleFromSearch(window.location.search) : 'en',
  );

  const t = DICTIONARIES[locale];

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
      document.title = t.meta.title;
    }
  }, [locale, t]);

  useEffect(() => {
    const handlePopState = () => {
      setLocaleState(parseLocaleFromSearch(window.location.search));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    if (typeof window !== 'undefined') {
      const nextSearch = buildSearchWithLocale(window.location.search, next);
      const nextUrl = `${window.location.pathname}${nextSearch}${window.location.hash}`;
      window.history.replaceState(null, '', nextUrl);
    }
  }, []);

  return <I18nContext.Provider value={{ locale, t, setLocale }}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
