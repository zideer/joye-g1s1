import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
await page.goto('http://localhost:4173/joye-g1s1/#/characters', { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.evaluate(() => {
  const box = document.createElement('div');
  box.id = 'probe';
  box.style.cssText =
    'position:fixed;left:20px;top:20px;z-index:9999;background:#fff;padding:10px;display:flex;gap:8px;flex-direction:column;';
  const variants = [
    ['base', ''],
    ['lh1', 'line-height:1'],
    ['normal', 'font-weight:400'],
    ['size14', 'font-size:14px'],
    ['serif', 'font-family:serif']
  ];
  for (const [name, extra] of variants) {
    const span = document.createElement('span');
    span.textContent = `李梓墨 ${name}`;
    span.style.cssText = `display:inline-block;position:static;transform:none;background:#fffdf8;color:#6b4fa0;font-size:10.88px;font-weight:700;line-height:19.04px;padding:3.2px 10.4px;border-radius:999px;${extra}`;
    box.appendChild(span);
  }
  document.body.appendChild(box);
});
await page.waitForTimeout(300);
await page.locator('#probe').screenshot({ path: 'docs/screenshots/_probe.png' });
await browser.close();
