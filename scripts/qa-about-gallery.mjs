import { chromium } from 'playwright-core';

const base = 'http://localhost:4173/joye-g1s1/';
const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(`PAGEERROR ${e.message}`));

await page.goto(`${base}#/about`, { waitUntil: 'networkidle' });
await page.waitForTimeout(300);

// Scroll to load lazy images
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 600) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 90));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(600);

const report = await page.evaluate(() => {
  const gallery = document.querySelector('.scene-gallery');
  return {
    h1: document.querySelector('h1')?.innerText.replace(/\n/g, ' '),
    galleryExists: Boolean(gallery),
    galleryCards: document.querySelectorAll('.scene-card').length,
    galleryFiguresLabel: [...document.querySelectorAll('.scene-card figcaption strong')].map((n) => n.textContent),
    broken: [...document.images].filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src')),
    overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    faqCount: document.querySelectorAll('.faq-item').length,
    height: document.body.scrollHeight
  };
});
console.log(JSON.stringify(report, null, 2));
console.log('CONSOLE ERRORS', errors);

await page.locator('#places').scrollIntoViewIfNeeded();
await page.waitForTimeout(400);
await page.screenshot({ path: 'docs/screenshots/qa-about-places.png', fullPage: false });
await page.screenshot({ path: 'docs/screenshots/qa-about-full.png', fullPage: true });
await browser.close();
