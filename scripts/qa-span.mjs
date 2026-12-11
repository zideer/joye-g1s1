import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
await page.goto('http://localhost:4173/joye-g1s1/#/characters', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const info = await page.evaluate(() => {
  const card = document.querySelectorAll('.collage-card')[2];
  const span = card.querySelector('span');
  const rect = span.getBoundingClientRect();
  const style = getComputedStyle(span);
  const points = [0.2, 0.5, 0.8].map((ratio) => {
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height * ratio;
    return {
      ratio,
      y,
      stack: document.elementsFromPoint(x, y).slice(0, 4).map((el) => `${el.tagName}.${el.className}`)
    };
  });
  return {
    rect: { top: rect.top, bottom: rect.bottom, width: rect.width, height: rect.height },
    style: {
      lineHeight: style.lineHeight,
      fontSize: style.fontSize,
      padding: style.padding,
      overflow: style.overflow,
      clipPath: style.clipPath,
      transform: style.transform
    },
    points
  };
});
console.log(JSON.stringify(info, null, 2));
await page.locator('.collage-card').nth(2).locator('span').screenshot({ path: 'docs/screenshots/_span-check.png' });
await browser.close();
