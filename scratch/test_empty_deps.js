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
          const modules = chunkData?.[1];
          if (modules && modules['24351']) {
            // Replace 24351 with empty deps [] on useEffect
            const str = modules['24351'].toString();
            const patchedStr = str.replace(',[t])', ',[])');
            // Evaluate patched function
            let fn;
            eval('fn = ' + patchedStr);
            modules['24351'] = fn;
          }
          return origPush(...args);
        };
      }
    });
  });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  
  for (let t = 1; t <= 6; t++) {
    await new Promise(r => setTimeout(r, 1000));
    const state = await page.evaluate(() => {
      const pre = document.querySelector('.pre');
      const hero = document.querySelector('#hero');
      const letter = document.querySelector('.hero-letter');
      const letterComp = letter ? window.getComputedStyle(letter) : null;
      return {
        preExists: !!pre,
        datasetFound: pre?.dataset?.found !== undefined,
        datasetOpen: pre?.dataset?.open !== undefined,
        slotWord: pre?.querySelector('.pre-slot')?.innerText,
        counter: pre?.querySelector('.pre-count')?.innerText,
        heroExists: !!hero,
        heroLetterPlayState: letterComp?.animationPlayState,
        heroLetterOpacity: letterComp?.opacity
      };
    });
    console.log(`t=${t}s:`, JSON.stringify(state));
  }

  const errors = consoleLogs.filter(l => l.includes('ERR') || l.includes('error'));
  console.log('Errors count:', errors.length);
  if (errors.length) console.log(errors);

  await browser.close();
})();
