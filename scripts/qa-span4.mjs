import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
await page.goto('http://localhost:4173/joye-g1s1/#/characters', { waitUntil: 'networkidle' });
await page.waitForTimeout(400);

const shot = async (name) => {
  await page.waitForTimeout(200);
  await page.locator('.collage-card').nth(2).locator('span').screenshot({ path: `docs/screenshots/_fix-${name}.png` });
};

await page.addStyleTag({ content: '.collage-card { transform: none !important; }' });
await shot('no-transform');

await page.addStyleTag({ content: '.characters-hero { overflow: visible !important; }' });
await shot('no-hero-overflow');

await page.addStyleTag({ content: '.collage-card { box-shadow: none !important; }' });
await shot('no-shadow');

await page.addStyleTag({ content: '.collage-card img { object-position: center 12%; } .collage-card span { line-height: 1.5 !important; }' });
await shot('lineheight15');

await page.addStyleTag({ content: '.collage-card span { transform: translateX(-50%) translateZ(0) !important; }' });
await shot('translatez');

await browser.close();
