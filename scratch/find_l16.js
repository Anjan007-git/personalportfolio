const fs = require('fs');
const html = fs.readFileSync('cloned_site/index.html', 'utf8');

const regex = /\["\$","\$L16"[^\]]*\]/g;
let m;
while ((m = regex.exec(html)) !== null) {
  console.log(m[0]);
}
