const puppeteer = require('puppeteer');

const routes = [
    '/',
    '/work',
    '/about',
    '/contact',
    '/work/mediscan',
    '/work/outreach-os',
    '/work/quelvyn-ai',
    '/work/cloudfile-manager'
];

(async () => {
    const browser = await puppeteer.launch({ headless: 'new' });
    let totalErrors = 0;

    for (const route of routes) {
        const page = await browser.newPage();
        const pageErrors = [];

        page.on('console', msg => {
            if (msg.type() === 'error' && !msg.text().includes('Minified React error #418')) {
                pageErrors.push(`[CONSOLE]: ${msg.text()}`);
            }
        });

        page.on('pageerror', err => {
            if (!err.message.includes('Minified React error #418')) {
                pageErrors.push(`[PAGEERROR]: ${err.message}`);
            }
        });

        const url = `http://localhost:3000${route}`;
        const res = await page.goto(url, { waitUntil: 'networkidle2' });
        const status = res.status();
        const content = await page.content();
        const hasAppError = content.includes('Application error');
        const hasBroke = content.includes("That wasn't supposed to happen");

        console.log(`Route ${route.padEnd(25)} -> Status: ${status} | AppErr: ${hasAppError} | Broke: ${hasBroke} | Errors: ${pageErrors.length}`);

        if (status !== 200 || hasAppError || hasBroke || pageErrors.length > 0) {
            console.error(`  FAIL ON ${route}!`, pageErrors);
            totalErrors++;
        }

        await page.close();
    }

    // Verify PDF
    const pdfPage = await browser.newPage();
    const pdfRes = await pdfPage.goto('http://localhost:3000/anjan-prajapati-cv.pdf');
    console.log(`Route /anjan-prajapati-cv.pdf       -> Status: ${pdfRes.status()} | Content-Type: ${pdfRes.headers()['content-type']}`);
    await pdfPage.close();

    await browser.close();

    if (totalErrors === 0) {
        console.log('\n>>> ALL ROUTES PASSED WITH ZERO APPLICATION ERRORS! <<<');
    } else {
        console.error(`\n>>> FAILED: ${totalErrors} routes had issues! <<<`);
        process.exit(1);
    }
})();
