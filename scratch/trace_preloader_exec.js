const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const consoleLogs = [];
  page.on('console', msg => consoleLogs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => consoleLogs.push(`[ERR] ${err.toString()}`));

  await page.evaluateOnNewDocument(() => {
    let chunkArray = [];
    Object.defineProperty(window, 'webpackChunk_N_E', {
      get() { return chunkArray; },
      set(val) {
        chunkArray = val;
        const origPush = chunkArray.push.bind(chunkArray);
        chunkArray.push = function(...args) {
          const chunkIds = args[0]?.[0];
          const modules = args[0]?.[1] || {};
          if (modules['24351']) {
            console.log('[FOUND 24351 in chunk]:', JSON.stringify(chunkIds));
            const origFn = modules['24351'];
            modules['24351'] = function(e, t, r) {
              console.log('[MODULE 24351 EXECUTING]');
              origFn(e, t, r);
              const origPreloader = t.Preloader;
              t.Preloader = function(props) {
                console.log('[PRELOADER COMPONENT CALLED!]', JSON.stringify(props).slice(0, 100));
                return origPreloader(props);
              };
            };
          }
          return origPush(...args);
        };
      }
    });
  });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 4000));

  consoleLogs.forEach(l => console.log(l));
  await browser.close();
})();
