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
    // Check if React internal instances are attached to DOM nodes
    const root = document.body;
    const reactKeys = Object.keys(root).filter(k => k.startsWith('__react'));
    const pre = document.querySelector('.pre');
    const preReactKeys = pre ? Object.keys(pre).filter(k => k.startsWith('__react')) : [];
    const button = document.querySelector('button');
    const buttonReactKeys = button ? Object.keys(button).filter(k => k.startsWith('__react')) : [];

    return {
      bodyReactKeys: reactKeys,
      preReactKeys: preReactKeys,
      buttonReactKeys: buttonReactKeys,
      hasEventListeners: !!window.__next_f
    };
  });

  console.log('React Mount Info:', JSON.stringify(info, null, 2));
  await browser.close();
})();
