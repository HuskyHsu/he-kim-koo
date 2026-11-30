import React from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { useI18n } from '../i18n';

interface MobileStickyBarProps {
  onCopy: () => void;
  copied: boolean;
  hasRouteCode: boolean;
  onShare: () => void;
  canShare: boolean;
  shareCopied: boolean;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  onCopy,
  copied,
  hasRouteCode,
  onShare,
  canShare,
  shareCopied,
}) => {
  const { t } = useI18n();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/90 bg-white/92 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-2xl items-center gap-2 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        {/* Primary Copy CTA */}
        <button
          type="button"
          onClick={onCopy}
          disabled={!hasRouteCode}
          className={`inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all ${
            copied
              ? 'bg-emerald-700 text-white'
              : hasRouteCode
                ? 'bg-emerald-600 text-white active:bg-emerald-700'
                : 'cursor-not-allowed bg-slate-100 text-slate-400'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              <span>{t.mobileSticky.copied}</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span className="truncate">{t.mobileSticky.copy}</span>
            </>
          )}
        </button>

        {/* Compact Share Button */}
        <button
          type="button"
          onClick={onShare}
          disabled={!canShare}
          aria-label={shareCopied ? t.header.shareCopied : t.header.shareAriaLabel}
          title={shareCopied ? t.header.shareCopied : t.header.shareTitle}
          className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all ${
            shareCopied
              ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
              : canShare
                ? 'border-slate-200 bg-white text-slate-700 active:bg-slate-100'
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
    </div>
  );
};
