const fs = require('fs');

const anjanCleanB64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAIBAMAAAAo6JMLAAAAGFBMVEX///////z+/v7y7+7DopOkeGRTRkMYExI2WEtJAAAAKUlEQVR42mNQYmBi5jd5z/zZRYSJ4T0DswLXC6ZHDP8Yw94bMClcZAIAfacI+8aS5MUAAAAASUVORK5CYII=';
const cardCleanB64 = fs.readFileSync('scratch/card_clean_b64.txt', 'utf8').trim();

// Tanish portrait b64 in HTML:
// 1) In inline style href:
const oldPortraitHref = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAICAMAAADtGH4KAAAAJFBMVEUMCw4DAwYDBxwDDDUBFV0AGXMBJpxFQ0MAHoY7RWotMEVSUVT2+qgpAAAACXBIWXMAAAsSAAALEgHS3X78AAAAK0lEQVQImSXFxxEAIAwEsT0nUv/9Mhh9hGQeSTcRsijE2FHAWfkCT9T/7AIPqwB80miSzwAAAABJRU5ErkJggg==';
// 2) Tanish card b64 in HTML inline style href:
const oldCardHref = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAICAMAAAAADtGH4KAAAAY1BMVEUlHh3zn6r2SFXp2NfzZHKNX1MvKSr9PFa4dWfSgISmMD1DQEKvgYCDlpd6KzXglInZNUl8ODd9aGOoZFRcWFn/YGGMTEHgaVvZWVP/MVHR1dHBvLqieWukqabNdYP+b4fy5eQeBtd8AAAACXBIWXMAAAsSAAALEgHS3X78AAAAOklEQVQImQXBhwGAIBAAsaM+YEGwd/ef0oTjPj9jUCo+r0V6SDsD7kqCLiFrYd7GEC3r4mrX4sFPzQ9GLwJPWt7rpgAAAABJRU5ErkJggg==';

function updateHtmlFile(filePath) {
  console.log('=== Updating', filePath, '===');
  let html = fs.readFileSync(filePath, 'utf8');

  // Check and replace old portrait href
  console.log('oldPortraitHref count:', html.split(oldPortraitHref).length - 1);
  html = html.replaceAll(oldPortraitHref, anjanCleanB64);

  // Check and replace old card href
  console.log('oldCardHref count:', html.split(oldCardHref).length - 1);
  html = html.replaceAll(oldCardHref, cardCleanB64);

  // Check and replace TB®
  // In static HTML: (TB® — <!-- -->04<!-- -->)
  console.log('TB HTML count:', html.split('(TB® — <!-- -->04<!-- -->)').length - 1);
  html = html.replaceAll('(TB® — <!-- -->04<!-- -->)', '(AP® — <!-- -->04<!-- -->)');
  // In embedded RSC: (TB® —
  console.log('TB RSC count:', html.split('(TB® — ').length - 1);
  html = html.replaceAll('(TB® — ', '(AP® — ');

  // Check and replace 9.04
  console.log('9.04 count:', html.split('9.04').length - 1);
  html = html.replaceAll('9.04', '7.70');

  // Check and replace hobbies
  // Static HTML:
  const oldHobbyHtml = '<li class="rounded-pill bg-white/90 px-3 py-1.5 text-[0.8125rem] font-medium leading-tight text-ink backdrop-blur">Electric guitar (open to band offers)</li><li class="rounded-pill bg-white/90 px-3 py-1.5 text-[0.8125rem] font-medium leading-tight text-ink backdrop-blur">Astrophotography</li>';
  const newHobbyHtml = '<li class="rounded-pill bg-white/90 px-3 py-1.5 text-[0.8125rem] font-medium leading-tight text-ink backdrop-blur">Open source AI &amp; developer tools</li><li class="rounded-pill bg-white/90 px-3 py-1.5 text-[0.8125rem] font-medium leading-tight text-ink backdrop-blur">Autonomous systems &amp; robotics</li>';
  console.log('oldHobbyHtml count:', html.split(oldHobbyHtml).length - 1);
  html = html.replaceAll(oldHobbyHtml, newHobbyHtml);

  // RSC escaped hobbies:
  // "Electric guitar (open to band offers)" and "Astrophotography"
  console.log('Electric guitar count:', html.split('Electric guitar (open to band offers)').length - 1);
  html = html.replaceAll('Electric guitar (open to band offers)', 'Open source AI & developer tools');

  console.log('Astrophotography count:', html.split('Astrophotography').length - 1);
  html = html.replaceAll('Astrophotography', 'Autonomous systems & robotics');

  fs.writeFileSync(filePath, html, 'utf8');
  console.log('Saved', filePath);
}

updateHtmlFile('cloned_site/about.html');
updateHtmlFile('cloned_site/about/index.html');
