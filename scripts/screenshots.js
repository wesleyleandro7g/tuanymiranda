import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const target = process.env.SCREENSHOT_URL || 'http://127.0.0.1:3000/coloracao-pessoal';
const sizes = [[375, 812], [390, 844], [430, 932], [768, 1024], [1440, 900], [1920, 1080]];
const output = 'validation/screenshots';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  for (const [width, height] of sizes) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    await page.goto(target, { waitUntil: 'load' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      const images = Array.from(document.images);
      for (const image of images) image.loading = 'eager';
      await Promise.all(images.map(image => image.decode()));
    });
    const prefix = output + '/' + width + 'x' + height;
    await page.screenshot({ path: prefix + '.png' });
    if (width === 390 || width === 1440) await page.screenshot({ path: prefix + '-completa.png', fullPage: true });
    const measures = await page.locator('.hero [data-contact]').boundingBox();
    console.log(width + ' × ' + height + ' · botão ' + (measures && measures.y + measures.height <= height ? 'visível na primeira dobra' : 'abaixo da primeira dobra'));
    await page.close();
  }
} finally { await browser.close(); }
