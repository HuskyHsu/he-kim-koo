import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, HelpCircle, Watch } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { getGarminStoreUrl } from '../lib/garmin';
import { LOCALE_OPTIONS, useI18n, type Locale } from '../i18n';

const GITHUB_REPO_URL = 'https://github.com/HuskyHsu/he-kim-koo';

interface HeaderProps {
  onOpenGuide: () => void;
  onResetHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenGuide, onResetHome }) => {
  const { locale, t, setLocale } = useI18n();
  const [langOpen, setLangOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const currentLocaleLabel =
    LOCALE_OPTIONS.find((opt) => opt.id === locale)?.label ?? 'English';
  const garminStoreUrl = getGarminStoreUrl(locale);

  useEffect(() => {
    if (!langOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [langOpen]);

  const handleSelectLanguage = (nextLocale: Locale) => {
    setLangOpen(false);
    if (nextLocale === locale) return;
    setLocale(nextLocale);
    trackEvent('switch_language', { lang: nextLocale });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:h-16">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={onResetHome}
          className="flex min-w-0 cursor-pointer items-center gap-1.5 rounded-lg text-left transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/20 sm:gap-2"
          title={t.header.brandTitle}
        >
          <img
            src="./he-kim-koo-mark.svg"
            alt="Hé-Kim-Koo logo"
            className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10"
          />
          <div className="flex min-w-0 flex-col justify-center">
            <h1 className="font-brand whitespace-nowrap text-[20px] leading-none font-semibold tracking-[-0.01em] text-[#122C64] sm:text-[22px]">
              Hé-Kim-Koo
            </h1>
            <span className="mt-1 whitespace-nowrap text-[9.5px] leading-none font-semibold uppercase tracking-[0.22em] text-slate-400">
              {t.header.brandSubtitle}
            </span>
          </div>
        </button>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="relative" ref={langMenuRef}>
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t.header.languageMenuAriaLabel}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 sm:h-9 sm:px-3 sm:text-sm"
            >
              <Globe className="h-4 w-4 text-slate-500" />
              <span className="hidden sm:inline">{currentLocaleLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-150 ${
                  langOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label={t.header.languageMenuAriaLabel}
                className="absolute right-0 z-40 mt-1.5 w-40 origin-top-right rounded-xl border border-slate-200/90 bg-white p-1 shadow-lg ring-1 ring-slate-900/5"
              >
                {LOCALE_OPTIONS.map((option) => {
                  const selected = option.id === locale;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => handleSelectLanguage(option.id)}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors sm:text-sm ${
                        selected
                          ? 'bg-emerald-50/80 text-emerald-900'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{option.label}</span>
                      {selected && <Check className="h-3.5 w-3.5 text-emerald-600" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          {garminStoreUrl && (
            <a
              href={garminStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('open_garmin_store', { source: 'header' })}
              aria-label={t.header.garminStoreAriaLabel}
              title={t.header.garminStoreTitle}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 sm:h-9 sm:w-9"
            >
              <Watch className="h-4 w-4 text-slate-600" />
            </a>
          )}
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('open_github_repo')}
            aria-label={t.header.githubAriaLabel}
            title={t.header.githubTitle}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 sm:h-9 sm:w-9"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4 shrink-0 fill-current text-slate-600"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
            </svg>
          </a>
          <button
            type="button"
            onClick={onOpenGuide}
            aria-label={t.header.setupGuide}
            title={t.header.setupGuide}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 sm:h-9 sm:w-9"
          >
            <HelpCircle className="h-4 w-4 text-slate-500" />
          </button>
        </div>
      </div>
    </header>
  );
};
