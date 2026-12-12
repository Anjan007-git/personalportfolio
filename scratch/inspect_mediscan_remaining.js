const fs = require('fs');

const content = fs.readFileSync('cloned_site/work/mediscan.html', 'utf8');

let idx = 0;
while ((idx = content.indexOf('Full Stack Developer', idx)) !== -1) {
  console.log('Match at', idx, ':');
  console.log(content.slice(Math.max(0, idx - 40), idx + 80));
  idx += 20;
}
