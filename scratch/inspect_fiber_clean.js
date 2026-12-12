const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  const json = await page.evaluate(() => {
    const pre = document.querySelector('.pre');
    if (!pre) return { err: 'no .pre' };
    const key = Object.keys(pre).find(k => k.startsWith('__reactFiber'));
    if (!key) return { err: 'no fiber key' };
    let curr = pre[key];
    const out = [];
    while (curr) {
      if (curr.memoizedProps && curr.memoizedProps.skills) {
        out.push({
          found: 'Preloader',
          skills: curr.memoizedProps.skills,
          state: curr.memoizedState
        });
      }
      curr = curr.return;
    }
    return out;
  });

  console.log('Result:', JSON.stringify(json, null, 2));
  await browser.close();
})();
