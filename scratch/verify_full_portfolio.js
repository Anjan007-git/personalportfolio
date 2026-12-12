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
              origFn(e, t, r);
              const realPreloader = t.Preloader;
              const React = r(12115);
              const stableSkills = ["UI/UX","3D design","AI Engineering","Agentic Systems","Full-Stack Web","Hardware & IoT","Claude","Figma","Docker","JavaScript","Python","C++","React","Next.js","FastAPI","Node.js","TensorFlow","OpenCV","Gemini","LangChain","Blender","Raspberry Pi","TypeScript","PyTorch","PostgreSQL"];
              
              function CleanPreloader() {
                return React.createElement(realPreloader, { skills: stableSkills });
              }
              const Memoized = React.memo(CleanPreloader);
              
              Object.defineProperty(t, 'Preloader', {
                get() { return Memoized; }
              });
            };
          }
          return origPush(...args);
        };
      }
    });
  });

  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
  
  // Wait until preloader is gone (approx 3.5s)
  await new Promise(r => setTimeout(r, 4500));

  const pageAudit = await page.evaluate(() => {
    const pre = document.querySelector('.pre');
    const heroLetter = document.querySelector('.hero-letter');
    const heroLetterStyle = heroLetter ? window.getComputedStyle(heroLetter) : null;
    const nav = document.querySelector('header[data-site-nav="true"]');
    const main = document.querySelector('#main');
    const statement = document.querySelector('#statement');
    const desktop = document.querySelector('#desktop');

    return {
      preloaderExists: !!pre,
      bodyOverflow: window.getComputedStyle(document.body).overflow,
      htmlOverflow: window.getComputedStyle(document.documentElement).overflow,
      heroLetterPlayState: heroLetterStyle ? heroLetterStyle.animationPlayState : null,
      heroLetterOpacity: heroLetterStyle ? heroLetterStyle.opacity : null,
      heroLetterTransform: heroLetterStyle ? heroLetterStyle.transform : null,
      navVisible: !!nav,
      sections: {
        hero: !!document.querySelector('#hero'),
        statement: !!statement,
        desktop: !!desktop,
        toolkit: !!document.querySelector('#toolkit'),
        craft: !!document.querySelector('#craft')
      }
    };
  });

  console.log('Page Audit after Preloader Completed:');
  console.log(JSON.stringify(pageAudit, null, 2));

  await browser.close();
})();
