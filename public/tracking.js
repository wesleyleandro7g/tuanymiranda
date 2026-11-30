/** @typedef {{ads: boolean, measurement: boolean}} Choice */
/** @typedef {{meta: string, ga: string, variant: string, privacyVersion: string}} Settings */

const browser = /** @type {Window & typeof globalThis & {
  dataLayer?: unknown[], fbq?: (...args: unknown[]) => void, _fbq?: (...args: unknown[]) => void,
}} */ (window);

/** @param {string} src */
function loadScript(src) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  script.referrerPolicy = 'no-referrer';
  document.head.append(script);
}

const names = /** @type {const} */ ({
  page: ['PageView', 'page_view'],
  view: ['ViewContent', 'view_content'],
  contact: ['Contact', 'contact'],
});

/** @param {Settings} settings @param {URL} landingUrl */
export function setupTracking(settings, landingUrl) {
  const dialog = /** @type {HTMLDialogElement | null} */ (document.querySelector('#privacy-options'));
  const key = 'tuany-privacy-' + settings.privacyVersion;
  /** @type {Choice} */
  let choice = { ads: false, measurement: false };
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) || '{}');
    choice = { ads: saved.ads === true, measurement: saved.measurement === true };
  } catch { /* O contato continua disponível com a medição desativada. */ }

  const cleanUrl = landingUrl.origin + landingUrl.pathname;
  const seen = new Set();
  let metaLoaded = false;
  let gaLoaded = false;
  let offerStarted = false;
  let offerVisible = false;

  /** @param {...unknown} args */
  function gtag(...args) {
    // O Google consome um objeto Arguments na fila do gtag.
    browser.dataLayer?.push(arguments);
  }

  /** @param {keyof typeof names} event */
  function event(event) {
    const [meta, ga] = names[event];
    if (choice.ads && metaLoaded && (event === 'contact' || !seen.has('meta:' + event))) {
      seen.add('meta:' + event);
      browser.fbq?.('track', meta, { campaign_variant: settings.variant });
    }
    if (choice.measurement && gaLoaded && (event === 'contact' || !seen.has('ga:' + event))) {
      seen.add('ga:' + event);
      gtag('event', ga, { page_location: cleanUrl, campaign_variant: settings.variant });
    }
  }

  function boot() {
    if (!choice.ads && !choice.measurement) return;
    // As tags não precisam dos parâmetros brutos nem de fragmentos da URL.
    if (location.search || location.hash) history.replaceState(history.state, '', landingUrl.pathname);
    if (choice.ads && settings.meta && !metaLoaded) {
      /** @param {...unknown} args */
      const queue = function (...args) {
        if (queue.callMethod) queue.callMethod(...args);
        else queue.queue.push(args);
      };
      queue.callMethod = /** @type {((...args: unknown[]) => void) | undefined} */ (undefined);
      queue.push = queue;
      queue.loaded = true;
      queue.version = '2.0';
      queue.queue = /** @type {unknown[][]} */ ([]);
      browser.fbq = browser._fbq = queue;
      browser.fbq?.('set', 'autoConfig', false, settings.meta);
      browser.fbq?.('init', settings.meta);
      metaLoaded = true;
      loadScript('https://connect.facebook.net/pt_BR/fbevents.js');
    }
    if (choice.measurement && settings.ga && !gaLoaded) {
      browser.dataLayer = browser.dataLayer || [];
      gtag('js', new Date());
      gtag('consent', 'default', {
        analytics_storage: 'granted', ad_storage: 'denied',
        ad_user_data: 'denied', ad_personalization: 'denied',
      });
      gtag('config', settings.ga, {
        send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
        page_location: cleanUrl, page_referrer: '', cookie_domain: 'none',
      });
      gaLoaded = true;
      loadScript('https://www.googletagmanager.com/gtag/js?id=' + settings.ga);
    }
    event('page');
    if (offerVisible) event('view');
    if (offerStarted) return;
    offerStarted = true;
    const offer = document.querySelector('.hero-copy');
    if (offer && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          offerVisible = true;
          event('view');
          observer.disconnect();
        }
      }, { threshold: 0.25 });
      observer.observe(offer);
    } else {
      offerVisible = true;
      event('view');
    }
  }

  if (dialog && typeof dialog.showModal === 'function') {
    const ads = /** @type {HTMLInputElement | null} */ (dialog.querySelector('[name="ads"]'));
    const measurement = /** @type {HTMLInputElement | null} */ (dialog.querySelector('[name="measurement"]'));
    document.querySelectorAll('[data-privacy-open]').forEach(element => {
      element.removeAttribute('hidden');
      element.addEventListener('click', () => {
        if (ads) ads.checked = choice.ads;
        if (measurement) measurement.checked = choice.measurement;
        dialog.returnValue = '';
        dialog.showModal();
      });
    });
    dialog.addEventListener('close', () => {
      if (!['reject', 'save'].includes(dialog.returnValue)) return;
      const saved = dialog.returnValue === 'save';
      const next = { ads: saved && Boolean(ads?.checked), measurement: saved && Boolean(measurement?.checked) };
      if (metaLoaded && choice.ads !== next.ads) browser.fbq?.('consent', next.ads ? 'grant' : 'revoke');
      if (gaLoaded && choice.measurement !== next.measurement) {
        Reflect.set(browser, 'ga-disable-' + settings.ga, !next.measurement);
        gtag('consent', 'update', { analytics_storage: next.measurement ? 'granted' : 'denied' });
      }
      const revoke = (choice.ads && !next.ads) || (choice.measurement && !next.measurement);
      choice = next;
      if (revoke) {
        const parts = location.hostname.split('.');
        for (const cookie of document.cookie.split(';')) {
          const name = cookie.split('=')[0].trim();
          if ((!choice.ads && /^_(fbp|fbc)$/.test(name)) || (!choice.measurement && /^_ga(?:_|$)/.test(name))) {
            document.cookie = name + '=; Max-Age=0; Path=/';
            for (let i = 0; i < parts.length - 1; i++) {
              document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + parts.slice(i).join('.');
            }
          }
        }
      }
      try {
        sessionStorage.setItem(key, JSON.stringify(choice));
      } catch { /* Aplica a escolha apenas à página atual. */ }
      boot();
    });
  }
  boot();
  return { event };
}
