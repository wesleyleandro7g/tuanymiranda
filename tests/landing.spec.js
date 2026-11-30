import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { createApp } from '../server/app.js';
import { loadConfig } from '../server/config.js';

const destination = 'https://wa.me/5538998739798';
const contact = section => section.getByRole('link', { name: 'Conversar pelo WhatsApp' });
let app;
let url;

test.beforeAll(async () => {
  app = createApp(loadConfig({
    ENABLE_META: 'true', META_PIXEL_ID: '1234567', GA4_ID: 'G-SIMULACAO',
  }));
  await new Promise(resolve => app.listen(0, '127.0.0.1', resolve));
  url = 'http://127.0.0.1:' + app.address().port + '/coloracao-pessoal';
});

test.afterAll(() => new Promise(resolve => app.close(resolve)));

for (const section of ['hero', 'closing']) {
  test('CTA de ' + section + ' abre o WhatsApp sem JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    try {
      const page = await context.newPage();
      await page.route(destination, route => route.fulfill({ body: 'WhatsApp' }));
      await page.goto(url);
      await expect(page.locator('main form')).toHaveCount(0);
      await contact(page.locator('.' + section)).click();
      await expect(page).toHaveURL(destination);
    } finally {
      await context.close();
    }
  });
}

test('mantém CTA visível, página acessível e política atualizada', async ({ page }) => {
  await page.goto(url);
  for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 812 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(contact(page.locator('.hero'))).toBeInViewport({ ratio: 1 });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Ir para o conteúdo' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(contact(page.locator('.hero'))).toBeFocused();
  const report = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
  expect(report.violations).toEqual([]);
  await page.getByRole('link', { name: 'Política de Privacidade' }).click();
  await expect(page.getByText(/Ao tocar em um botão de contato/)).toBeVisible();
});

test('revela os componentes uma vez e pausa o pulso fora da área visível', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(url);
  const hero = contact(page.locator('.hero'));
  const comparison = page.locator('.portraits figure').first();
  const pulseState = () => hero.evaluate(el => getComputedStyle(el, '::after').animationPlayState);
  await expect.poll(pulseState).toBe('running');
  await expect(comparison).toHaveCSS('opacity', '1');
  await comparison.evaluate(el => el.scrollIntoView({ block: 'center' }));
  await expect(comparison).toHaveAttribute('data-revealing', '');
  await expect.poll(pulseState).toBe('paused');
  await expect(comparison).not.toHaveAttribute('data-revealing', '');

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect.poll(pulseState).toBe('running');
  await comparison.evaluate(el => el.scrollIntoView({ block: 'center' }));
  await expect.poll(pulseState).toBe('paused');
  await expect(comparison).not.toHaveAttribute('data-revealing', '');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('h1')).toHaveCSS('animation-name', 'none');
  await expect.poll(() => hero.evaluate(el => getComputedStyle(el, '::after').animationName)).toBe('none');
  await expect(hero).toBeInViewport();
});

test('responde ao ponteiro e termina em repouso ao interromper a interação', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(url);
  const hero = contact(page.locator('.hero'));
  const offset = () => hero.evaluate(el => new DOMMatrix(getComputedStyle(el).transform).m42);
  await hero.hover();
  await expect.poll(offset).toBe(-2);
  await page.mouse.down();
  await expect.poll(offset).toBeGreaterThan(-2);
  await page.mouse.move(0, 0);
  await page.mouse.up();
  await hero.hover();
  await page.mouse.move(0, 0);
  await expect.poll(offset).toBe(0);
});

test('mede cliques somente após escolha de medição, sem interferir na navegação', async ({ page }) => {
  let thirdParty = 0;
  await page.route('https://connect.facebook.net/**', route => { thirdParty++; return route.fulfill({ body: '', contentType: 'text/javascript' }); });
  await page.route('https://www.googletagmanager.com/**', route => { thirdParty++; return route.fulfill({ body: '', contentType: 'text/javascript' }); });
  await page.goto(url);
  const open = page.getByRole('button', { name: 'Preferências de privacidade' });
  const dialog = page.getByRole('dialog');
  await open.click();
  await dialog.getByRole('button', { name: 'Recusar opcionais' }).click();
  expect(thirdParty).toBe(0);
  await open.click();
  await dialog.getByRole('checkbox', { name: /Medição de anúncios/ }).check();
  await dialog.getByRole('checkbox', { name: /Google Analytics/ }).check();
  await dialog.getByRole('button', { name: 'Salvar preferências' }).click();
  await expect.poll(() => thirdParty).toBe(2);
  await page.evaluate(() => document.addEventListener('click', event => event.preventDefault(), { once: true }));
  await contact(page.locator('.hero')).click();
  const events = await page.evaluate(() => ({
    meta: window.fbq.queue.map(entry => entry[1]),
    ga: window.dataLayer.map(entry => entry[1]),
  }));
  expect(events.meta).toContain('Contact');
  expect(events.ga).toContain('contact');
  expect(events.meta).not.toContain('Lead');
});
