const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  const info = await page.evaluate(() => {
    const pre = document.querySelector('.pre');
    const key = Object.keys(pre).find(k => k.startsWith('__reactFiber'));
    const fiber = pre[key];
    const parentFiber = fiber.return; // Component 'l' (Preloader)
    return {
      memoizedProps: parentFiber.memoizedProps,
      memoizedStateValue: parentFiber.memoizedState?.memoizedState
    };
  });

  console.log('Preloader Fiber Info:', JSON.stringify(info, null, 2));
  await browser.close();
})();
