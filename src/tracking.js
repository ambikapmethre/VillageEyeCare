/*
 * Third-party integrations found on the live homepage (villageeyecare.net):
 *   - Google Tag Manager:   GTM-W367ZX3, GTM-MQP39NHK
 *     (GA4 G-S3PRW7R2KJ / G-7SEW14LHYS, Meta Pixel and Google call tracking are
 *      loaded on the live site; in production they should keep coming from
 *      these GTM containers / the existing WordPress plugins)
 *   - tawk.to live chat:    58865b8b8f538671f47cd1be/default
 *
 * They are OFF by default so that local development does not send test traffic
 * to the practice's analytics. Set VITE_ENABLE_TRACKING=true in .env.production
 * when this page replaces the live homepage.
 */
const GTM_IDS = ['GTM-W367ZX3', 'GTM-MQP39NHK'];
const TAWK_SRC = 'https://embed.tawk.to/58865b8b8f538671f47cd1be/default';

function loadGtm(id) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  document.head.appendChild(s);
}

function loadTawk() {
  window.Tawk_API = window.Tawk_API || {};
  window.Tawk_LoadStart = new Date();
  const s = document.createElement('script');
  s.async = true;
  s.src = TAWK_SRC;
  s.charset = 'UTF-8';
  s.setAttribute('crossorigin', '*');
  document.body.appendChild(s);
}

export function initTracking() {
  if (import.meta.env.VITE_ENABLE_TRACKING !== 'true') return;
  GTM_IDS.forEach(loadGtm);
  loadTawk();
}
