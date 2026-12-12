const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  const fiberProps = await page.evaluate(() => {
    const pre = document.querySelector('.pre');
    if (!pre) return 'no .pre';
    const key = Object.keys(pre).find(k => k.startsWith('__reactFiber'));
    if (!key) return 'no fiber';
    const fiber = pre[key];
    
    // Walk up the fiber tree to find Preloader component
    let curr = fiber;
    const components = [];
    while (curr) {
      if (typeof curr.type === 'function' || typeof curr.type === 'object') {
        components.push({
          name: curr.type?.name || curr.type?.displayName || 'anonymous',
          memoizedProps: curr.memoizedProps,
          memoizedState: curr.memoizedState
        });
      }
      curr = curr.return;
    }
    return components.slice(0, 10);
  });

  console.log('Fiber Component hierarchy:');
  console.dir(fiberProps, { depth: 5 });

  await browser.close();
})();
