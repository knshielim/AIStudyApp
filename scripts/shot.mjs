// Quick dev screenshot helper: node scripts/shot.mjs <hashPath> <out.png> [width] [theme] [demo]
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [, , path = '/', out = '/tmp/shot.png', width = '1440', theme = 'light', demo = '1'] = process.argv;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +width, height: 900 } });
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto('http://localhost:4173/AIStudyApp/');
if (demo === '1') {
  await page.evaluate(async (theme) => {
    localStorage.setItem('cairn:theme', JSON.stringify({ theme, accent: 'indigo' }));
  }, theme);
  const ob = await page.$('#ob-name');
  if (ob) {
    await page.fill('#ob-name', 'Keisha');
    for (let i = 0; i < 3; i++) {
      await page.click('text=Continue');
      await page.waitForTimeout(350);
    }
    await page.click('text=Load demo data');
    await page.waitForTimeout(800);
  }
}
await page.evaluate((theme) => document.documentElement.dataset.theme = theme, theme);
await page.goto(`http://localhost:4173/AIStudyApp/#${path}`);
await page.waitForTimeout(1500);
await page.evaluate((theme) => document.documentElement.dataset.theme = theme, theme);
await page.screenshot({ path: out, fullPage: true });
console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no console errors');
await browser.close();
