import type { Locale } from '../i18n';
import { calcTotalDistanceMeters, parseGpx } from '../lib/gpx-engine';

export interface SampleRouteText {
  name: string;
  description: string;
}

export interface SampleRoute {
  id: string;
  translations: Record<Locale, SampleRouteText>;
  gpxUrl?: string;
  isNoRoute?: boolean;
}

export function resolveSampleAssetUrl(
  relativePath: string,
  baseUrl: string = import.meta.env.BASE_URL || './',
): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const normalizedPath = relativePath.replace(/^\.?\//, '');
  return `${normalizedBase}${normalizedPath}`;
}

const gpxCache = new Map<string, string>();
const distanceCache = new Map<string, number>();

export async function fetchSampleRoutes(): Promise<SampleRoute[]> {
  const res = await fetch(resolveSampleAssetUrl('samples/routes.json'));
  if (!res.ok) {
    throw new Error(`Failed to load sample routes (${res.status})`);
  }
  return (await res.json()) as SampleRoute[];
}

export async function fetchSampleGpx(sample: SampleRoute): Promise<string> {
  if (!sample.gpxUrl || sample.isNoRoute) return '';
  const cached = gpxCache.get(sample.id);
  if (cached !== undefined) return cached;

  const res = await fetch(resolveSampleAssetUrl(sample.gpxUrl));
  if (!res.ok) {
    throw new Error(`Failed to load GPX for ${sample.id} (${res.status})`);
  }
  const gpx = await res.text();
  gpxCache.set(sample.id, gpx);
  distanceCache.set(sample.id, calcTotalDistanceMeters(parseGpx(gpx)));
  return gpx;
}

export function getSampleDistanceMeters(sample: SampleRoute): number | undefined {
  if (!sample.gpxUrl || sample.isNoRoute) return undefined;
  return distanceCache.get(sample.id);
}

export function getLocalizedSampleRoute(sample: SampleRoute, locale: Locale): SampleRouteText {
  return sample.translations[locale] ?? sample.translations.en;
}

export async function downloadSampleGpx(sample: SampleRoute): Promise<void> {
  if (!sample.gpxUrl) return;
  const gpx = await fetchSampleGpx(sample);
  const blob = new Blob([gpx], { type: 'application/gpx+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${sample.id}.gpx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
