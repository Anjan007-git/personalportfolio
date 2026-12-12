const fs = require('fs');
const html = fs.readFileSync('cloned_site/index.html', 'utf8');

let pos = 0;
while (true) {
  const idx = html.indexOf('$L16', pos);
  if (idx === -1) break;
  console.log('--- Found $L16 at pos', idx, '---');
  console.log(html.slice(Math.max(0, idx - 80), idx + 120));
  pos = idx + 4;
}
