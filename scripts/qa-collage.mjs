import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto('http://localhost:4173/joye-g1s1/#/characters', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const data = await page.evaluate(() =>
  [...document.querySelectorAll('.collage-card')].map((card) => {
    const img = card.querySelector('img');
    const span = card.querySelector('span');
    const cardRect = card.getBoundingClientRect();
    const imgRect = img.getBoundingClientRect();
    const spanRect = span.getBoundingClientRect();
    return {
      name: span.textContent,
      card: { top: cardRect.top, bottom: cardRect.bottom, height: cardRect.height },
      img: { top: imgRect.top, bottom: imgRect.bottom, height: imgRect.height, natural: [img.naturalWidth, img.naturalHeight] },
      span: { top: spanRect.top, bottom: spanRect.bottom, height: spanRect.height },
      cardStyleHeight: getComputedStyle(card).height,
      imgDisplay: getComputedStyle(img).display
    };
  })
);
console.log(JSON.stringify(data, null, 2));
await browser.close();
