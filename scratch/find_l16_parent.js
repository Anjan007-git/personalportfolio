const fs = require('fs');
const html = fs.readFileSync('cloned_site/index.html', 'utf8');

const target = '"$L16"';
let pos = 0;
while (true) {
  const idx = html.indexOf(target, pos);
  if (idx === -1) break;
  console.log(`Match at ${idx}:`);
  console.log(html.slice(Math.max(0, idx - 150), idx + 250));
  pos = idx + target.length;
}
