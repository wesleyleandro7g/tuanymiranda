import { createServer } from 'node:http';
import { readdirSync, readFileSync } from 'node:fs';
import { extname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { landingPath, loadConfig } from './config.js';
import { landingPage, privacyPage } from './pages.js';

/** @typedef {import('node:http').IncomingMessage} Request */
/** @typedef {import('node:http').ServerResponse} Response */

const types = {
  '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.txt': 'text/plain; charset=utf-8',
};
const htmlType = 'text/html; charset=utf-8';
const publicDir = fileURLToPath(new URL('../public/', import.meta.url));
const legacyLandingPaths = ['/coloracao-pessoal', '/coloracao-pessoal/'];

/** @param {Request} request @param {Response} response @param {number} status @param {string} type @param {string | Buffer} data @param {string} [cache] @param {Buffer} [gzip] */
function respond(request, response, status, type, data, cache = 'no-store', gzip) {
  const canGzip = /(?:^|,)\s*gzip\s*(?:,|$)/i.test(request.headers['accept-encoding'] || '');
  const payload = canGzip && gzip ? gzip : data;
  response.setHeader('Content-Type', type);
  response.setHeader('Cache-Control', cache);
  response.setHeader('Content-Length', Buffer.byteLength(payload));
  if (gzip) response.setHeader('Vary', 'Accept-Encoding');
  if (payload === gzip) response.setHeader('Content-Encoding', 'gzip');
  response.writeHead(status);
  response.end(request.method === 'HEAD' ? undefined : payload);
}

function loadAsset(/** @type {string} */ filename) {
  const buffer = readFileSync(filename);
  const extension = /** @type {keyof typeof types} */ (extname(filename));
  const type = types[extension] || 'application/octet-stream';
  return { type, buffer, gzip: /text\/|svg/.test(type) ? gzipSync(buffer) : undefined };
}

/** @param {ReturnType<typeof loadConfig>} [config] */
export function createRequestHandler(config = loadConfig()) {
  const staticFiles = new Map(
    readdirSync(publicDir, { recursive: true, withFileTypes: true })
      .filter(entry => entry.isFile())
      .map(entry => {
        const filename = entry.parentPath + '/' + entry.name;
        const path = '/' + relative(publicDir, filename).replaceAll('\\', '/');
        return [path, loadAsset(filename)];
      }),
  );
  const plainText = 'text/plain; charset=utf-8';

  /** @param {Request} request @param {Response} response */
  function handle(request, response) {
    const local = 'http://' + (request.headers.host || 'localhost');
    const origin = config.siteOrigin || new URL(local).origin;
    const url = new URL(request.url || '/', origin);
    if (url.origin !== origin) return respond(request, response, 400, plainText, 'Solicitação inválida.');
    const path = url.pathname;
    const readable = request.method === 'GET' || request.method === 'HEAD';

    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('X-Frame-Options', 'DENY');
    response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    const scripts = [
      "'self'",
      config.metaPixelId ? 'https://connect.facebook.net' : '',
      config.gaId ? 'https://www.googletagmanager.com' : '',
    ].filter(Boolean).join(' ');
    const trackingHosts = [
      config.metaPixelId ? 'https://www.facebook.com' : '',
      config.gaId ? 'https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com' : '',
    ].filter(Boolean).join(' ');
    response.setHeader('Content-Security-Policy',
      "default-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'; font-src 'self'; style-src 'self'; " +
      'script-src ' + scripts + "; connect-src 'self' " + trackingHosts + "; img-src 'self' " + trackingHosts + ';');
    if (config.production) response.setHeader('Strict-Transport-Security', 'max-age=31536000');

    if (readable && legacyLandingPaths.includes(path)) {
      response.writeHead(301, { Location: landingPath + url.search, 'Cache-Control': 'no-store' });
      response.end();
      return;
    }
    if (readable && [landingPath, '/privacidade'].includes(path)) {
      const html = path === '/privacidade' ? privacyPage(config, origin) : landingPage(config, origin);
      respond(request, response, 200, htmlType, html, 'no-store', gzipSync(html));
      return;
    }
    if (readable && path === '/robots.txt') {
      respond(request, response, 200, 'text/plain; charset=utf-8', 'User-agent: *\nDisallow: /api/\n', 'public, max-age=3600');
      return;
    }
    const storedAsset = staticFiles.get(path);
    const asset = storedAsset && (config.production ? storedAsset : loadAsset(publicDir + path));
    if (readable && asset) {
      respond(request, response, 200, asset.type, asset.buffer, config.production ? 'public, max-age=86400' : 'no-cache', asset.gzip);
      return;
    }
    respond(request, response, 404, plainText, 'Página não encontrada.');
  }

  /** @type {import('node:http').RequestListener} */
  const requestListener = (request, response) => {
    try {
      handle(request, response);
    } catch {
      console.error('Falha na solicitação HTTP.');
      if (!response.headersSent) respond(request, response, 500, plainText, 'Não conseguimos carregar a página.');
      else response.end();
    }
  };
  return requestListener;
}

/** @param {ReturnType<typeof loadConfig>} [config] */
export function createApp(config = loadConfig()) {
  return createServer(
    { requestTimeout: 15_000, headersTimeout: 10_000 },
    createRequestHandler(config),
  );
}
