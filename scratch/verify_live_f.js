module.paths.push('C:/Users/anjan/.gemini/antigravity/brain/4563f600-00d7-4102-8553-b876eb4592a1/scratch/node_modules');
const puppeteer = require('puppeteer');

const baseUrl = 'https://personalportfoliozz.vercel.app';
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
    console.log(`Connecting to LIVE production: ${baseUrl}`);
    const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
    let totalErrors = 0;

    for (const route of routes) {
        const page = await browser.newPage();
        const pageErrors = [];

        page.on('console', msg => {
            if (msg.type() === 'error') pageErrors.push('[CONSOLE]: ' + msg.text());
        });
        page.on('pageerror', err => {
            pageErrors.push('[PAGEERROR]: ' + (err.stack || err.message));
        });

        const url = baseUrl + route;
        const res = await page.goto(url, { waitUntil: 'domcontentloaded' });
        await new Promise(r => setTimeout(r, 1500));

        const content = await page.content();
        const hasAppError = content.includes('Application error') || content.includes('__next_error__');
        const hasLoadedChunkF = content.includes('1255-0046eeb68b7d2d4f.js');
        const hasAnjan = content.includes('Anjan Prajapati');

        console.log(`Live Route ${route.padEnd(25)} -> Status: ${res.status()} | ChunkF: ${hasLoadedChunkF} | Anjan: ${hasAnjan} | AppErr: ${hasAppError} | Errs: ${pageErrors.length}`);

        if (res.status() !== 200 || hasAppError || pageErrors.length > 0 || !hasLoadedChunkF) {
            console.error(`  FAIL ON LIVE ${route}!`, pageErrors);
            totalErrors++;
        }

        await page.close();
    }

    await browser.close();

    if (totalErrors === 0) {
        console.log('\n>>> ALL 8 LIVE PRODUCTION ROUTES PASSED PERFECTLY WITH ZERO APPLICATION ERRORS! <<<');
    } else {
        console.error(`\n>>> FAILED: ${totalErrors} live routes failed! <<<`);
        process.exit(1);
    }
})();
