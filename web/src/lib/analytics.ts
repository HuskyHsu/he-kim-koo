declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

/**
 * Load Google Analytics 4 (gtag.js) in production builds when VITE_GA_ID is configured.
 */
export function initAnalytics(): void {
  const gaId = import.meta.env.VITE_GA_ID?.trim();
  if (initialized || !import.meta.env.PROD || !gaId) {
    return;
  }
  initialized = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js expects the `arguments` object in dataLayer rather than a rest array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', gaId);
}

/**
 * Send a custom GA4 event if analytics is initialized.
 */
export function trackEvent(name: string, params?: Record<string, unknown>): void {
  window.gtag?.('event', name, params);
}
