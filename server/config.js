import { normalizePhone } from './phone.js';

export const landingPath = '/';

const variants = {
  default: 'Descubra as cores que <em>realçam a sua beleza.</em>',
  a: 'Descubra como ficar ainda mais bonita, <em>sem esforço.</em>',
  b: 'As cores certas podem transformar a maneira como você <em>aparece nas fotos.</em>',
  c: 'Você já descobriu quais cores mais <em>valorizam a sua beleza?</em>',
  d: 'Sua beleza ganha destaque quando você <em>conhece suas cores.</em>',
};

const campaign = {
  brandName: 'Tuany Marques Miranda',
  serviceName: 'Teste de Coloração Pessoal',
  city: 'Porteirinha',
  state: 'MG',
  locale: 'pt-BR',
  instagramUrl: 'https://www.instagram.com/tuanymarquesmiranda/',
  ctaText: 'Conversar pelo WhatsApp',
  contact: '5538998739798',
};

/** @param {string | undefined} input */
function httpsUrl(input) {
  if (!input) return '';
  const url = new URL(input);
  if (url.protocol !== 'https:' || url.username || url.password) throw new Error('Configure uma URL HTTPS válida.');
  return url.href;
}

/** @param {string | undefined} input @param {number} fallback @param {number} min @param {number} max */
function integer(input, fallback, min, max) {
  const number = input ? Number(input) : fallback;
  if (!Number.isInteger(number) || number < min || number > max) throw new Error('Configuração numérica inválida.');
  return number;
}

/** @param {NodeJS.ProcessEnv} [env] */
export function loadConfig(env = process.env) {
  const production = env.NODE_ENV === 'production';
  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL;
  const siteUrl = httpsUrl(env.SITE_URL || (vercelHost ? 'https://' + vercelHost : ''));
  const siteOrigin = siteUrl ? new URL(siteUrl).origin : '';
  const privacyContact = httpsUrl(env.PRIVACY_CONTACT_URL);
  if (production && (!siteOrigin || (!privacyContact && !vercelHost))) {
    throw new Error('Em produção, configure SITE_URL e PRIVACY_CONTACT_URL.');
  }
  const contact = normalizePhone(env.CONTACT_WHATSAPP || campaign.contact);
  if (!contact) throw new Error('Configure CONTACT_WHATSAPP com um número brasileiro válido.');

  const variant = Object.keys(variants).find(key => key === env.CAMPAIGN_VARIANT) || 'default';
  const heroImage = env.CAMPAIGN_IMAGE === 'wardrobe' ? 'guarda-roupa' : 'hero';
  const metaPixelId = /^\d{5,25}$/.test(env.META_PIXEL_ID || '') ? env.META_PIXEL_ID || '' : '';
  const gaId = /^G-[A-Z0-9]{5,15}$/.test(env.GA4_ID || '') ? env.GA4_ID || '' : '';
  const enableMeta = env.ENABLE_META === 'true' && !!metaPixelId;
  const privacyVersion = env.PRIVACY_NOTICE_VERSION || '2';

  return {
    ...campaign,
    production,
    siteOrigin,
    host: env.HOST || '127.0.0.1',
    port: integer(env.PORT, 3000, 0, 65535),
    privacyContact: privacyContact || campaign.instagramUrl,
    privacyUrl: httpsUrl(env.PRIVACY_POLICY_URL) || '/privacidade',
    privacyVersion,
    contact,
    variant,
    headline: env.CAMPAIGN_HEADLINE || '',
    headlineMarkup: variants[/** @type {keyof typeof variants} */ (variant)],
    heroImage,
    ctaText: env.CAMPAIGN_CTA || campaign.ctaText,
    eventDate: env.EVENT_DATE || '',
    eventLocation: env.EVENT_LOCATION || '',
    metaPixelId: enableMeta ? metaPixelId : '',
    gaId,
  };
}

export const messages = {
  title: 'Teste de Coloração Pessoal em Porteirinha | Tuany Marques Miranda',
  description: 'Descubra as cores que valorizam sua beleza natural com o teste de coloração pessoal de Tuany Marques Miranda, em Porteirinha – MG.',
  socialTitle: 'Descubra as cores que realçam a sua beleza',
  socialDescription: 'Conheça o teste de coloração pessoal e descubra quais cores mais valorizam você.',
};
