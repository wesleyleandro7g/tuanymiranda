import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createApp } from '../server/app.js';
import { loadConfig } from '../server/config.js';

test('publica a página na raiz e redireciona os endereços antigos', async t => {
  const app = createApp(loadConfig({}));
  await new Promise(resolve => app.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => app.close(resolve)));
  const base = 'http://127.0.0.1:' + app.address().port;
  const page = await fetch(base + '/', { redirect: 'manual' });
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.ok(html.includes(`<link rel="canonical" href="${base}/">`));
  assert.ok(html.includes(`<meta property="og:url" content="${base}/">`));
  assert.equal([...html.matchAll(/href="https:\/\/wa\.me\/5538998739798"/g)].length, 2);
  assert.doesNotMatch(html, /<form\b|lead-form|form_token/);
  for (const path of ['/coloracao-pessoal', '/coloracao-pessoal/']) {
    const legacy = await fetch(base + path + '?utm_source=instagram', { redirect: 'manual' });
    assert.equal(legacy.status, 301);
    assert.equal(legacy.headers.get('location'), '/?utm_source=instagram');
  }
  const privacy = await fetch(base + '/privacidade');
  assert.equal(privacy.status, 200);
  assert.ok((await privacy.text()).includes('<a href="/">Voltar para Coloração Pessoal</a>'));
  const obsolete = await fetch(base + '/api/leads', { method: 'POST' });
  assert.equal(obsolete.status, 404);
});

test('normaliza um destino configurado e valida a configuração de produção', () => {
  assert.equal(loadConfig({ CONTACT_WHATSAPP: '+55 (38) 99873-9798' }).contact, '+5538998739798');
  assert.throws(() => loadConfig({ CONTACT_WHATSAPP: '123' }), /CONTACT_WHATSAPP/);
  assert.throws(() => loadConfig({ NODE_ENV: 'production' }), /SITE_URL/);
  const prod = loadConfig({
    NODE_ENV: 'production', SITE_URL: 'https://coloracao.example',
    PRIVACY_CONTACT_URL: 'https://coloracao.example/privacidade',
  });
  assert.equal(prod.siteOrigin, 'https://coloracao.example');
});

test('usa o domínio de produção da Vercel e o contato padrão quando não há configuração explícita', () => {
  const env = {
    NODE_ENV: 'production',
    VERCEL_PROJECT_PRODUCTION_URL: 'coloracao.example',
    VERCEL_URL: 'coloracao-preview.vercel.app',
  };
  const config = loadConfig(env);
  assert.equal(config.siteOrigin, 'https://coloracao.example');
  assert.equal(config.privacyContact, config.instagramUrl);

  const custom = loadConfig({
    ...env,
    SITE_URL: 'https://campanha.example',
    PRIVACY_CONTACT_URL: 'https://campanha.example/contato',
  });
  assert.equal(custom.siteOrigin, 'https://campanha.example');
  assert.equal(custom.privacyContact, 'https://campanha.example/contato');
});
