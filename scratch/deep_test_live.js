module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
    const tests = [
        { name: 'Desktop Standard (1920x1080)', vp: { width: 1920, height: 1080 } },
        { name: 'Laptop Standard (1366x768)', vp: { width: 1366, height: 768 } },
        { name: 'Mobile iPhone 14 (390x844)', vp: { width: 390, height: 844, isMobile: true, hasTouch: true } },
        { name: 'Mobile Android (412x915)', vp: { width: 412, height: 915, isMobile: true, hasTouch: true } },
        { name: 'Tablet iPad (820x1180)', vp: { width: 820, height: 1180, isMobile: true, hasTouch: true } },
    ];

    for (const t of tests) {
        console.log(`\n=== Running Test: ${t.name} ===`);
        const page = await browser.newPage();
        await page.setViewport(t.vp);

        const pageErrors = [];
        page.on('console', msg => {
            if (msg.type() === 'error') pageErrors.push('[CONSOLE]: ' + msg.text());
        });
        page.on('pageerror', err => {
            pageErrors.push('[PAGEERROR]: ' + (err.stack || err.message));
        });

        await page.goto('https://personalportfoliozz.vercel.app/', { waitUntil: 'domcontentloaded' });
        await new Promise(r => setTimeout(r, 1500));

        // Test hover / mouse move over all project cards
        await page.evaluate(async () => {
            const cards = document.querySelectorAll('a, button, [data-card], .card');
            for (const c of cards) {
                c.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
                c.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
                await new Promise(r => setTimeout(r, 20));
            }
        });

        // Test scrolling all the way to bottom and back
        await page.evaluate(async () => {
            const h = document.body.scrollHeight;
            for (let y = 0; y < h; y += 400) {
                window.scrollTo(0, y);
                await new Promise(r => setTimeout(r, 50));
            }
            window.scrollTo(0, 0);
        });

        await new Promise(r => setTimeout(r, 1000));

        const content = await page.content();
        const hasAppErr = content.includes('Application error') || content.includes('__next_error__');
        console.log(`Result for ${t.name}: AppError=${hasAppErr}, ErrorsCount=${pageErrors.length}`);
        if (pageErrors.length > 0) {
            pageErrors.forEach(e => console.log('  ', e));
        }
        await page.close();
    }

    await browser.close();
    console.log('\nAll viewport tests completed.');
})();
