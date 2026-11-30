import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  FileUp,
  Footprints,
  Search,
  Sparkles,
  Type,
} from 'lucide-react';
import type { RouteData } from '../types/route';
import { formatDistance } from '../lib/gpx-engine';
import { trackEvent } from '../lib/analytics';
import { useI18n } from '../i18n';
import {
  downloadSampleGpx,
  getLocalizedSampleRoute,
  getSampleDistanceMeters,
  type SampleRoute,
} from '../data/sampleRoutes';

type ImportSourceTab = 'presets' | 'upload' | 'polyline';

interface StepImportProps {
  route: RouteData | null;
  sampleRoutes: SampleRoute[];
  error: string | null;
  onImportFile: (file: File) => void;
  onImportPolyline: (encoded: string) => void;
  onSelectSample: (sampleId: string) => void;
  onClearError: () => void;
}

export const StepImport: React.FC<StepImportProps> = ({
  route,
  sampleRoutes,
  error,
  onImportFile,
  onImportPolyline,
  onSelectSample,
  onClearError,
}) => {
  const { locale, t } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<ImportSourceTab>(() => {
    if (route?.source === 'gpx') return 'upload';
    if (route?.source === 'polyline') return 'polyline';
    return 'presets';
  });
  const [polylineInput, setPolylineInput] = useState('');
  const [sampleQuery, setSampleQuery] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const showCompact = !expanded;
  const presetRoutes = sampleRoutes.filter((s) => !s.isNoRoute);
  const activeSample: SampleRoute | undefined =
    route?.source === 'sample'
      ? sampleRoutes.find((s) => `sample-${s.id}` === route.id && Boolean(s.gpxUrl))
      : undefined;

  const getLocalizedSample = (sample: SampleRoute) =>
    getLocalizedSampleRoute(sample, locale);

  const matchedSample = route?.id.startsWith('sample-')
    ? sampleRoutes.find((s) => `sample-${s.id}` === route.id)
    : undefined;
  const displayRouteName = matchedSample
    ? getLocalizedSampleRoute(matchedSample, locale).name
    : (route?.name ?? '');

  const normalizedQuery = sampleQuery.trim().toLowerCase();
  const filteredPresets = normalizedQuery
    ? presetRoutes.filter((s) =>
        Object.values(s.translations).some(
          (text) =>
            text.name.toLowerCase().includes(normalizedQuery) ||
            text.description.toLowerCase().includes(normalizedQuery),
        ),
      )
    : presetRoutes;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onClearError();
      onImportFile(file);
      setExpanded(false);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      onClearError();
      onImportFile(file);
      setExpanded(false);
    }
  };

  const handleLoadPolyline = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = polylineInput.trim();
    if (!trimmed) return;
    onClearError();
    onImportPolyline(trimmed);
    setPolylineInput('');
    setExpanded(false);
  };

  const handleSampleClick = (id: string) => {
    onClearError();
    onSelectSample(id);
    setExpanded(false);
  };

  const handleTabChange = (tab: ImportSourceTab) => {
    onClearError();
    setActiveTab(tab);
    trackEvent('switch_import_tab', { tab });
  };

  const handleDownloadSample = (sample: SampleRoute) => {
    trackEvent('download_sample_gpx', { sample_id: sample.id });
    downloadSampleGpx(sample);
  };

  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-[#122C64]">
            1
          </span>
          <h2 className="text-sm font-semibold tracking-tight text-slate-900">
            {t.stepImport.title}
          </h2>
        </div>

        {route && (
          <button
            type="button"
            onClick={() => {
              const next = !expanded;
              setExpanded(next);
              trackEvent('toggle_import_panel', { expanded: next });
            }}
            className="rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            {expanded ? t.stepImport.done : t.stepImport.change}
          </button>
        )}
      </div>

      {/* Error banner */}
      {error && (
        <div
          role="alert"
          className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
        >
          {error}
        </div>
      )}

      {/* Compact Loaded Summary */}
      {showCompact ? (
        route ? (
          <div className="mt-3.5 flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="truncate text-sm font-semibold text-slate-900">
                  {displayRouteName}
                </span>
                {route.isNoRoute ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                    {t.stepImport.freeWalkBadge}
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200/70">
                    <CheckCircle2 className="h-3 w-3" />
                    {t.stepImport.readyBadge}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                {route.isNoRoute
                  ? t.stepImport.freeWalkSummary
                  : t.stepImport.pointsSummary(
                      formatDistance(route.distanceMeters),
                      route.simpPoints.length,
                      route.origPoints.length,
                    )}
              </p>
            </div>
            {activeSample && (
              <button
                type="button"
                onClick={() => void handleDownloadSample(activeSample)}
                title={t.stepImport.downloadGpxTitle(activeSample.id)}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-800"
              >
                <Download className="h-3.5 w-3.5" />
                <span>.gpx</span>
              </button>
            )}
          </div>
        ) : (
          <div className="mt-3.5 h-[62px] animate-pulse rounded-xl border border-slate-200/80 bg-slate-50/70" />
        )
      ) : (
        <div className="mt-4 space-y-3.5">
          {/* 3-Source Segmented Tabs */}
          <div
            role="tablist"
            aria-label={t.stepImport.routeSourceAria}
            className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'presets'}
              onClick={() => handleTabChange('presets')}
              className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-all sm:gap-1.5 sm:px-2 sm:text-xs ${
                activeTab === 'presets'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Sparkles
                className={`h-3.5 w-3.5 shrink-0 ${
                  activeTab === 'presets' ? 'text-emerald-600' : 'text-slate-400'
                }`}
              />
              <span>{t.stepImport.tabPresets}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'upload'}
              onClick={() => handleTabChange('upload')}
              className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-all sm:gap-1.5 sm:px-2 sm:text-xs ${
                activeTab === 'upload'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <FileUp
                className={`h-3.5 w-3.5 shrink-0 ${
                  activeTab === 'upload' ? 'text-emerald-600' : 'text-slate-400'
                }`}
              />
              <span>{t.stepImport.tabUpload}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'polyline'}
              onClick={() => handleTabChange('polyline')}
              className={`flex items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-all sm:gap-1.5 sm:px-2 sm:text-xs ${
                activeTab === 'polyline'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Type
                className={`h-3.5 w-3.5 shrink-0 ${
                  activeTab === 'polyline' ? 'text-emerald-600' : 'text-slate-400'
                }`}
              />
              <span>{t.stepImport.tabPolyline}</span>
            </button>
          </div>

          {/* Tab Panel 1: Preset GPX Routes */}
          {activeTab === 'presets' && (
            <div role="tabpanel" className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] text-slate-500">
                  {t.stepImport.presetsIntro}{' '}
                  <span className="font-mono text-slate-700">.gpx</span>
                </p>
                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500 tabular-nums">
                  {presetRoutes.length}
                </span>
              </div>

              {presetRoutes.length > 4 && (
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={sampleQuery}
                    onChange={(e) => setSampleQuery(e.target.value)}
                    placeholder={t.stepImport.searchPlaceholder}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
                  />
                </div>
              )}

              <div className="max-h-56 space-y-1.5 overflow-y-auto pr-0.5">
                {filteredPresets.map((sample) => {
                  const isActive = route?.id === `sample-${sample.id}`;
                  const loc = getLocalizedSample(sample);
                  const dist = getSampleDistanceMeters(sample);
                  return (
                    <div
                      key={sample.id}
                      onClick={() => handleSampleClick(sample.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSampleClick(sample.id);
                        }
                      }}
                      className={`group flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition-colors ${
                        isActive
                          ? 'border-emerald-400 bg-emerald-50/60'
                          : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/30'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="truncate text-xs font-semibold text-slate-800">
                            {loc.name}
                          </span>
                          {dist !== undefined && (
                            <span className="text-[10px] font-medium text-slate-400 tabular-nums">
                              {formatDistance(dist)}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-[11px] text-slate-500">
                          {loc.description}
                        </p>
                      </div>

                      {sample.gpxUrl && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleDownloadSample(sample);
                          }}
                          title={t.stepImport.downloadGpxTitle(sample.id)}
                          aria-label={t.stepImport.downloadGpxAria(loc.name)}
                          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 text-[11px] font-medium text-slate-600 transition-colors hover:border-emerald-300 hover:bg-white hover:text-emerald-700"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>.gpx</span>
                        </button>
                      )}
                    </div>
                  );
                })}
                {filteredPresets.length === 0 && (
                  <p className="py-4 text-center text-xs text-slate-400">
                    {t.stepImport.noMatchingPresets}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Tab Panel 2: Upload Custom GPX */}
          {activeTab === 'upload' && (
            <div role="tabpanel" className="space-y-2.5">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={`group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 py-6 text-center transition-colors ${
                  isDragging
                    ? 'border-emerald-500 bg-emerald-50/60'
                    : 'border-slate-300 bg-slate-50/60 hover:border-emerald-500/70 hover:bg-emerald-50/30'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".gpx,.xml,.txt"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500 shadow-xs ring-1 ring-slate-200/80 transition-colors group-hover:text-emerald-600">
                  <FileUp className="h-4 w-4" />
                </div>
                <p className="mt-2.5 text-xs font-medium text-slate-800">
                  {t.stepImport.dropPromptPrefix}
                  <span className="font-semibold">.gpx</span>
                  {t.stepImport.dropPromptOr}
                  <span className="font-semibold">.txt</span>
                  {t.stepImport.dropPromptSuffix}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  {t.stepImport.dropHint}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-[11px] text-slate-600">
                <span>{t.stepImport.drawOwnRoutePrompt}</span>
                <a
                  href="https://gpx.studio/app"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('open_gpx_studio')}
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-emerald-700 transition-colors hover:text-emerald-800 hover:underline"
                >
                  <span>gpx.studio</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          )}

          {/* Tab Panel 3: Preview Existing Polyline */}
          {activeTab === 'polyline' && (
            <form role="tabpanel" onSubmit={handleLoadPolyline} className="space-y-2.5">
              <p className="text-[11px] text-slate-500">
                {t.stepImport.polylineIntro}
              </p>
              <textarea
                value={polylineInput}
                onChange={(e) => setPolylineInput(e.target.value)}
                rows={3}
                placeholder={t.stepImport.polylinePlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!polylineInput.trim()}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#122C64] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#0d214d] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>{t.stepImport.previewPolylineBtn}</span>
                </button>
              </div>
            </form>
          )}

          {/* Separate Mode Bar: Free Walk (No Route) */}
          <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <span className="text-[11px] text-slate-400">
              {t.stepImport.noGuideNeeded}
            </span>
            <button
              type="button"
              onClick={() => handleSampleClick('no-route')}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                route?.isNoRoute
                  ? 'border-emerald-400 bg-emerald-50/70 text-emerald-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Footprints className="h-3.5 w-3.5 text-slate-400" />
              <span>{t.stepImport.freeWalkBtn}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
