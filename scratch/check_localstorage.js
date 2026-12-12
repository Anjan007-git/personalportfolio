const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7333.js', 'utf8');

let idx = 0;
while ((idx = content.indexOf('localStorage', idx)) !== -1) {
  console.log('--- localStorage at', idx, '---');
  console.log(content.substring(Math.max(0, idx - 100), Math.min(content.length, idx + 150)));
  idx += 12;
}
