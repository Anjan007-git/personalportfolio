module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  await page.evaluateOnNewDocument(() => {
    window.__mutations = [];
    const obs = new MutationObserver((list) => {
      for (const m of list) {
        if (m.type === 'characterData') {
          window.__mutations.push({ type: 'text', old: m.oldValue, new: m.target.nodeValue, parent: m.target.parentElement?.outerHTML?.slice(0, 120) });
        }
      }
    });
    document.addEventListener('DOMContentLoaded', () => {
      obs.observe(document.body, { subtree: true, characterData: true, characterDataOldValue: true });
    });
  });

  page.on('pageerror', err => console.log('PAGEERROR:', err.message));

  await page.goto('https://personalportfoliozz.vercel.app/work/mediscan', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1500));

  const muts = await page.evaluate(() => window.__mutations);
  console.log('Text mutations during hydration:', JSON.stringify(muts, null, 2));

  await browser.close();
})();
