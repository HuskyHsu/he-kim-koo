import type { Locale } from '../i18n';

export function getGarminStoreUrl(locale: Locale): string | null {
  const appId = import.meta.env.VITE_GARMIN_STORE_APP_ID?.trim();
  if (!appId) return null;
  const storeLocale = locale === 'zh-TW' ? 'zh-TW' : 'en-US';
  return `https://apps.garmin.com/${storeLocale}/apps/${encodeURIComponent(appId)}`;
}
