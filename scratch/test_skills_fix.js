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
            const origFn = modules['24351'];
            modules['24351'] = function(e, t, r) {
              const origD = r.d;
              r.d = function(target, exportsMap) {
                if (exportsMap && exportsMap.Preloader) {
                  const origGetter = exportsMap.Preloader;
                  exportsMap.Preloader = function() {
                    const originalComponent = origGetter();
                    // Intercept and fix the dependency array or freeze skills
                    let cachedSkills = null;
                    return function FixedPreloader(props) {
                      if (!cachedSkills && props.skills) {
                        cachedSkills = props.skills;
                      }
                      return originalComponent({ ...props, skills: cachedSkills || props.skills });
                    };
                  };
                }
                return origD.call(this, target, exportsMap);
              };
              origFn(e, t, r);
            };
          }
          return origPush(...args);
        };
      }
    });
  });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  
  for (let t = 0; t <= 5; t++) {
    await new Promise(r => setTimeout(r, 1000));
    const state = await page.evaluate(() => {
      const pre = document.querySelector('.pre');
      if (!pre) return { exists: false };
      return {
        exists: true,
        datasetFound: pre.dataset.found !== undefined,
        datasetOpen: pre.dataset.open !== undefined,
        display: window.getComputedStyle(pre).display,
        pointerEvents: window.getComputedStyle(pre).pointerEvents,
        text: pre.innerText.replace(/\s+/g, ' ').trim()
      };
    });
    console.log(`t=${t+1}s:`, JSON.stringify(state));
  }

  await browser.close();
})();
