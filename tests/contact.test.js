import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createApp } from '../server/app.js';
import { loadConfig } from '../server/config.js';

test('publica o contato nos dois CTAs e retira a rota de cadastro', async t => {
  const app = createApp(loadConfig({}));
  await new Promise(resolve => app.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => app.close(resolve)));
  const base = 'http://127.0.0.1:' + app.address().port;
  const page = await fetch(base + '/coloracao-pessoal');
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.equal([...html.matchAll(/href="https:\/\/wa\.me\/5538998739798"/g)].length, 2);
  assert.doesNotMatch(html, /<form\b|lead-form|form_token/);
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
