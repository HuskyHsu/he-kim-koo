import { describe, expect, it } from 'vitest';
import {
  buildShareUrl,
  decodePolylineFromUrl,
  encodePolylineForUrl,
  parseShareParams,
} from './route-share';
import { decodeGooglePolyline, encodeGooglePolyline } from './gpx-engine';
import type { RouteData } from '../types/route';

describe('route-share URL encoding & parsing', () => {
  it('roundtrips Google Polylines containing URL-unsafe symbols via Base64url', () => {
    const points = [
      { lat: 25.06041, lon: 121.52908 },
      { lat: 25.05254, lon: 121.52702 },
      { lat: 25.05644, lon: 121.53365 },
      { lat: -33.8688, lon: 151.2093 },
    ];
    const polyline = encodeGooglePolyline(points);
    const urlSafe = encodePolylineForUrl(polyline);

    expect(urlSafe).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(decodePolylineFromUrl(urlSafe)).toBe(polyline);

    const decoded = decodeGooglePolyline(decodePolylineFromUrl(urlSafe)!);
    expect(decoded.length).toBe(points.length);
  });

  it('rejects invalid Base64url strings safely', () => {
    expect(decodePolylineFromUrl('')).toBeNull();
    expect(decodePolylineFromUrl('not valid!@#')).toBeNull();
  });

  it('builds and parses share URL for preset sample routes', () => {
    const sampleRoute: RouteData = {
      id: 'sample-taipei-dino',
      name: 'Taipei Dino',
      source: 'sample',
      origPoints: [],
      simpPoints: [],
      distanceMeters: 3800,
    };

    const urlForward = buildShareUrl({
      currentHref: 'https://huskyhsu.github.io/he-kim-koo/',
      locale: 'en',
      route: sampleRoute,
      routeCode: 'abc',
      direction: 0,
    });
    expect(urlForward).toBe('https://huskyhsu.github.io/he-kim-koo/?route=taipei-dino');
    expect(parseShareParams(new URL(urlForward).search)).toEqual({
      type: 'sample',
      sampleId: 'taipei-dino',
      direction: 0,
    });

    const urlReverseZh = buildShareUrl({
      currentHref: 'https://huskyhsu.github.io/he-kim-koo/?lang=zh-TW',
      locale: 'zh-TW',
      route: sampleRoute,
      routeCode: 'abc',
      direction: 1,
    });
    const parsedUrl = new URL(urlReverseZh);
    expect(parsedUrl.searchParams.get('lang')).toBe('zh-TW');
    expect(parseShareParams(parsedUrl.search)).toEqual({
      type: 'sample',
      sampleId: 'taipei-dino',
      direction: 1,
    });
  });

  it('builds and parses share URL for uploaded GPX using Base64url polyline', () => {
    const gpxRoute: RouteData = {
      id: 'gpx-123',
      name: 'Morning Run',
      source: 'gpx',
      origPoints: [],
      simpPoints: [],
      distanceMeters: 5000,
    };
    const rawCode = '_p~iF~ps|U_ulLnnqC_mqNvxq`@?&=+#/';

    const shareUrl = buildShareUrl({
      currentHref: 'https://huskyhsu.github.io/he-kim-koo/',
      locale: 'zh-TW',
      route: gpxRoute,
      routeCode: rawCode,
      direction: 0,
    });

    const parsedUrl = new URL(shareUrl);
    expect(parsedUrl.searchParams.get('lang')).toBe('zh-TW');
    expect(parsedUrl.searchParams.get('route')).toBeNull();
    expect(parsedUrl.searchParams.get('p')).toMatch(/^[A-Za-z0-9_-]+$/);

    expect(parseShareParams(parsedUrl.search)).toEqual({
      type: 'polyline',
      polyline: rawCode,
      name: 'Morning Run',
    });
  });
});
