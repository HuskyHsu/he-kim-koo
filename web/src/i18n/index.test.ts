import { describe, expect, it } from 'vitest';
import { LOCALE_OPTIONS, buildSearchWithLocale, parseLocaleFromSearch } from './index';
import {
  getLocalizedSampleRoute,
  resolveSampleAssetUrl,
  type SampleRoute,
} from '../data/sampleRoutes';
import { calcTotalDistanceMeters, parseGpx } from '../lib/gpx-engine';
import routesJson from '../../public/samples/routes.json';
import taipeiDinoGpx from '../../public/samples/taipei-dino.gpx?raw';

const sampleRoutesJson = routesJson as SampleRoute[];

describe('i18n query string handling', () => {
  it('defaults to en when lang query param is missing or unknown', () => {
    expect(parseLocaleFromSearch('')).toBe('en');
    expect(parseLocaleFromSearch('?foo=bar')).toBe('en');
    expect(parseLocaleFromSearch('?lang=ja')).toBe('en');
    expect(parseLocaleFromSearch('?lang=en')).toBe('en');
  });

  it('selects zh-TW when query string has lang=zh-TW (case-insensitive)', () => {
    expect(parseLocaleFromSearch('?lang=zh-TW')).toBe('zh-TW');
    expect(parseLocaleFromSearch('?foo=1&lang=zh-tw')).toBe('zh-TW');
    expect(parseLocaleFromSearch('?lang=%20zh-TW%20')).toBe('zh-TW');
  });

  it('updates query string cleanly while preserving unrelated params', () => {
    expect(buildSearchWithLocale('', 'zh-TW')).toBe('?lang=zh-TW');
    expect(buildSearchWithLocale('?foo=1', 'zh-TW')).toBe('?foo=1&lang=zh-TW');
    expect(buildSearchWithLocale('?foo=1&lang=zh-TW', 'en')).toBe('?foo=1');
    expect(buildSearchWithLocale('?lang=zh-TW', 'en')).toBe('');
  });

  it('provides translations for all sample routes across all supported locales', () => {
    expect(sampleRoutesJson.length).toBeGreaterThan(0);
    for (const sample of sampleRoutesJson) {
      for (const option of LOCALE_OPTIONS) {
        const localized = getLocalizedSampleRoute(sample, option.id);
        expect(localized.name.trim().length).toBeGreaterThan(0);
        expect(localized.description.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('provides valid GPX track points for taipei-dino.gpx', () => {
    const points = parseGpx(taipeiDinoGpx);
    expect(points.length).toBeGreaterThan(100);
    expect(calcTotalDistanceMeters(points)).toBeGreaterThan(3000);
  });

  it('resolves sample asset URLs with Vite BASE_URL', () => {
    expect(resolveSampleAssetUrl('samples/routes.json', './')).toBe('./samples/routes.json');
    expect(resolveSampleAssetUrl('./samples/taipei-dino.gpx', '/he-kim-koo/')).toBe(
      '/he-kim-koo/samples/taipei-dino.gpx',
    );
    expect(resolveSampleAssetUrl('samples/routes.json', '/he-kim-koo')).toBe(
      '/he-kim-koo/samples/routes.json',
    );
  });
});
