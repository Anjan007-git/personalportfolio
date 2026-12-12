const fs = require('fs');
const html = fs.readFileSync('cloned_site/index.html', 'utf8');

let idx = 0;
while ((idx = html.indexOf('/work/mediscan', idx)) !== -1) {
  console.log('Found /work/mediscan at offset', idx);
  console.log(html.substring(Math.max(0, idx - 100), Math.min(html.length, idx + 200)));
  idx += 14;
}
