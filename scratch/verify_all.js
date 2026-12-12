const puppeteer = require('C:/Users/anjan/Downloads/node_modules/puppeteer');

const EXPECTED = {
  'Frontend': ['HTML', 'CSS', 'JavaScript', 'React'],
  'Backend': ['Node.js', 'Express.js', 'Python', 'Supabase', 'REST APIs', 'FastAPI'],
  'Cloud & DevOps': ['AWS', 'Google Cloud Platform (GCP)', 'Terraform', 'Kubernetes', 'Docker', 'CI/CD'],
  'Programming': ['C', 'C++', 'JavaScript', 'Python'],
  'Database': ['SQL', 'MongoDB', 'Firebase'],
  'Tools & Design': ['Figma', 'GitHub', 'Unity', 'Git'],
  'AI Platform': ['ChatGPT', 'Claude', 'Gemini', 'LangChain', 'ElevenLabs'],
};

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  let allPassed = true;

  const viewports = [
    { name: 'desktop-1280', width: 1280, height: 800, isMobile: false },
    { name: 'tablet-768', width: 768, height: 1024, isMobile: false },
    { name: 'mobile-430', width: 430, height: 932, isMobile: true },
    { name: 'mobile-390', width: 390, height: 844, isMobile: true },
    { name: 'mobile-375', width: 375, height: 812, isMobile: true },
    { name: 'mobile-320', width: 320, height: 568, isMobile: true },
  ];

  for (const vp of viewports) {
    const page = await browser.newPage();
    await page.setViewport({ width: vp.width, height: vp.height, hasTouch: vp.isMobile, isMobile: vp.isMobile });

    const consoleErrors = [];
    const pageErrors = [];
    const failedAssets = [];
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', err => pageErrors.push(err.message));
    page.on('response', res => {
      if (res.status() >= 400) failedAssets.push(`${res.status()} ${res.url()}`);
    });

    await page.goto('http://localhost:3005', { waitUntil: 'networkidle2' });

    // Scroll to the MacBook section so --sp reaches ~0.78 and MacBook is settled in view
    await page.evaluate(() => {
      const d = document.getElementById('desktop');
      window.scrollTo(0, d.offsetTop + d.offsetHeight * 0.78);
    });
    await new Promise(r => setTimeout(r, 700));

    const layout = await page.evaluate(() => {
      const docOverflow = document.documentElement.scrollWidth > window.innerWidth;
      const mac = document.querySelector('.mac')?.getBoundingClientRect();
      const crop = document.querySelector('.mac-crop')?.getBoundingClientRect();
      const dtIcons = Array.from(document.querySelectorAll('.dt-icon')).map(el => el.textContent);
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        docOverflow,
        mac: mac ? { left: Math.round(mac.left), right: Math.round(mac.right), width: Math.round(mac.width), height: Math.round(mac.height) } : null,
        crop: crop ? { left: Math.round(crop.left), right: Math.round(crop.right), width: Math.round(crop.width) } : null,
        dtIcons,
      };
    });

    const macFits = layout.mac && layout.mac.left >= -1 && layout.mac.right <= vp.width + 1;
    if (layout.docOverflow || !macFits) allPassed = false;

    console.log(`\n[${vp.name}] overflow=${layout.docOverflow} (${layout.scrollWidth}/${layout.innerWidth}) macFits=${macFits} mac=${JSON.stringify(layout.mac)} icons=${layout.dtIcons.length}`);

    // If mobile, open fullscreen desktop
    if (vp.isMobile) {
      await page.evaluate(() => document.querySelector('.mac-open')?.click());
      await new Promise(r => setTimeout(r, 300));
      const rotBtn = await page.$('.mac-rotate button');
      if (rotBtn) {
        await page.evaluate(() => document.querySelector('.mac-rotate button')?.click());
        await new Promise(r => setTimeout(r, 200));
      }
    }

    // Open Frontend folder
    await page.evaluate(() => {
      const icon = document.querySelector('.dt-icon');
      if (icon) {
        icon.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
      }
    });
    await new Promise(r => setTimeout(r, 300));

    // Check all 7 categories in Finder sidebar
    const categoryResults = {};
    const sideCount = await page.$$eval('.fd .side-i', els => els.length);
    for (let i = 0; i < sideCount; i++) {
      const info = await page.evaluate((idx) => {
        const btns = document.querySelectorAll('.fd .side-i');
        const btn = btns[idx];
        const label = btn?.textContent?.trim();
        if (label && ['Frontend', 'Backend', 'Cloud & DevOps', 'Programming', 'Database', 'Tools & Design', 'AI Platform'].includes(label)) {
          btn.click();
          return label;
        }
        return null;
      }, i);
      if (info) {
        await new Promise(r => setTimeout(r, 150));
        const skills = await page.$$eval('.fd-grid .fi-name', els => els.map(e => e.textContent.trim()));
        categoryResults[info] = skills;
      }
    }

    // Verify expected categories & skills
    for (const [cat, expSkills] of Object.entries(EXPECTED)) {
      const got = categoryResults[cat];
      if (!got || JSON.stringify(got) !== JSON.stringify(expSkills)) {
        console.error(`  MISMATCH in ${cat}: expected ${JSON.stringify(expSkills)}, got ${JSON.stringify(got)}`);
        allPassed = false;
      }
    }
    console.log(`  Verified ${Object.keys(categoryResults).length}/7 categories`);

    // Check all skill images loaded (naturalWidth > 0 when img exists)
    // Test opening and closing repeatedly (3 times)
    let closeOk = true;
    for (let round = 1; round <= 3; round++) {
      // Close current window via .tl-close
      await page.evaluate(() => document.querySelector('.tl-close')?.click());
      await new Promise(r => setTimeout(r, 200));
      const afterClose = await page.evaluate(() => ({
        winCount: document.querySelectorAll('.win').length,
        macVisible: !!document.querySelector('.mac-screen'),
        dataFull: document.querySelector('.mac-screen')?.getAttribute('data-full'),
      }));
      if (afterClose.winCount !== 0 || !afterClose.macVisible || (vp.isMobile && afterClose.dataFull !== 'true')) {
        closeOk = false;
        allPassed = false;
        console.error(`  Round ${round} close failed:`, afterClose);
      }
      // Re-open Experience file
      await page.evaluate(() => {
        const icons = Array.from(document.querySelectorAll('.dt-icon'));
        const exp = icons.find(el => el.textContent.includes('Experience'));
        exp?.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
      });
      await new Promise(r => setTimeout(r, 200));
      const reopenCount = await page.$$eval('.win', e => e.length);
      if (reopenCount !== 1) {
        closeOk = false;
        allPassed = false;
        console.error(`  Round ${round} reopen failed: winCount=${reopenCount}`);
      }
    }
    // Final close via .tl-close
    await page.evaluate(() => document.querySelector('.tl-close')?.click());
    await new Promise(r => setTimeout(r, 200));
    console.log(`  Open/close 3x repeatedly ok=${closeOk}`);

    if (consoleErrors.length || pageErrors.length || failedAssets.length) {
      allPassed = false;
      console.error(`  Errors: console=${JSON.stringify(consoleErrors)} page=${JSON.stringify(pageErrors)} assets=${JSON.stringify(failedAssets)}`);
    } else {
      console.log(`  Console/Page/Network errors: 0`);
    }

    await page.close();
  }

  await browser.close();
  console.log('\nOVERALL:', allPassed ? 'PASS' : 'FAIL');
  process.exit(allPassed ? 0 : 1);
})();
