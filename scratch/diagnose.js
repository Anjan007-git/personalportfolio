const puppeteer = require('C:/Users/anjan/Downloads/node_modules/puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  for (const [name, vp] of [
    ['desktop', { width: 1280, height: 800 }],
    ['tablet', { width: 768, height: 1024 }],
    ['mobile', { width: 375, height: 812, hasTouch: true, isMobile: true }],
  ]) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    const errors = [];
    page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
    page.on('console', m => {
      if (m.type() === 'error') errors.push('CONSOLE_ERR: ' + m.text());
    });

    await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
    // Scroll to #desktop .mac-stage
    await page.evaluate(() => {
      const el = document.querySelector('.mac-stage');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
    });
    await new Promise(r => setTimeout(r, 600));

    const info = await page.evaluate(() => {
      const docOverflow = document.documentElement.scrollWidth > window.innerWidth;
      const stage = document.querySelector('.mac-stage')?.getBoundingClientRect();
      const crop = document.querySelector('.mac-crop')?.getBoundingClientRect();
      const mac = document.querySelector('.mac')?.getBoundingClientRect();
      const screen = document.querySelector('.mac-screen')?.getBoundingClientRect();
      const dataCrop = document.querySelector('.mac-crop')?.getAttribute('data-crop');
      const dataFull = document.querySelector('.mac-screen')?.getAttribute('data-full');
      const icons = Array.from(document.querySelectorAll('.dt-icon')).map(el => ({
        label: el.textContent,
        rect: el.getBoundingClientRect()
      }));
      const macOpenVisible = !!document.querySelector('.mac-open');
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        docOverflow,
        stage,
        crop,
        mac,
        screen,
        dataCrop,
        dataFull,
        macOpenVisible,
        iconsCount: icons.length,
        iconsInViewport: icons.filter(i => i.rect.right > 0 && i.rect.left < window.innerWidth).map(i => i.label)
      };
    });

    console.log(`\n=== ${name} (${vp.width}x${vp.height}) ===`);
    console.log(JSON.stringify(info, null, 2));

    // If mobile, click .mac-open
    if (name === 'mobile') {
      const openBtn = await page.$('.mac-open');
      if (openBtn) {
        await openBtn.click();
        await new Promise(r => setTimeout(r, 300));
        const rotBtn = await page.$('.mac-rotate button');
        if (rotBtn) {
          await rotBtn.click();
          await new Promise(r => setTimeout(r, 200));
        }
        const afterOpen = await page.evaluate(() => ({
          dataFull: document.querySelector('.mac-screen')?.getAttribute('data-full'),
          osStyle: document.querySelector('.os')?.getAttribute('style'),
          osCompact: document.querySelector('.os')?.getAttribute('data-compact'),
          macExitRect: document.querySelector('.mac-exit')?.getBoundingClientRect(),
        }));
        console.log('Mobile after mac-open:', JSON.stringify(afterOpen));
      }
    }

    // Open a desktop folder/file
    const iconCount = await page.$$eval('.dt-icon', els => els.length);
    if (iconCount > 0) {
      if (name === 'mobile') {
        await page.click('.dt-icon');
      } else {
        await page.click('.dt-icon', { clickCount: 2 });
      }
      await new Promise(r => setTimeout(r, 300));
      const winBefore = await page.evaluate(() => ({
        winCount: document.querySelectorAll('.win').length,
        tlCloseRect: document.querySelector('.tl-close')?.getBoundingClientRect(),
        sideDisplay: document.querySelector('.fd .side') ? getComputedStyle(document.querySelector('.fd .side')).display : null,
      }));
      console.log('After opening folder:', JSON.stringify(winBefore));

      if (winBefore.winCount > 0) {
        await page.click('.tl-close');
        await new Promise(r => setTimeout(r, 300));
        const winAfter = await page.evaluate(() => ({
          winCount: document.querySelectorAll('.win').length,
          dataFull: document.querySelector('.mac-screen')?.getAttribute('data-full'),
        }));
        console.log('After clicking .tl-close:', JSON.stringify(winAfter));
      }
    }

    console.log('Errors:', errors);
    await page.close();
  }
  await browser.close();
})();
