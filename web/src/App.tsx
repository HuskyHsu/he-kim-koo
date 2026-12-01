import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FileUp, Map as MapIcon, Watch } from 'lucide-react';
import {
  DEFAULT_SIM_DEBUG,
  DEFAULT_WATCH_SETTINGS,
  type RouteData,
  type SimDebugOptions,
  type WatchSettings,
} from './types/route';
import { DEFAULT_WATCH_PROFILE, getWatchProfileById } from './data/watchProfiles';
import {
  fetchSampleGpx,
  fetchSampleRoutes,
  type SampleRoute,
} from './data/sampleRoutes';
import {
  calcTotalDistanceMeters,
  decodeGooglePolyline,
  encodeGooglePolyline,
  getOrderedPoints,
  parseGpx,
  smartSimplifyRoute,
} from './lib/gpx-engine';
import { Header } from './components/Header';
import { trackEvent } from './lib/analytics';
import { buildShareUrl, parseShareParams } from './lib/route-share';
import { buildSearchWithLocale, useI18n } from './i18n';
import { StepImport } from './components/StepImport';
import { StepConfigure } from './components/StepConfigure';
import { StepExport } from './components/StepExport';
import { RouteMapView } from './components/RouteMapView';
import { WatchPreviewPanel } from './components/WatchPreviewPanel';
import { SetupGuideModal } from './components/SetupGuideModal';
import { MobileStickyBar } from './components/MobileStickyBar';

async function buildRouteFromSample(
  sample: SampleRoute,
  maxPoints: number,
): Promise<RouteData> {
  if (sample.isNoRoute || !sample.gpxUrl) {
    return {
      id: `sample-${sample.id}`,
      name: sample.translations.en.name,
      source: 'none',
      isNoRoute: true,
      origPoints: [],
      simpPoints: [],
      distanceMeters: 0,
    };
  }
  const gpx = await fetchSampleGpx(sample);
  const origPoints = parseGpx(gpx);
  const simpPoints = smartSimplifyRoute(origPoints, 100, maxPoints);
  return {
    id: `sample-${sample.id}`,
    name: sample.translations.en.name,
    source: 'sample',
    origPoints,
    simpPoints,
    distanceMeters: calcTotalDistanceMeters(origPoints),
  };
}

export function App() {
  const { locale, t } = useI18n();
  const [activeProfileId, setActiveProfileId] = useState<string>(DEFAULT_WATCH_PROFILE.id);
  const activeProfile = useMemo(
    () => getWatchProfileById(activeProfileId),
    [activeProfileId],
  );

  const [sampleRoutes, setSampleRoutes] = useState<SampleRoute[]>([]);
  const [route, setRoute] = useState<RouteData | null>(null);
  const [settings, setSettings] = useState<WatchSettings>(DEFAULT_WATCH_SETTINGS);
  const [simDebug, setSimDebug] = useState<SimDebugOptions>(DEFAULT_SIM_DEBUG);
  const [activeTab, setActiveTab] = useState<'map' | 'watch'>('map');
  const [guideOpen, setGuideOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [windowDragging, setWindowDragging] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const shareTimerRef = useRef<number | null>(null);
  const dragCounterRef = useRef(0);

  // Ordered points (Forward or Reverse) — single source of truth for Route Code & Watch Preview
  const orderedSimpPoints = useMemo(() => {
    if (!route || route.isNoRoute || route.simpPoints.length === 0) return [];
    return getOrderedPoints(route.simpPoints, settings.routeDirection);
  }, [route, settings.routeDirection]);

  const routeCode = useMemo(() => {
    if (orderedSimpPoints.length === 0) return '';
    return encodeGooglePolyline(orderedSimpPoints);
  }, [orderedSimpPoints]);

  const handleSelectProfile = useCallback((profileId: string) => {
    const next = getWatchProfileById(profileId);
    setActiveProfileId(next.id);
    setSimDebug((prev) => ({
      ...prev,
      layoutHeight: next.layouts[0]?.height ?? next.screenSize,
    }));
    trackEvent('select_watch_profile', { profile_id: next.id });
  }, []);

  const handleUpdateSettings = useCallback((patch: Partial<WatchSettings>) => {
    if (patch.routeDirection !== undefined) {
      trackEvent('change_route_direction', {
        direction: patch.routeDirection === 1 ? 'reverse' : 'forward',
      });
    }
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleUpdateDebug = useCallback((patch: Partial<SimDebugOptions>) => {
    setSimDebug((prev) => ({ ...prev, ...patch }));
  }, []);

  // Fetch sample routes manifest & resolve initial route (from query string or default)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const routes = await fetchSampleRoutes();
        if (cancelled) return;
        setSampleRoutes(routes);

        const shared =
          typeof window !== 'undefined' ? parseShareParams(window.location.search) : null;

        if (shared?.type === 'polyline') {
          const decoded = decodeGooglePolyline(shared.polyline);
          if (decoded.length >= 2) {
            const simpPoints =
              decoded.length > DEFAULT_WATCH_PROFILE.maxPoints
                ? smartSimplifyRoute(decoded, 100, DEFAULT_WATCH_PROFILE.maxPoints)
                : decoded;
            if (!cancelled) {
              setRoute({
                id: `shared-${Date.now()}`,
                name: shared.name ?? t.app.sharedRouteName,
                source: 'polyline',
                origPoints: decoded,
                simpPoints,
                distanceMeters: calcTotalDistanceMeters(decoded),
              });
              trackEvent('open_shared_route', {
                type: 'polyline',
                point_count: simpPoints.length,
              });
            }
            return;
          }
        }

        const matchedSample =
          shared?.type === 'sample'
            ? routes.find((s) => s.id === shared.sampleId)
            : undefined;
        const initialSample = matchedSample ?? routes[0];

        if (matchedSample && shared?.type === 'sample') {
          if (shared.direction === 1) {
            setSettings((prev) => ({ ...prev, routeDirection: 1 }));
          }
          trackEvent('open_shared_route', {
            type: 'sample',
            sample_id: matchedSample.id,
            direction: shared.direction === 1 ? 'reverse' : 'forward',
          });
        }

        if (initialSample) {
          const initialRoute = await buildRouteFromSample(
            initialSample,
            DEFAULT_WATCH_PROFILE.maxPoints,
          );
          if (!cancelled) {
            setRoute(initialRoute);
          }
        }
      } catch (err) {
        console.error('Failed to load sample routes:', err);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clearShareParamsFromUrl = useCallback(() => {
    const cleanSearch = buildSearchWithLocale('', locale);
    const nextUrl = `${window.location.pathname}${cleanSearch}`;
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [locale]);

  const handleSelectSample = useCallback(
    async (sampleId: string) => {
      const sample = sampleRoutes.find((s) => s.id === sampleId);
      if (!sample) return;
      try {
        setImportError(null);
        const nextRoute = await buildRouteFromSample(sample, activeProfile.maxPoints);
        clearShareParamsFromUrl();
        setRoute(nextRoute);
        if (nextRoute.isNoRoute) {
          setActiveTab('watch');
        }
        trackEvent('select_sample_route', { sample_id: sampleId });
      } catch {
        setImportError(t.app.errors.readFailed);
      }
    },
    [sampleRoutes, activeProfile.maxPoints, clearShareParamsFromUrl, t],
  );

  const handleImportPolyline = useCallback(
    (encoded: string) => {
      try {
        const decoded = decodeGooglePolyline(encoded.trim());
        if (decoded.length < 2) {
          setImportError(t.app.errors.invalidPolylineDecode);
          return;
        }
        const simpPoints =
          decoded.length > activeProfile.maxPoints
            ? smartSimplifyRoute(decoded, 100, activeProfile.maxPoints)
            : decoded;
        setImportError(null);
        clearShareParamsFromUrl();
        setRoute({
          id: `polyline-${Date.now()}`,
          name: t.app.pastedPolylineName,
          source: 'polyline',
          origPoints: decoded,
          simpPoints,
          distanceMeters: calcTotalDistanceMeters(decoded),
        });
        trackEvent('import_polyline', { point_count: simpPoints.length });
      } catch {
        setImportError(t.app.errors.invalidPolylineText);
      }
    },
    [activeProfile.maxPoints, clearShareParamsFromUrl, t],
  );

  const handleImportFile = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = () => {
        const text = typeof reader.result === 'string' ? reader.result : '';
        const trimmed = text.trim();
        if (!trimmed) {
          setImportError(t.app.errors.emptyFile);
          return;
        }

        const baseName = file.name.replace(/\.(gpx|xml|txt)$/i, '') || t.app.importedRouteName;
        const looksLikeGpx = /<(?:gpx|trkpt|rtept)\b/i.test(trimmed);

        if (looksLikeGpx) {
          const origPoints = parseGpx(trimmed);
          if (origPoints.length < 2) {
            setImportError(t.app.errors.noTrackPoints);
            return;
          }
          const simpPoints = smartSimplifyRoute(origPoints, 100, activeProfile.maxPoints);
          setImportError(null);
          clearShareParamsFromUrl();
          setRoute({
            id: `gpx-${Date.now()}`,
            name: baseName,
            source: 'gpx',
            origPoints,
            simpPoints,
            distanceMeters: calcTotalDistanceMeters(origPoints),
          });
          trackEvent('import_file', { file_type: 'gpx', point_count: simpPoints.length });
        } else {
          const decoded = decodeGooglePolyline(trimmed);
          if (decoded.length < 2) {
            setImportError(t.app.errors.unsupportedFormat);
            return;
          }
          const simpPoints =
            decoded.length > activeProfile.maxPoints
              ? smartSimplifyRoute(decoded, 100, activeProfile.maxPoints)
              : decoded;
          setImportError(null);
          clearShareParamsFromUrl();
          setRoute({
            id: `txt-${Date.now()}`,
            name: baseName,
            source: 'polyline',
            origPoints: decoded,
            simpPoints,
            distanceMeters: calcTotalDistanceMeters(decoded),
          });
          trackEvent('import_file', { file_type: 'polyline_txt', point_count: simpPoints.length });
        }
      };
      reader.onerror = () => {
        setImportError(t.app.errors.readFailed);
      };
      reader.readAsText(file);
    },
    [activeProfile.maxPoints, clearShareParamsFromUrl, t],
  );

  const handleCopyRouteCode = useCallback(
    async (source: 'desktop' | 'mobile_sticky') => {
      if (!routeCode) return;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(routeCode);
        } else {
          const ta = document.createElement('textarea');
          ta.value = routeCode;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        setCopied(true);
        trackEvent('copy_route_code', {
          source,
          char_count: routeCode.length,
          direction: settings.routeDirection === 1 ? 'reverse' : 'forward',
        });
        if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
      } catch {
        setImportError(t.app.errors.copyFailed);
      }
    },
    [routeCode, settings.routeDirection, t],
  );

  const handleShareRoute = useCallback(
    async (source: 'desktop' | 'mobile_sticky') => {
      if (!route) return;
      const shareUrl = buildShareUrl({
        currentHref: window.location.href,
        locale,
        route,
        routeCode,
        direction: settings.routeDirection,
      });
      window.history.replaceState(null, '', shareUrl);
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareUrl);
        } else {
          const ta = document.createElement('textarea');
          ta.value = shareUrl;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        setShareCopied(true);
        trackEvent('share_route', {
          source,
          route_source: route.source,
          has_polyline: route.source !== 'sample' && !route.isNoRoute,
        });
        if (shareTimerRef.current) window.clearTimeout(shareTimerRef.current);
        shareTimerRef.current = window.setTimeout(() => setShareCopied(false), 2000);
      } catch {
        setImportError(t.app.errors.copyFailed);
      }
    },
    [route, locale, routeCode, settings.routeDirection, t],
  );

  const handleResetHome = useCallback(async () => {
    clearShareParamsFromUrl();
    setImportError(null);
    setSettings((prev) => ({ ...prev, routeDirection: 0 }));
    const defaultSample = sampleRoutes[0];
    if (defaultSample) {
      try {
        const nextRoute = await buildRouteFromSample(defaultSample, activeProfile.maxPoints);
        setRoute(nextRoute);
      } catch (err) {
        console.error('Failed to reset default sample route:', err);
      }
    }
    trackEvent('reset_home');
  }, [clearShareParamsFromUrl, sampleRoutes, activeProfile.maxPoints]);

  // Full-window drag & drop support
  useEffect(() => {
    const onDragEnter = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes('Files')) return;
      e.preventDefault();
      dragCounterRef.current += 1;
      setWindowDragging(true);
    };
    const onDragOver = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes('Files')) return;
      e.preventDefault();
    };
    const onDragLeave = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes('Files')) return;
      dragCounterRef.current = Math.max(0, dragCounterRef.current - 1);
      if (dragCounterRef.current === 0) setWindowDragging(false);
    };
    const onDrop = (e: DragEvent) => {
      e.preventDefault();
      dragCounterRef.current = 0;
      setWindowDragging(false);
      const file = e.dataTransfer?.files?.[0];
      if (file) handleImportFile(file);
    };

    window.addEventListener('dragenter', onDragEnter);
    window.addEventListener('dragover', onDragOver);
    window.addEventListener('dragleave', onDragLeave);
    window.addEventListener('drop', onDrop);
    return () => {
      window.removeEventListener('dragenter', onDragEnter);
      window.removeEventListener('dragover', onDragOver);
      window.removeEventListener('dragleave', onDragLeave);
      window.removeEventListener('drop', onDrop);
    };
  }, [handleImportFile]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (shareTimerRef.current) window.clearTimeout(shareTimerRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 lg:flex lg:h-dvh lg:flex-col lg:overflow-hidden">
      <Header
        onOpenGuide={() => {
          setGuideOpen(true);
          trackEvent('open_setup_guide');
        }}
        onResetHome={handleResetHome}
      />

      {/* Main Workbench:
          Mobile (<1024px): Step 1 -> Visual Stage -> Step 2 -> Step 3 (single page scroll)
          Desktop (>=1024px): Independent scrollable Left 400px column | Fixed-height Right Visual Stage */}
      <main className="mx-auto w-full max-w-[1440px] px-4 pt-4 pb-24 sm:px-6 sm:pt-5 lg:flex lg:min-h-0 lg:flex-1 lg:overflow-hidden lg:py-5">
        <div className="flex w-full flex-col gap-4 lg:min-h-0 lg:flex-row lg:gap-6">
          {/* Left Column (contents on mobile so Visual Stage slots between Step 1 & Step 2;
              clean independent scroll container on desktop — fits without scrollbar in default state) */}
          <div className="subtle-scroll contents lg:flex lg:w-[400px] lg:shrink-0 lg:flex-col lg:gap-4 lg:overflow-y-auto lg:pr-1 lg:pb-2">
            {/* Step 1 */}
            <div className="order-1 shrink-0">
              <StepImport
                route={route}
                sampleRoutes={sampleRoutes}
                error={importError}
                onImportFile={handleImportFile}
                onImportPolyline={handleImportPolyline}
                onSelectSample={handleSelectSample}
                onClearError={() => setImportError(null)}
              />
            </div>

            {/* Step 2 */}
            <div className="order-3 shrink-0">
              <StepConfigure
                settings={settings}
                onChange={handleUpdateSettings}
                disabled={!route || route.isNoRoute}
              />
            </div>

            {/* Step 3 */}
            <div className="order-4 shrink-0">
              <StepExport
                routeCode={routeCode}
                isNoRoute={route?.isNoRoute}
                pointCount={orderedSimpPoints.length}
                direction={settings.routeDirection}
                onCopy={() => handleCopyRouteCode('desktop')}
                copied={copied}
                onShare={() => handleShareRoute('desktop')}
                canShare={Boolean(route)}
                shareCopied={shareCopied}
              />
            </div>
          </div>

          {/* Right Visual Stage (fixed height & position on desktop, never scrolls with left column) */}
          <section
            aria-label={t.app.routeVisualizationAria}
            className="order-2 flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] lg:h-full lg:min-h-0 lg:min-w-0 lg:flex-1"
          >
            {/* Segmented Tab Switcher */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-2.5">
              <div
                className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1"
                role="tablist"
                aria-label={t.app.previewModeAria}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'map'}
                  onClick={() => {
                    setActiveTab('map');
                    trackEvent('switch_stage_tab', { tab: 'map' });
                  }}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    activeTab === 'map'
                      ? 'bg-white text-slate-900 shadow-2xs ring-1 ring-slate-200/80'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <MapIcon className="h-4 w-4 text-emerald-600" />
                  <span>{t.app.tabMap}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'watch'}
                  onClick={() => {
                    setActiveTab('watch');
                    trackEvent('switch_stage_tab', { tab: 'watch' });
                  }}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    activeTab === 'watch'
                      ? 'bg-white text-slate-900 shadow-2xs ring-1 ring-slate-200/80'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Watch className="h-4 w-4 text-[#122C64]" />
                  <span>{t.app.tabWatch}</span>
                </button>
              </div>

              <div className="hidden text-xs text-slate-400 sm:block">
                {activeTab === 'map'
                  ? t.app.mapSubtitle
                  : t.app.watchSubtitle(activeProfile.name)}
              </div>
            </div>

            {/* Stage Canvas */}
            <div
              className={`relative ${
                activeTab === 'map'
                  ? 'h-[360px] shrink-0 sm:h-[420px] lg:h-auto lg:min-h-0 lg:flex-1'
                  : 'lg:h-auto lg:min-h-0 lg:flex-1 lg:overflow-hidden'
              }`}
            >
              {activeTab === 'map' ? (
                <RouteMapView route={route} direction={settings.routeDirection} />
              ) : (
                <WatchPreviewPanel
                  activeProfile={activeProfile}
                  onSelectProfile={handleSelectProfile}
                  orderedPoints={orderedSimpPoints}
                  isNoRoute={route?.isNoRoute}
                  settings={settings}
                  onChangeSettings={handleUpdateSettings}
                  debug={simDebug}
                  onChangeDebug={handleUpdateDebug}
                />
              )}
            </div>
          </section>
        </div>
      </main>

      <MobileStickyBar
        onCopy={() => handleCopyRouteCode('mobile_sticky')}
        copied={copied}
        hasRouteCode={routeCode.length > 0}
        onShare={() => handleShareRoute('mobile_sticky')}
        canShare={Boolean(route)}
        shareCopied={shareCopied}
      />

      <SetupGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />

      {/* Full-Window Drag & Drop Overlay */}
      {windowDragging && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-6 backdrop-blur-[2px]">
          <div className="flex max-w-sm flex-col items-center rounded-2xl border-2 border-dashed border-emerald-500 bg-white px-8 py-7 text-center shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <FileUp className="h-6 w-6" />
            </div>
            <p className="mt-3 text-base font-semibold text-slate-900">
              {t.app.dropTitle}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {t.app.dropSubtitle}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
