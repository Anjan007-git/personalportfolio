const fs = require('fs');

const indexHtml = fs.readFileSync('cloned_site/index.html', 'utf8');

const target = '$9';
let idx = 0;
while ((idx = indexHtml.indexOf(target, idx)) !== -1) {
  console.log(`Match for $9 at ${idx}:`);
  console.log(indexHtml.slice(Math.max(0, idx - 40), idx + 60));
  idx += target.length;
}
