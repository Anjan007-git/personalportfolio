const puppeteer = require('C:/Users/anjan/Downloads/node_modules/puppeteer');

const BASE = 'http://localhost:3008';
const VIEWPORTS = [
  { name: '320x640', width: 320, height: 640, isMobile: true },
  { name: '375x812', width: 375, height: 812, isMobile: true },
  { name: '430x932', width: 430, height: 932, isMobile: true },
  { name: '768x1024', width: 768, height: 1024, isMobile: false },
  { name: '1024x768', width: 1024, height: 768, isMobile: false },
  { name: '1366x768', width: 1366, height: 768, isMobile: false },
  { name: '1440x900', width: 1440, height: 900, isMobile: false },
  { name: '1920x1080', width: 1920, height: 1080, isMobile: false },
];

const PROJECTS = [
  { slug: 'mediscan', title: 'MediScan' },
  { slug: 'outreach-os', title: 'OutreachOS' },
  { slug: 'quelvyn-ai', title: 'Quelvyn AI' },
  { slug: 'cloudfile-manager', title: 'CloudFile Manager' },
  { slug: 'deployforge', title: 'DeployForge' },
];

const OLD_KWS = ['credzen', 'mediq', 'rapid crisis', 'ajinkya', 'blucarbon', 'fifa 2026', 'ignisia', 'sre copilot', 'awesome dev agents'];

async function waitPreloader(page) {
  await page.waitForFunction(() => {
    const pre = document.querySelector('.pre');
    if (!pre) return true;
    const bot = document.querySelector('.pre-half-bottom');
    if (bot) {
      const r = bot.getBoundingClientRect();
      const st = getComputedStyle(bot);
      if (st.display !== 'none' && st.visibility !== 'hidden' && parseFloat(st.opacity) > 0 && r.top < window.innerHeight) {
        return false;
      }
    }
    return true;
  }, { timeout: 10000 }).catch(() => {});
  await new Promise(r => setTimeout(r, 300));
}

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const report = { viewports: {}, projects: {}, nav: {}, preserved: {}, errors: [] };
  let overallPass = true;

  // 1. 8-Viewport Responsive Verification on /work
  for (const vp of VIEWPORTS) {
    const page = await browser.newPage();
    await page.setViewport({ width: vp.width, height: vp.height, hasTouch: vp.isMobile, isMobile: vp.isMobile });
    const errs = [];
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('pageerror', e => errs.push(e.message));
    page.on('response', r => { if (r.status() >= 400) errs.push(`HTTP ${r.status()} ${r.url()}`); });

    await page.goto(`${BASE}/work`, { waitUntil: 'load' });
    await waitPreloader(page);
    await page.evaluate(async () => {
      for (const y of [0, 600, 1200, 1800, 2400]) {
        window.scrollTo(0, y);
        await new Promise(r => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await new Promise(r => setTimeout(r, 400));

    const check = await page.evaluate((oldKws) => {
      const overflow = document.documentElement.scrollWidth > window.innerWidth;
      const cards = Array.from(document.querySelectorAll('ul.grid > li'));
      const rects = cards.map(c => c.getBoundingClientRect());
      let overlaps = false;
      for (let i = 0; i < rects.length; i++) {
        for (let j = i + 1; j < rects.length; j++) {
          const a = rects[i], b = rects[j];
          const xOverlap = a.left < b.right - 2 && a.right > b.left + 2;
          const yOverlap = a.top < b.bottom - 2 && a.bottom > b.top + 2;
          if (xOverlap && yOverlap) overlaps = true;
        }
      }
      const titles = cards.map(c => c.querySelector('h2')?.textContent?.trim());
      const imgs = Array.from(document.querySelectorAll('ul.grid img'));
      const brokenImgs = imgs.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src);
      const bodyText = document.body.innerText.toLowerCase();
      const oldHits = oldKws.filter(k => bodyText.includes(k));
      return {
        overflow,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        cardCount: cards.length,
        titles,
        overlaps,
        brokenImgs,
        oldHits,
      };
    }, OLD_KWS);

    const pass = !check.overflow && check.cardCount === 5 && !check.overlaps && check.brokenImgs.length === 0 && check.oldHits.length === 0 && errs.length === 0;
    if (!pass) overallPass = false;
    report.viewports[vp.name] = { pass, ...check, errs };
    await page.close();
  }

  // 2. Test all 5 project cards & detail pages
  for (const proj of PROJECTS) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    const errs = [];
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('pageerror', e => errs.push(e.message));
    page.on('response', r => { if (r.status() >= 400) errs.push(`HTTP ${r.status()} ${r.url()}`); });

    await page.goto(`${BASE}/work`, { waitUntil: 'load' });
    await waitPreloader(page);
    await page.evaluate(async () => {
      for (const y of [0, 600, 1200, 1800, 2400]) {
        window.scrollTo(0, y);
        await new Promise(r => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await new Promise(r => setTimeout(r, 400));

    // Click card
    await page.click(`a[href="/work/${proj.slug}"]`);
    await page.waitForFunction((s) => location.pathname === `/work/${s}`, { timeout: 6000 }, proj.slug).catch(() => {});
    await new Promise(r => setTimeout(r, 800));
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise(r => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await new Promise(r => setTimeout(r, 400));

    const detail = await page.evaluate(() => {
      const h1 = document.querySelector('h1')?.textContent?.trim();
      const imgs = Array.from(document.querySelectorAll('main img'));
      const brokenImgs = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src);
      const backLink = !!document.querySelector('a[href="/work"]');
      const overflow = document.documentElement.scrollWidth > window.innerWidth;
      return { url: location.href, h1, imgCount: imgs.length, brokenImgs, backLink, overflow };
    });

    // Reload detail page
    await page.reload({ waitUntil: 'load' });
    await waitPreloader(page);
    const afterReloadUrl = page.url();

    // Go back to /work
    await page.goBack({ waitUntil: 'load' });
    const afterBackUrl = page.url();

    const pass = detail.url.endsWith(`/work/${proj.slug}`) && detail.h1 === proj.title && detail.brokenImgs.length === 0 && detail.backLink && !detail.overflow && afterReloadUrl.endsWith(`/work/${proj.slug}`) && afterBackUrl.endsWith('/work') && errs.length === 0;
    if (!pass) overallPass = false;
    report.projects[proj.slug] = { pass, detail, afterReloadUrl, afterBackUrl, errs };
    await page.close();
  }

  // 3. Mobile, Tablet, Desktop Navigation Tests
  for (const [label, vp] of [
    ['mobile-375', { width: 375, height: 812, hasTouch: true, isMobile: true }],
    ['tablet-768', { width: 768, height: 1024, hasTouch: false, isMobile: false }],
    ['desktop-1280', { width: 1280, height: 800, hasTouch: false, isMobile: false }],
  ]) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    const errs = [];
    page.on('pageerror', e => errs.push(e.message));
    await page.goto(BASE, { waitUntil: 'load' });
    await waitPreloader(page);
    if (vp.isMobile) await page.tap('#site-menu button'); else await page.click('#site-menu button');
    await new Promise(r => setTimeout(r, 900));
    if (vp.isMobile) await page.tap('#site-menu a[href="/work"]'); else await page.click('#site-menu a[href="/work"]');
    await page.waitForFunction(() => location.pathname === '/work', { timeout: 6000 }).catch(() => {});
    await new Promise(r => setTimeout(r, 500));
    const ok = page.url().endsWith('/work') && errs.length === 0;
    if (!ok) overallPass = false;
    report.nav[label] = { pass: ok, url: page.url(), errs };
    await page.close();
  }

  // 4. Preserve existing portfolio functionality (MacBook 7 categories + /about + /contact)
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(BASE, { waitUntil: 'load' });
    await waitPreloader(page);
    await page.evaluate(() => {
      const d = document.getElementById('desktop');
      window.scrollTo(0, d.offsetTop + d.offsetHeight * 0.78);
    });
    await new Promise(r => setTimeout(r, 600));
    const macIcons = await page.$$eval('.dt-icon', els => els.map(e => e.textContent.trim()));
    const macOk = ['Frontend', 'Backend', 'Cloud & DevOps', 'Programming', 'Database', 'Tools & Design', 'AI Platform'].every(c => macIcons.includes(c));

    const rAbout = await page.goto(`${BASE}/about`, { waitUntil: 'load' });
    const rContact = await page.goto(`${BASE}/contact`, { waitUntil: 'load' });
    const presOk = macOk && rAbout.status() === 200 && rContact.status() === 200;
    if (!presOk) overallPass = false;
    report.preserved = { pass: presOk, macCategoriesFound: macIcons.length, aboutStatus: rAbout.status(), contactStatus: rContact.status() };
    await page.close();
  }

  await browser.close();
  console.log(JSON.stringify({ overallPass, ...report }, null, 2));
  process.exit(overallPass ? 0 : 1);
})();
