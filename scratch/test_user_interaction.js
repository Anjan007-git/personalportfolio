module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    const errors = [];
    page.on('console', msg => {
        if (msg.type() === 'error') errors.push('[CONSOLE]: ' + msg.text());
    });
    page.on('pageerror', err => {
        errors.push('[PAGEERROR]: ' + (err.stack || err.message));
    });

    console.log('1. Loading homepage...');
    await page.goto('https://personalportfoliozz.vercel.app/', { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 2000));

    // Scroll down and up
    console.log('2. Scrolling...');
    await page.evaluate(async () => {
        for (let i = 0; i < 5; i++) {
            window.scrollBy(0, 800);
            await new Promise(r => setTimeout(r, 200));
        }
        window.scrollTo(0, 0);
    });
    await new Promise(r => setTimeout(r, 1000));

    // Click Work navigation link
    console.log('3. Clicking Work link...');
    const workLink = await page.$('a[href="/work"]');
    if (workLink) {
        await workLink.click();
        await new Promise(r => setTimeout(r, 2000));
        console.log('Current URL after Work click:', page.url());
    } else {
        console.log('Work link not found directly, looking for links...');
    }

    // Check if error appeared
    let content = await page.content();
    console.log('Has app error after Work click:', content.includes('Application error'));

    // Click About navigation link
    console.log('4. Clicking About link...');
    const aboutLink = await page.$('a[href="/about"]');
    if (aboutLink) {
        await aboutLink.click();
        await new Promise(r => setTimeout(r, 2000));
        console.log('Current URL after About click:', page.url());
    }
    content = await page.content();
    console.log('Has app error after About click:', content.includes('Application error'));

    // Click Contact navigation link
    console.log('5. Clicking Contact link...');
    const contactLink = await page.$('a[href="/contact"]');
    if (contactLink) {
        await contactLink.click();
        await new Promise(r => setTimeout(r, 2000));
        console.log('Current URL after Contact click:', page.url());
    }
    content = await page.content();
    console.log('Has app error after Contact click:', content.includes('Application error'));

    // Click back to Home
    console.log('6. Clicking Home link...');
    const homeLink = await page.$('a[href="/"]');
    if (homeLink) {
        await homeLink.click();
        await new Promise(r => setTimeout(r, 2000));
        console.log('Current URL after Home click:', page.url());
    }
    content = await page.content();
    console.log('Has app error after Home click:', content.includes('Application error'));

    console.log('Total recorded errors during interactions:', errors.length);
    errors.forEach(e => console.log('  ', e));

    await browser.close();
})();
