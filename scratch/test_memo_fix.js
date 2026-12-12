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
            // Replace 24351 with a clean, stable implementation!
            const origFn = modules['24351'];
            modules['24351'] = function(e, t, r) {
              origFn(e, t, r);
              const realPreloader = t.Preloader;
              // Wrap with React.memo or stable skills
              const React = r(12115);
              const stableSkills = ["UI/UX","3D design","AI Engineering","Agentic Systems","Full-Stack Web","Hardware & IoT","Claude","Figma","Docker","JavaScript","Python","C++","React","Next.js","FastAPI","Node.js","TensorFlow","OpenCV","Gemini","LangChain","Blender","Raspberry Pi","TypeScript","PyTorch","PostgreSQL"];
              
              // Define a new component function
              function CleanPreloader() {
                return React.createElement(realPreloader, { skills: stableSkills });
              }
              const Memoized = React.memo(CleanPreloader);
              
              // Override getter for Preloader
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
  
  for (let t = 1; t <= 6; t++) {
    await new Promise(r => setTimeout(r, 1000));
    const state = await page.evaluate(() => {
      const pre = document.querySelector('.pre');
      if (!pre) return { exists: false };
      return {
        exists: true,
        datasetFound: pre.dataset.found !== undefined,
        datasetOpen: pre.dataset.open !== undefined,
        display: window.getComputedStyle(pre).display,
        slotText: pre.querySelector('.pre-slot')?.innerText,
        countText: pre.querySelector('.pre-count')?.innerText
      };
    });
    console.log(`t=${t}s:`, JSON.stringify(state));
  }

  await browser.close();
})();
