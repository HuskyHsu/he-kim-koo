import React, { useEffect } from 'react';
import { X, Upload, ArrowLeftRight, Smartphone, Watch, ExternalLink } from 'lucide-react';
import { useI18n } from '../i18n';
import { trackEvent } from '../lib/analytics';
import { getGarminStoreUrl } from '../lib/garmin';

interface SetupGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export const SetupGuideModal: React.FC<SetupGuideModalProps> = ({ open, onClose }) => {
  const { locale, t } = useI18n();
  const garminStoreUrl = getGarminStoreUrl(locale);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="setup-guide-title"
    >
      <div
        className="flex max-h-[82dvh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="min-w-0">
            <h2 id="setup-guide-title" className="text-[15px] font-semibold text-slate-900">
              {t.setupGuide.title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              {t.setupGuide.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.setupGuide.closeAriaLabel}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Steps */}
        <div className="subtle-scroll flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <div className="flex gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <Upload className="h-3.5 w-3.5" />
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-slate-900">
                {t.setupGuide.step1Title}
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                {t.setupGuide.step1DescPrefix}
                <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[11px] text-slate-700">.gpx</code>
                {t.setupGuide.step1DescSuffix}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <ArrowLeftRight className="h-3.5 w-3.5" />
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-slate-900">
                {t.setupGuide.step2Title}
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                {t.setupGuide.step2DescPrefix}
                <span className="font-medium text-slate-700">{t.setupGuide.step2DescHighlight}</span>
                {t.setupGuide.step2DescSuffix}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <Smartphone className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-[13px] font-semibold text-slate-900">
                {t.setupGuide.step3Title}
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                {t.setupGuide.step3Desc}
              </p>
              <div className="mt-2 rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-2 text-[11px] leading-relaxed font-medium text-slate-700">
                {t.setupGuide.step3Path}
              </div>
              {garminStoreUrl && (
                <a
                  href={garminStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('open_garmin_store', { source: 'setup_guide' })}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-700 transition-colors hover:text-emerald-800 hover:underline"
                >
                  <span>{t.setupGuide.installWatchAppLink}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <Watch className="h-3.5 w-3.5" />
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-slate-900">
                {t.setupGuide.step4Title}
              </h3>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                {t.setupGuide.step4Desc}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-slate-100 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="h-10 w-full rounded-xl bg-[#122C64] text-sm font-medium text-white transition-colors hover:bg-[#0d214d] sm:ml-auto sm:block sm:w-auto sm:px-5"
          >
            {t.setupGuide.gotIt}
          </button>
        </div>
      </div>
    </div>
  );
};
