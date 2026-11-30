import assert from 'node:assert/strict';
import { chromium, devices, webkit } from 'playwright';
import { createApp } from '../server/app.js';
import { loadConfig } from '../server/config.js';

const useWebKit = process.env.MOBILE_ENGINE === 'webkit';
const profile = useWebKit ? 'iPhone 13' : 'Pixel 7';
const engine = useWebKit ? webkit : chromium;
const app = createApp(loadConfig({}));
await new Promise(resolve => app.listen(0, '127.0.0.1', resolve));

try {
  const browser = await engine.launch({
    executablePath: useWebKit ? process.env.WEBKIT_PATH : process.env.CHROME_PATH,
  });
  try {
    const device = devices[profile];
    const page = await browser.newPage({ ...device });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const result = await page.goto('http://127.0.0.1:' + app.address().port + '/coloracao-pessoal');
    assert.equal(result?.status(), 200);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), device.viewport.width);
    const target = 'https://wa.me/5538998739798';
    await page.route(target, route => route.fulfill({ body: 'WhatsApp' }));
    await page.locator('.hero [data-contact]').tap();
    await page.waitForURL(target);
    assert.deepEqual(errors, []);
    console.log('Link de WhatsApp aberto em ' + profile + ' com ' + engine.name() + ' ' + browser.version() + '.');
  } finally { await browser.close(); }
} finally {
  await new Promise(resolve => app.close(resolve));
}
