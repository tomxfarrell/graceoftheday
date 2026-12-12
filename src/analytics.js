// Google Analytics 4 in Consent Mode v2, asked first only where the law requires it.
//
// - Visitors in the EU, EEA, UK and Switzerland see a banner; gtag.js is not loaded at all,
//   and nothing is stored or sent, until they choose Allow.
// - Everyone else has analytics on by default and can turn it off from "Cookie settings".
// - Ads storage, ad user data and ad personalisation are always denied.
// - The visitor's answer is kept in localStorage on this device only.
// - In development gtag.js is never injected: calls are logged to the console instead.

import { reactive, computed } from 'vue';

const GA_ID = (import.meta.env.VITE_GA_ID || '').trim();
const DEV = import.meta.env.DEV;

export const CONSENT_KEY = 'gotd-analytics-consent';
export const GEO_COOKIE = 'gotd-geo';

// Where visitors must opt in: the EU, the EEA, the UK and Switzerland
export const OPT_IN_COUNTRIES = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT',
  'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO',
  'GB', 'CH',
];

// Time zones outside Europe/* that still belong to opt-in countries
const EUROPEAN_ATLANTIC_ZONES = [
  'Atlantic/Azores',
  'Atlantic/Madeira',
  'Atlantic/Canary',
  'Atlantic/Reykjavik',
  'Atlantic/Faroe',
];

const ADS_DENIED = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};

/** Whether this build has a measurement ID; without one nothing loads and nothing shows. */
export const analyticsAvailable = Boolean(GA_ID);

const readConsent = () => {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
};

const saveConsent = (value) => {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage blocked: the choice holds for this visit only
  }
};

const geoCountry = () => {
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${GEO_COOKIE}=([A-Z]{2})(?:;|$)`));
  return match ? match[1] : null;
};

const inEuropeanTimeZone = () => {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    return zone.startsWith('Europe/') || EUROPEAN_ATLANTIC_ZONES.includes(zone);
  } catch {
    return false;
  }
};

const isConsentRequired = () => {
  if (DEV && new URLSearchParams(location.search).has('eu')) return true;
  const country = geoCountry();
  if (country) return OPT_IN_COUNTRIES.includes(country);
  return inEuropeanTimeZone();
};

const state = reactive({
  consent: null, // 'granted' | 'denied' | null (not asked yet)
  required: false, // whether this visitor must opt in
  reopened: false, // the banner was opened again from Cookie settings
});

let started = false;
let loaded = false;

/** Whether analytics may run now. */
export const analyticsAllowed = computed(
  () =>
    analyticsAvailable &&
    (state.consent === 'granted' || (!state.required && state.consent !== 'denied'))
);

/** Whether the consent banner should be on screen. */
export const bannerVisible = computed(
  () => analyticsAvailable && (state.reopened || (state.required && !state.consent))
);

export const consentState = state;

function gtag() {
  if (DEV) {
    console.info('[analytics]', ...arguments);
    return;
  }
  // gtag.js reads the Arguments object itself, not an array
  window.dataLayer.push(arguments);
}

const loadGtag = () => {
  if (loaded) return;
  loaded = true;

  if (!DEV) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = gtag;
  }

  if (state.consent === 'granted') {
    gtag('consent', 'default', { ...ADS_DENIED, analytics_storage: 'granted' });
  } else {
    // A backstop for anyone Google places in Europe, then on by default elsewhere
    gtag('consent', 'default', {
      ...ADS_DENIED,
      analytics_storage: 'denied',
      region: OPT_IN_COUNTRIES,
    });
    gtag('consent', 'default', { ...ADS_DENIED, analytics_storage: 'granted' });
  }

  gtag('js', new Date());
  gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  if (DEV) {
    console.info('[analytics] Development: gtag.js is not loaded and nothing is sent.');
    return;
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
};

// Removes Google Analytics cookies from this host and every parent domain above it
const deleteGaCookies = () => {
  const names = document.cookie
    .split(';')
    .map((part) => part.split('=')[0].trim())
    .filter((name) => name.startsWith('_ga'));
  if (!names.length) return;

  const parts = location.hostname.split('.');
  const domains = [null];
  for (let i = 0; i < parts.length - 1; i++) {
    const domain = parts.slice(i).join('.');
    domains.push(domain, `.${domain}`);
  }

  const expired = 'Expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0; Path=/';
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; ${expired}${domain ? `; Domain=${domain}` : ''}`;
    }
  }
};

/** Starts analytics once, in the browser. */
export const initAnalytics = () => {
  if (started || typeof window === 'undefined' || !analyticsAvailable) return;
  started = true;
  state.consent = readConsent();
  state.required = isConsentRequired();
  if (analyticsAllowed.value) loadGtag();
};

/** The visitor chose Allow. */
export const grantConsent = () => {
  state.consent = 'granted';
  state.reopened = false;
  saveConsent('granted');
  if (loaded) gtag('consent', 'update', { analytics_storage: 'granted' });
  else loadGtag();
};

/** The visitor chose No thanks, on first visit or later from Cookie settings. */
export const denyConsent = () => {
  state.consent = 'denied';
  state.reopened = false;
  saveConsent('denied');
  if (loaded) gtag('consent', 'update', { analytics_storage: 'denied' });
  deleteGaCookies();
};

/** Opens the banner again, from Cookie settings. */
export const openCookieSettings = () => {
  if (analyticsAvailable) state.reopened = true;
};

/** Closes a reopened banner without changing the choice. */
export const closeCookieSettings = () => {
  state.reopened = false;
};

/**
 * Sends a GA4 event, only if analytics is allowed right now. Events are never queued.
 * Names are converted to GA4's format: "Share Verse" → "share_verse".
 */
export const track = (name, params = {}) => {
  if (!loaded || !analyticsAllowed.value) return;
  const eventName = String(name)
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
  if (eventName) gtag('event', eventName, params);
};
