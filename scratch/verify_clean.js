const fs = require('fs');
const path = require('path');

const patterns = [
  'MIT-WPU',
  'World Peace',
  'starkdigital.net',
  'stark digital',
  'tanishbhavsar',
  '9.04'
];

function scan(dir) {
  const list = fs.readdirSync(dir);
  for (const item of list) {
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      scan(full);
    } else {
      if (/\.(html|rsc|js|json|css|txt|md|svg)$/i.test(item)) {
        const content = fs.readFileSync(full, 'utf8');
        for (const s of patterns) {
          if (content.toLowerCase().includes(s.toLowerCase())) {
            // Check if 9.04 is the math constant in those 2 files
            if (s === '9.04' && (item.includes('4a9a213e') || item.includes('5396'))) continue;
            console.log(`Found "${s}" in ${full}`);
          }
        }
      }
    }
  }
}

scan('cloned_site');
console.log('Verification scan complete.');
