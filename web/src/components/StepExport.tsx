import React, { useState } from 'react';
import { Check, ChevronDown, Code2, Copy, Share2 } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { useI18n } from '../i18n';

interface StepExportProps {
  routeCode: string;
  isNoRoute?: boolean;
  pointCount: number;
  direction: 0 | 1;
  onCopy: () => void;
  copied: boolean;
  onShare: () => void;
  canShare: boolean;
  shareCopied: boolean;
}

export const StepExport: React.FC<StepExportProps> = ({
  routeCode,
  isNoRoute = false,
  pointCount,
  direction,
  onCopy,
  copied,
  onShare,
  canShare,
  shareCopied,
}) => {
  const { t } = useI18n();
  const [showRaw, setShowRaw] = useState(false);
  const hasCode = !isNoRoute && routeCode.length > 0;

  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      {/* Step Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-[#122C64]">
            3
          </span>
          <h2 className="text-sm font-semibold tracking-tight text-slate-900">
            {t.stepExport.title}
          </h2>
        </div>
        {hasCode && (
          <span className="text-[11px] font-medium text-slate-400 tabular-nums">
            {t.stepExport.metaSummary(routeCode.length, direction === 1)}
          </span>
        )}
      </div>

      {/* Primary Copy CTA + Share Button (desktop only; mobile uses MobileStickyBar) */}
      <div className="hidden items-center gap-2 lg:flex">
        <button
          type="button"
          onClick={onCopy}
          disabled={!hasCode}
          className={`flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all ${
            copied
              ? 'bg-emerald-700 text-white shadow-xs'
              : hasCode
                ? 'bg-emerald-600 text-white shadow-xs hover:bg-emerald-700 active:scale-[0.99]'
                : 'cursor-not-allowed bg-slate-100 text-slate-400'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              <span>{t.stepExport.copiedToClipboard}</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span className="truncate">
                {isNoRoute ? t.stepExport.noCodeNeeded : t.stepExport.copyRouteCode}
              </span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onShare}
          disabled={!canShare}
          aria-label={shareCopied ? t.header.shareCopied : t.header.shareAriaLabel}
          title={shareCopied ? t.header.shareCopied : t.header.shareTitle}
          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all ${
            shareCopied
              ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
              : canShare
                ? 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]'
                : 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
          }`}
        >
          {shareCopied ? (
            <Check className="h-4 w-4 text-emerald-600" />
          ) : (
            <Share2 className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Concise 1-line Garmin Connect hint */}
      <p className="text-left text-xs text-slate-500 lg:mt-3 lg:text-center">
        {isNoRoute ? (
          <>
            {t.stepExport.freeWalkHintPrefix}
            <span className="font-medium text-slate-700">{t.stepExport.freeWalkHintField}</span>
            {t.stepExport.freeWalkHintSuffix}
          </>
        ) : (
          <>{t.stepExport.connectPathHint}</>
        )}
      </p>

      {/* Collapsible Raw Code Drawer */}
      {hasCode && (
        <div className="mt-3.5 border-t border-slate-100 pt-2.5">
          <button
            type="button"
            onClick={() => {
              const next = !showRaw;
              setShowRaw(next);
              trackEvent('toggle_raw_code', { expanded: next });
            }}
            aria-expanded={showRaw}
            className="flex min-h-[36px] w-full items-center justify-between rounded-lg px-1 py-1 text-xs font-medium text-slate-500 transition-colors hover:text-slate-800"
          >
            <span className="flex items-center gap-1.5">
              <Code2 className="h-3.5 w-3.5 text-slate-400" />
              <span>{t.stepExport.viewRawCode(pointCount)}</span>
            </span>
            <ChevronDown
              className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                showRaw ? 'rotate-180' : ''
              }`}
            />
          </button>

          {showRaw && (
            <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <pre className="max-h-28 overflow-y-auto break-all whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-slate-600 select-all">
                {routeCode}
              </pre>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
