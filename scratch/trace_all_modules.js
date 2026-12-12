const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const consoleLogs = [];
  page.on('console', msg => consoleLogs.push(`[${msg.type()}] ${msg.text()}`));
  page.on('pageerror', err => consoleLogs.push(`[PAGEERR] ${err.toString()}`));

  await page.evaluateOnNewDocument(() => {
    let chunkList = [];
    Object.defineProperty(window, 'webpackChunk_N_E', {
      get() { return chunkList; },
      set(val) {
        chunkList = val;
        const origPush = chunkList.push.bind(chunkList);
        chunkList.push = function(...args) {
          const chunkData = args[0];
          const chunkIds = chunkData?.[0];
          const modules = chunkData?.[1];
          if (modules) {
            for (const modId in modules) {
              const origFn = modules[modId];
              modules[modId] = function(e, t, r) {
                // Log module execution
                console.log(`[EXEC MODULE ${modId}] in chunk [${chunkIds}]`);
                return origFn.apply(this, arguments);
              };
            }
          }
          return origPush(...args);
        };
      }
    });
  });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));

  console.log('Total executed modules:', consoleLogs.length);
  console.log('Unique modules executed:', [...new Set(consoleLogs)].length);
  console.log('First 10:');
  consoleLogs.slice(0, 10).forEach(l => console.log(l));
  await browser.close();
})();
