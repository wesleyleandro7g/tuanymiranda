import { landingPath, messages } from './config.js';

/** @typedef {ReturnType<typeof import('./config.js').loadConfig>} Config */

/** @param {string} value */
function escape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

const paths = {
  sparkle: '<path d="M12 2c.7 6 4 9.3 10 10-6 .7-9.3 4-10 10-.7-6-4-9.3-10-10 6-.7 9.3-4 10-10Z"/>',
  pin: '<path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  petal: '<path d="M5 19c-2-7 3-13 14-14 0 10-5 15-12 15m-3 1L15 10"/>',
  lipstick: '<path d="M8 16V7l6-4v13m-7 0h8v5H7zM8 11h6"/>',
  hanger: '<path d="M10 6a2 2 0 1 1 3.2 1.6c-.8.7-1.2 1.3-1.2 2.4m0 0 9 6v2H3v-2l9-6Z"/>',
  portrait: '<rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M7.5 18a4.5 4.5 0 0 1 9 0"/>',
};

/** @param {keyof typeof paths} name */
function icon(name) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">' + paths[name] + '</svg>';
}

const benefits = /** @type {const} */ ([
  ['petal', 'Beleza natural', 'Descubra as cores que favorecem a harmonia e a luminosidade do seu rosto.'],
  ['lipstick', 'Maquiagem mais harmônica', 'Saiba quais tons de batom, blush e maquiagem mais valorizam você.'],
  ['hanger', 'Mais segurança ao se vestir', 'Escolha roupas e acessórios com mais confiança.'],
  ['portrait', 'Uma imagem mais harmoniosa', 'Encontre combinações que favorecem sua aparência pessoalmente e nas fotografias.'],
]);

/** @param {Config} config @param {string} origin @param {string} body @param {boolean} [privacy] */
function layout(config, origin, body, privacy = false) {
  const pageTitle = privacy ? 'Política de Privacidade | ' + config.brandName : messages.title;
  const canonical = escape(origin + (privacy ? '/privacidade' : landingPath));
  return `<!doctype html>
<html lang="${config.locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#fff5e9">
  <title>${pageTitle}</title>
  <link rel="canonical" href="${canonical}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/site.css">
  ${privacy ? '' : `
  <meta name="description" content="${messages.description}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="${config.brandName}">
  <meta property="og:title" content="${messages.socialTitle}">
  <meta property="og:description" content="${messages.socialDescription}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${escape(origin)}/media/social.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Campanha de coloração pessoal de Tuany Marques Miranda, com retrato e flores em tons marfim.">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" href="/fonts/cormorant.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/cormorant-italic.woff2" as="font" type="font/woff2" crossorigin>
  <script src="/site.js" type="module"></script>`}
</head>
<body>
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <header class="masthead"${privacy ? '' : ' data-hero-header'}>
    <div class="masthead-inner">
      <div class="wordmark">
        <span class="wordmark-name">${config.brandName}</span>
        <span class="eyebrow">Consultoria de imagem e estilo</span>
      </div>
    </div>
  </header>
  ${body}
</body>
</html>`;
}

/** @param {Config} config @param {string} origin */
export function landingPage(config, origin) {
  const tracking = Boolean(config.gaId || config.metaPixelId);
  const photo = config.heroImage === 'hero';
  const city = config.city + ' – ' + config.state;
  const cta = escape(config.ctaText);
  const contactButton = (/** @type {string} */ tone) =>
    `<a class="button button-${tone}" href="https://wa.me/${config.contact.slice(1)}" rel="noreferrer" data-contact>${cta} ${icon('arrow')}</a>`;
  const portrait = photo
    ? `<img src="/media/hero-360.webp" srcset="/media/hero-360.webp 360w, /media/hero-640.webp 640w, /media/hero-900.webp 900w" sizes="(min-width: 1024px) 440px, (min-width: 700px) 42vw, calc(100vw - 66px)" width="900" height="900" alt="Retrato editorial com flores marfim e luz dourada" fetchpriority="high">`
    : `<img src="/media/guarda-roupa-320.webp" srcset="/media/guarda-roupa-320.webp 320w, /media/guarda-roupa-600.webp 600w" sizes="(min-width: 1024px) 440px, (min-width: 700px) 42vw, 75vw" width="600" height="600" alt="Roupas em tons marfim, bege e vinho em cabides dourados" fetchpriority="high">`;
  const settings = escape(JSON.stringify({
    meta: config.metaPixelId, ga: config.gaId, variant: config.variant,
    privacyVersion: config.privacyVersion,
  }));
  return layout(config, origin, `
  <main id="conteudo" data-settings="${settings}">
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero-layout">
        <div class="hero-copy">
          <p class="eyebrow location-eyebrow"><span class="gold-rule"></span> <span>Coloração pessoal</span></p>
          <h1 id="hero-title">${config.headline ? escape(config.headline) : config.headlineMarkup}</h1>
          <p class="hero-description">Saiba quais cores de roupas, maquiagens, cabelos e acessórios valorizam a sua beleza natural e deixam você ainda mais bonita, sem esforço.</p>
          <p class="local-info">${icon('pin')} Atendimento presencial em ${city}.</p>
          ${config.eventDate || config.eventLocation ? `<p class="event-info">${[config.eventDate, config.eventLocation].filter(Boolean).map(escape).join(' · ')}</p>` : ''}
          ${contactButton('primary')}
        </div>

        <figure class="hero-photo">
          <div class="hero-frame">${portrait}</div>
          <div class="palette" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
        </figure>
      </div>
    </section>

    <section class="comparison section" aria-labelledby="comparison-title">
      <div class="container editorial-grid">
        <div class="section-copy" data-reveal>
          <p class="eyebrow"><span class="gold-rule"></span> A cor perto do rosto</p>
          <h2 id="comparison-title">As cores certas fazem <em>toda a diferença.</em></h2>
          <p>As cores que você usa próximas ao rosto podem influenciar a percepção de luminosidade, harmonia e beleza da sua imagem.</p>
          <blockquote>O segredo não é mudar a sua beleza. <em>É saber valorizá-la.</em></blockquote>
        </div>
        <div>
          <div class="portraits">
            <figure data-reveal>
              <div class="portrait-frame"><img src="/media/batom-vinho.webp" width="240" height="309" alt="Retrato da modelo com batom vinho escuro" loading="lazy" decoding="async"></div>
              <figcaption><span class="tone tone-wine"></span> Cores menos favoráveis</figcaption>
            </figure>
            <figure data-reveal="after">
              <div class="portrait-frame"><img src="/media/batom-coral.webp" width="240" height="309" alt="Retrato da mesma modelo com batom coral" loading="lazy" decoding="async"></div>
              <figcaption><span class="tone tone-coral"></span> Cores que valorizam você</figcaption>
            </figure>
          </div>
          <p class="photo-note">Demonstração ilustrativa de harmonia com tons de batom.</p>
        </div>
      </div>
    </section>

    <section class="benefits section" aria-labelledby="benefits-title">
      <div class="container benefits-layout">
        <div class="benefits-intro" data-reveal>
          <h2 id="benefits-title">Mais beleza.<br><em>Menos esforço.</em></h2>
          <img src="/media/guarda-roupa-320.webp" srcset="/media/guarda-roupa-320.webp 320w, /media/guarda-roupa-600.webp 600w" sizes="(min-width: 850px) 275px, (min-width: 640px) 32vw, calc(100vw - 48px)" width="600" height="600" alt="Peças de renda clara e tecidos em tons champanhe e vinho" loading="lazy" decoding="async">
        </div>
        <ul class="benefits-list">
          ${benefits.map(([symbol, title, text]) => `<li data-reveal>${icon(symbol)}<h3>${title}</h3><p>${text}</p></li>`).join('')}
        </ul>
      </div>
    </section>

    <section class="about section" aria-labelledby="about-title">
      <div class="container about-layout">
        <figure class="consultant-photo" data-reveal>
          <img src="/media/tuany-280.webp" srcset="/media/tuany-280.webp 280w, /media/tuany-360.webp 360w" sizes="(min-width: 768px) 296px, 70vw" width="360" height="510" alt="Tuany Marques Miranda sorrindo, com blazer branco" loading="lazy" decoding="async">
        </figure>
        <div class="section-copy" data-reveal="after">
          <p class="eyebrow"><span class="gold-rule"></span> Sua consultora</p>
          <h2 id="about-title">Quem vai ajudar você a <em>descobrir suas cores?</em></h2>
          <p>Acredito que a verdadeira beleza está em descobrir o que valoriza a sua essência.</p>
          <p>Por meio da consultoria de imagem e da coloração pessoal, ajudo mulheres a construírem uma imagem mais harmônica, feminina e alinhada com quem elas são.</p>
          <div class="signature"><span>${config.brandName}</span><small class="eyebrow">Consultora de imagem e estilo</small></div>
        </div>
      </div>
    </section>

    <section class="closing section" aria-labelledby="closing-title">
      <div class="container" data-reveal>
        <div class="closing-ornament">${icon('sparkle')}</div>
        <h2 id="closing-title">A sua beleza merece <em>ser valorizada.</em></h2>
        <p>Descubra as cores que mais favorecem você e transforme a maneira como enxerga sua própria beleza.</p>
        ${contactButton('light')}
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-layout">
      <div class="wordmark" data-reveal>
        <span class="wordmark-name">${config.brandName}</span>
        <span class="eyebrow">Consultoria de imagem e estilo</span>
      </div>
      <p>Porteirinha – Minas Gerais</p>
      <div class="footer-links">
        <a href="${escape(config.privacyUrl)}">Política de Privacidade</a>
        <a href="${config.instagramUrl}" target="_blank" rel="noopener noreferrer">@tuanymarquesmiranda</a>
        ${tracking ? '<button type="button" data-privacy-open hidden>Preferências de privacidade</button>' : ''}
      </div>
    </div>
  </footer>
  ${tracking ? `<dialog id="privacy-options" aria-labelledby="privacy-title">
    <form method="dialog">
      <h2 id="privacy-title">Preferências de privacidade</h2>
      <p>Você pode escolher como medimos o uso da página. Sua escolha é opcional e o contato pelo WhatsApp continua disponível.</p>
      ${config.gaId ? '<label><input type="checkbox" name="measurement"> Medição de visitas e cliques com Google Analytics</label>' : ''}
      ${config.metaPixelId ? '<label><input type="checkbox" name="ads"> Medição de anúncios da Meta</label>' : ''}
      <a href="${escape(config.privacyUrl)}">Política de Privacidade</a>
      <div class="privacy-actions"><button class="button button-outline" value="reject">Recusar opcionais</button><button class="button button-primary" value="save">Salvar preferências</button></div>
    </form>
  </dialog>` : ''}`);
}

/** @param {Config} config @param {string} origin */
export function privacyPage(config, origin) {
  return layout(config, origin, `<main class="policy section container" id="conteudo">
    <a href="${landingPath}">Voltar para Coloração Pessoal</a>
    <h1>Política de Privacidade</h1>
    <p>Versão ${escape(config.privacyVersion)} · ${config.brandName}</p>
    <h2>Dados coletados e finalidade</h2>
    <p>Ao tocar em um botão de contato, você abre o WhatsApp. Se enviar uma mensagem, a equipe da Tuany usa as informações que você compartilha na conversa para responder sobre o teste de coloração pessoal.</p>
    ${config.gaId || config.metaPixelId ? `<h2>Medição opcional</h2>
    <p>Você pode alterar sua escolha em “Preferências de privacidade” na página da campanha. O botão de contato funciona independentemente da escolha.</p>
    ${config.gaId ? '<p>Se você autorizar a medição, o Google Analytics pode usar cookies e receber informações sobre visitas e cliques de contato.</p>' : ''}
    ${config.metaPixelId ? '<p>Se você autorizar a medição de anúncios, o Pixel da Meta pode usar cookies e receber informações sobre visitas e cliques de contato.</p>' : ''}` : ''}
    <h2>Seus direitos</h2>
    <p>Você pode solicitar acesso, correção, informações sobre o uso dos seus dados ou exclusão pelo canal de privacidade.</p>
    <a href="${escape(config.privacyContact)}" rel="noopener noreferrer">Entrar em contato sobre meus dados</a>
  </main>`, true);
}
