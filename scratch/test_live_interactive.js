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

    console.log('1. Loading live homepage...');
    await page.goto('https://personalportfoliozz.vercel.app/', { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 2000));

    // Scroll through full page
    console.log('2. Scrolling...');
    await page.evaluate(async () => {
        for (let i = 0; i < 6; i++) {
            window.scrollBy(0, 700);
            await new Promise(r => setTimeout(r, 150));
        }
        window.scrollTo(0, 0);
    });
    await new Promise(r => setTimeout(r, 1000));

    // Hover over elements
    console.log('3. Hovering over cards & interactive elements...');
    await page.evaluate(async () => {
        const elements = document.querySelectorAll('a, button, [data-card]');
        for (const el of elements) {
            el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
            el.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
        }
    });

    // Check if error occurred
    const content = await page.content();
    const hasError = content.includes('Application error') || content.includes('__next_error__');

    console.log('\n--- Live Production Interactive Test Result ---');
    console.log('Has Application Error:', hasError);
    console.log('Console/Page Errors Count:', errors.length);
    errors.forEach(e => console.log('  ', e));

    await browser.close();

    if (hasError || errors.length > 0) {
        process.exit(1);
    }
})();
