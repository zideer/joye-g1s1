import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
await page.goto('http://localhost:4173/joye-g1s1/#/characters', { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.addStyleTag({ content: '.collage-card span { line-height: 1.5 !important; }' });
await page.waitForTimeout(250);
const box = await page.evaluate(() => {
  const span = document.querySelectorAll('.collage-card')[2].querySelector('span');
  const rect = span.getBoundingClientRect();
  return { top: rect.top, bottom: rect.bottom, height: rect.height, lineHeight: getComputedStyle(span).lineHeight };
});
console.log(box);
await page.locator('.collage-card').nth(2).locator('span').screenshot({ path: 'docs/screenshots/_fix-lineheight-only.png' });
await browser.close();
