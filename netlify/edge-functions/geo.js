// Tells the page which country the visit comes from, so it knows whether to ask before
// analytics (EU, EEA, UK, Switzerland) or not. Only the two-letter country code is kept,
// in a first-party cookie, and only on HTML pages. Runs on Netlify only: in local dev the
// page falls back to the browser's time zone (see src/analytics.js).

export default async (request, context) => {
  const response = await context.next();

  const type = response.headers.get('content-type') || '';
  const country = context.geo?.country?.code;
  if (!type.includes('text/html') || !/^[A-Z]{2}$/.test(country || '')) return response;

  response.headers.append(
    'set-cookie',
    `gotd-geo=${country}; Path=/; Max-Age=86400; SameSite=Lax; Secure`
  );
  return response;
};

export const config = {
  path: '/*',
  excludedPath: [
    '/assets/*',
    '/.netlify/*',
    '/*.js',
    '/*.css',
    '/*.png',
    '/*.svg',
    '/*.ico',
    '/*.webmanifest',
    '/*.woff2',
    '/*.txt',
    '/*.xml',
  ],
};
