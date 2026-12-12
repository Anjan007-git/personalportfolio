const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4e.js', 'utf8');
let idx = 0;
while ((idx = content.indexOf('57150', idx)) !== -1) {
  console.log('Found 57150 at offset', idx);
  console.log(content.substring(Math.max(0, idx - 100), Math.min(content.length, idx + 150)));
  idx += 5;
}
