const fs = require('fs');

const js = fs.readFileSync('cloned_site/_next/static/chunks/app/(site)/page-49b8b31183b97ce0.js', 'utf8');
const i = js.indexOf('Selected work');
console.log('Selected work in page chunk:', i);
if (i >= 0) console.log(js.slice(Math.max(0, i - 250), i + 400));

const h = fs.readFileSync('cloned_site/index.html', 'utf8');
const s = h.indexOf('<section id="work"');
const b = h.indexOf('MediScan', s);
console.log('\nSSR <section id="work"> header:\n', h.slice(s, b));
