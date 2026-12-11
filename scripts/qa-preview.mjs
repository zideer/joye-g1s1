import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const base = 'http://localhost:4173/joye-g1s1/';
const outDir = 'docs/screenshots';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true
});

const errors = [];
const failed = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});
page.on('pageerror', (error) => errors.push(`PAGEERROR ${error.message}`));
page.on('response', (response) => {
  if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`);
});

const goto = async (hash) => {
  await page.goto(`${base}#${hash}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(250);
};

const routeReport = async (name, hash) => {
  await goto(hash);
  const data = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelector('h1')?.innerText.replace(/\n/g, ' '),
    cards: document.querySelectorAll('.story-card').length,
    broken: [...document.images].filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src')),
    bodyHeight: document.body.scrollHeight,
    overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
  }));
  console.log(name, JSON.stringify(data));
  return data;
};

await goto('/');
await page.screenshot({ path: `${outDir}/qa-home.png`, fullPage: false });
await page.screenshot({ path: `${outDir}/qa-home-full.png`, fullPage: true });
console.log('HOME IMAGES', await page.evaluate(() => [...document.images].filter((img) => !img.complete || img.naturalWidth === 0).length));

await routeReport('stories', '/stories');
await page.screenshot({ path: `${outDir}/qa-stories.png`, fullPage: false });

await routeReport('story-1', '/stories/1');
await page.screenshot({ path: `${outDir}/qa-story.png`, fullPage: false });

await routeReport('chapter-3', '/chapters/3');
await routeReport('characters', '/characters');
await page.screenshot({ path: `${outDir}/qa-characters.png`, fullPage: false });

await routeReport('about', '/about');
await page.screenshot({ path: `${outDir}/qa-about.png`, fullPage: false });

await routeReport('404', '/not-a-page');

await goto('/stories');
await page.fill('[data-story-search]', '四叶草');
await page.waitForTimeout(500);
console.log('SEARCH', await page.evaluate(() => ({
  count: document.querySelectorAll('.story-card').length,
  label: document.querySelector('[data-result-count]')?.innerText,
  hash: location.hash
})));

await page.click('.story-browser .favorite-button');
await page.waitForTimeout(200);
console.log('FAVORITE', await page.evaluate(() => ({
  stored: localStorage.getItem('joye:favorites'),
  badge: document.querySelector('[data-favorite-count]')?.textContent
})));

await goto('/stories/35');
await page.waitForTimeout(200);
console.log('READ', await page.evaluate(() => ({
  stored: localStorage.getItem('joye:read'),
  title: document.title,
  qa: document.querySelectorAll('.qa-item').length,
  paragraphs: document.querySelectorAll('.story-body p').length
})));

await page.click('[data-font-cycle]');
console.log('FONT', await page.evaluate(() => ({
  scale: localStorage.getItem('joye:fontScale'),
  css: getComputedStyle(document.documentElement).getPropertyValue('--reading-scale')
})));

await goto('/');
await page.click('.hero [data-random-story]');
await page.waitForTimeout(300);
console.log('RANDOM', page.url());

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await mobile.goto(`${base}#/`, { waitUntil: 'networkidle' });
await mobile.waitForTimeout(250);
await mobile.screenshot({ path: `${outDir}/qa-home-mobile.png`, fullPage: false });
console.log('MOBILE', await mobile.evaluate(() => ({
  overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  broken: [...document.images].filter((img) => !img.complete || img.naturalWidth === 0).length
})));
await mobile.click('[data-menu-toggle]');
await mobile.waitForTimeout(400);
await mobile.screenshot({ path: `${outDir}/qa-menu-mobile.png`, fullPage: false });
await mobile.click('[data-menu-toggle]');
await mobile.goto(`${base}#/stories/1`, { waitUntil: 'networkidle' });
await mobile.waitForTimeout(250);
await mobile.screenshot({ path: `${outDir}/qa-story-mobile.png`, fullPage: false });
console.log('MOBILE STORY', await mobile.evaluate(() => ({
  overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  width: document.documentElement.scrollWidth
})));

console.log('CONSOLE ERRORS', errors);
console.log('FAILED RESPONSES', [...new Set(failed)].slice(0, 40));
await browser.close();
