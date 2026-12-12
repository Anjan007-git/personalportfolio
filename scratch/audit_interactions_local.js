module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push('[CONSOLE ERROR]: ' + msg.text());
  });
  page.on('pageerror', err => {
    errors.push('[PAGE ERROR]: ' + (err.stack || err.message));
  });

  console.log('1. Testing Homepage load and card hover...');
  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));

  // Hover over project cards
  await page.evaluate(() => {
    const cards = document.querySelectorAll('a[href^="/work/"]');
    cards.forEach(c => {
      c.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
      c.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    });
  });
  console.log('  Cards hovered successfully.');

  // 2. Click project card 01 (MediScan)
  console.log('2. Clicking MediScan card link...');
  const mediscanLink = await page.$('a[href="/work/mediscan"]');
  if (mediscanLink) {
    await mediscanLink.click();
    await new Promise(r => setTimeout(r, 1500));
    console.log('  Navigated to:', page.url());
    const title = await page.title();
    console.log('  Page Title:', title);
  }

  // 3. Navigate to /work and click OutreachOS
  console.log('3. Navigating to /work...');
  await page.goto('http://localhost:3000/work', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));
  const outreachLink = await page.$('a[href="/work/outreach-os"]');
  if (outreachLink) {
    await outreachLink.click();
    await new Promise(r => setTimeout(r, 1500));
    console.log('  Navigated to:', page.url());
    console.log('  Page Title:', await page.title());
  }

  // 4. Navigate to /contact and test form submission
  console.log('4. Testing Contact Form on /contact...');
  await page.goto('http://localhost:3000/contact', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1200));

  const inputs = await page.$$('input, textarea');
  console.log('  Found', inputs.length, 'form inputs/fields');

  if (inputs.length > 0) {
    for (const input of inputs) {
      const type = await page.evaluate(el => el.type || el.tagName.toLowerCase(), input);
      const name = await page.evaluate(el => el.name || el.id || el.placeholder, input);
      if (type === 'email' || name.toLowerCase().includes('email')) {
        await input.type('test@example.com');
      } else if (type === 'text' || name.toLowerCase().includes('name')) {
        await input.type('Audit Tester');
      } else if (type === 'textarea' || name.toLowerCase().includes('message')) {
        await input.type('This is an automated audit test message.');
      }
    }

    const submitBtn = await page.$('button[type="submit"], button');
    if (submitBtn) {
      console.log('  Submitting contact form...');
      await submitBtn.click();
      await new Promise(r => setTimeout(r, 1500));
      console.log('  Form submitted.');
    }
  }

  // 5. Navigate to /about
  console.log('5. Navigating to /about...');
  await page.goto('http://localhost:3000/about', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1000));
  const aboutTitle = await page.title();
  const hasPortrait = await page.evaluate(() => {
    const img = document.querySelector('img[alt*="Anjan"], img[alt*="Portrait"]');
    return img ? { alt: img.alt, src: img.src, complete: img.complete } : null;
  });
  console.log('  About Page Title:', aboutTitle);
  console.log('  About Portrait:', hasPortrait);

  console.log('\n--- Interactive Audit Errors Summary ---');
  console.log('Total errors encountered:', errors.length);
  errors.forEach(e => console.log(' ', e));

  await browser.close();

  if (errors.length === 0) {
    console.log('>>> INTERACTIVE AUDIT PASSED WITH ZERO ERRORS! <<<');
  } else {
    process.exit(1);
  }
})();
