import { mkdir, writeFile } from 'node:fs/promises';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import desktop from 'lighthouse/core/config/desktop-config.js';

const url = process.env.AUDIT_URL || 'http://127.0.0.1:3000/coloracao-pessoal';
const chrome = await launch({
  chromePath: process.env.CHROME_PATH,
  chromeFlags: ['--headless', '--disable-dev-shm-usage'],
});
const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
const summary = {};
try {
  await mkdir('validation', { recursive: true });
  for (const [device, config] of [['mobile', undefined], ['desktop', desktop]]) {
    const report = await lighthouse(url, { port: chrome.port, logLevel: 'error', output: 'html', onlyCategories: categories }, config);
    const { lhr } = report;
    const scores = Object.fromEntries(categories.map(key => [key, Math.round(lhr.categories[key].score * 100)]));
    const metrics = Object.fromEntries(['largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time']
      .map(key => [key, Number(lhr.audits[key].numericValue.toFixed(3))]));
    summary[device] = { scores, metrics };
    await writeFile('validation/lighthouse-' + device + '.html', report.report);
  }
  await writeFile('validation/lighthouse.json', JSON.stringify(summary, null, 2) + '\n');
  console.log(summary);
} finally { await chrome.kill(); }
