const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/app/(site)/page-49b8b31183b97ce0.js', 'utf8');

let idx = 0;
while ((idx = content.indexOf('getContext', idx)) !== -1) {
  console.log('--- getContext at', idx, '---');
  console.log(content.substring(Math.max(0, idx - 150), Math.min(content.length, idx + 250)));
  idx += 10;
}
