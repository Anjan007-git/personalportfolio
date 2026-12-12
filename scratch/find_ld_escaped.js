const fs = require('fs');

const indexHtml = fs.readFileSync('cloned_site/index.html', 'utf8');

const target = 'type\\":\\"application/ld+json';
let idx = 0;
while ((idx = indexHtml.indexOf(target, idx)) !== -1) {
  console.log('Match at', idx, ':');
  console.log(indexHtml.slice(Math.max(0, idx - 80), idx + 100));
  idx += target.length;
}
