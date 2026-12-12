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
              
              function CleanPreloader(props) {
                // Pass props through!
                return React.createElement(realPreloader, { ...props, skills: stableSkills });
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
  await new Promise(r => setTimeout(r, 4500));

  const pageAudit = await page.evaluate(() => {
    return {
      bodyHTML: document.body.innerHTML.slice(0, 500),
      preloaderExists: !!document.querySelector('.pre'),
      navVisible: !!document.querySelector('header'),
      heroExists: !!document.querySelector('#hero')
    };
  });

  console.log('Result with props passed through:', JSON.stringify(pageAudit, null, 2));
  console.log('Errors:', consoleLogs.filter(l => l.includes('ERR') || l.includes('error')));
  await browser.close();
})();
