import { chromium } from 'playwright-core';

const base = 'http://localhost:4173/joye-g1s1/';
const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true
});

const viewports = [
  { width: 320, height: 720, name: '320' },
  { width: 768, height: 1024, name: '768' },
  { width: 1024, height: 768, name: '1024' }
];
const routes = ['/', '/stories', '/stories/21', '/chapters/3', '/characters', '/about'];

for (const viewport of viewports) {
  const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
  for (const route of routes) {
    await page.goto(`${base}#${route}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(200);
    const report = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      bodyWidth: document.body.scrollWidth,
      h1: document.querySelector('h1')?.innerText.replace(/\n/g, ' ').slice(0, 24)
    }));
    console.log(`${viewport.name}px ${route}`, JSON.stringify(report));
  }
  await page.close();
}
await browser.close();
