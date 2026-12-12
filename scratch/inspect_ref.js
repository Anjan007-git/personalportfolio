const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log('Navigating to https://tanishbhavsar.vercel.app ...');
  await page.goto('https://tanishbhavsar.vercel.app', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await new Promise(r => setTimeout(r, 4000));

  // Extract structure, sections, CSS variables, fonts, colors
  const info = await page.evaluate(() => {
    const rootStyle = getComputedStyle(document.documentElement);
    const bodyStyle = getComputedStyle(document.body);
    const sections = Array.from(document.querySelectorAll('main section, footer')).map((s, idx) => {
      const st = getComputedStyle(s);
      return {
        index: idx,
        tag: s.tagName,
        id: s.id,
        className: s.className,
        dataTone: s.getAttribute('data-tone'),
        bg: st.backgroundColor,
        color: st.color,
        headings: Array.from(s.querySelectorAll('h1, h2, h3')).map(h => ({
          tag: h.tagName,
          text: h.innerText.replace(/\s+/g, ' ').trim().slice(0, 120),
          fontSize: getComputedStyle(h).fontSize,
          fontFamily: getComputedStyle(h).fontFamily
        }))
      };
    });

    const navLinks = Array.from(document.querySelectorAll('header a, nav a')).map(a => ({
      text: a.innerText.trim(),
      href: a.getAttribute('href')
    }));

    return {
      title: document.title,
      bodyBg: bodyStyle.backgroundColor,
      bodyColor: bodyStyle.color,
      bodyFont: bodyStyle.fontFamily,
      sections,
      navLinks
    };
  });

  fs.writeFileSync('scratch/ref_structure.json', JSON.stringify(info, null, 2));
  console.log('Saved scratch/ref_structure.json');
  console.log('Sections count:', info.sections.length);

  // Take screenshots at top, 25%, 50%, 75%, bottom
  const totalHeight = await page.evaluate(() => document.body.scrollHeight);
  console.log('Total scrollHeight:', totalHeight);
  await page.screenshot({ path: 'scratch/ref_top.png' });
  await page.evaluate(y => window.scrollTo(0, y), Math.floor(totalHeight * 0.35));
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: 'scratch/ref_mid1.png' });
  await page.evaluate(y => window.scrollTo(0, y), Math.floor(totalHeight * 0.65));
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: 'scratch/ref_mid2.png' });
  await page.evaluate(y => window.scrollTo(0, y), Math.floor(totalHeight * 0.88));
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: 'scratch/ref_footer.png' });

  await browser.close();
})();
