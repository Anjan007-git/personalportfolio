const fs = require('fs');
const path = require('path');

const oldStrings = [
  'SXFxxEAIAwEsT0nUv', // distinct part of old portrait base64
  'Y1BMVEUlHh3zn6r2S', // distinct part of old card base64
  'cooked_guitarist',
  'Tanish',
  'Bhavsar',
  'TB®'
];

function scan(dir) {
  const list = fs.readdirSync(dir);
  for (const item of list) {
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      scan(full);
    } else {
      // only check text-like files
      if (/\.(html|rsc|js|json|css|txt|md|svg)$/i.test(item)) {
        const content = fs.readFileSync(full, 'utf8');
        for (const s of oldStrings) {
          if (content.includes(s)) {
            console.log(`Found "${s}" in ${full}`);
          }
        }
      }
    }
  }
}

scan('cloned_site');
console.log('Scan complete.');
