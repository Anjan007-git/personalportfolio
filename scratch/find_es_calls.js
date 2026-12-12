const fs = require('fs');

const chunk = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js', 'utf8');

let idx = 0;
while ((idx = chunk.indexOf('es(', idx)) !== -1) {
  console.log('Call to es at', idx, ':');
  console.log(chunk.slice(Math.max(0, idx - 50), idx + 100));
  idx += 3;
}
