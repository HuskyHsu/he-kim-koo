import type { Locale } from '../i18n';
import type { RouteData } from '../types/route';

/**
 * Encodes an ASCII Google Polyline string into URL-safe Base64url
 * (A-Z, a-z, 0-9, '-', '_'), avoiding characters like ?, &, =, \, [, ], etc.
 */
export function encodePolylineForUrl(polyline: string): string {
  const base64 = btoa(polyline);
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Decodes a URL-safe Base64url string back into a Google Polyline string.
 * Returns null if the input is not valid Base64url.
 */
export function decodePolylineFromUrl(encoded: string): string | null {
  const trimmed = encoded.trim();
  if (!trimmed || !/^[A-Za-z0-9_-]+$/.test(trimmed)) {
    return null;
  }
  const base64 = trimmed.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (base64.length % 4)) % 4;
  try {
    return atob(base64 + '='.repeat(padLen));
  } catch {
    return null;
  }
}

export type SharedRouteTarget =
  | { type: 'sample'; sampleId: string; direction: 0 | 1 }
  | { type: 'polyline'; polyline: string; name?: string };

export function parseShareParams(search: string): SharedRouteTarget | null {
  const params = new URLSearchParams(search);
  const polyParam = params.get('p');
  if (polyParam) {
    const polyline = decodePolylineFromUrl(polyParam);
    if (!polyline) return null;
    const name = params.get('name')?.trim() || undefined;
    return { type: 'polyline', polyline, name };
  }

  const routeParam = params.get('route')?.trim();
  if (routeParam) {
    const direction: 0 | 1 = params.get('dir') === '1' ? 1 : 0;
    return { type: 'sample', sampleId: routeParam, direction };
  }

  return null;
}

export function buildShareUrl(options: {
  currentHref: string;
  locale: Locale;
  route: RouteData;
  routeCode: string;
  direction: 0 | 1;
}): string {
  const url = new URL(options.currentHref);
  const params = new URLSearchParams();

  if (options.locale !== 'en') {
    params.set('lang', options.locale);
  }

  if (options.route.source === 'sample' || options.route.isNoRoute) {
    const sampleId = options.route.id.replace(/^sample-/, '');
    params.set('route', sampleId);
    if (!options.route.isNoRoute && options.direction === 1) {
      params.set('dir', '1');
    }
  } else if (options.routeCode) {
    params.set('p', encodePolylineForUrl(options.routeCode));
    if (options.route.source === 'gpx' && options.route.name.trim()) {
      params.set('name', options.route.name.trim());
    }
  }

  url.search = params.toString();
  return url.toString();
}
