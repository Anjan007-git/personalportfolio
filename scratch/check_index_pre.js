const fs = require('fs');
const html = fs.readFileSync('cloned_site/index.html', 'utf8');
console.log('Includes class="pre":', html.includes('class="pre"'));
console.log('Includes preloader-fallback:', html.includes('preloader-fallback.js'));
const idx = html.indexOf('preloader-fallback.js');
console.log('Around preloader-fallback:', html.slice(idx - 50, idx + 100));
