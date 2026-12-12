const fs = require('fs');
const path = require('path');

function walk(dir) {
  let files = [];
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (f !== 'node_modules' && f !== '.git' && f !== 'scratch') {
        files = files.concat(walk(full));
      }
    } else if (f.endsWith('.html') || f.endsWith('.rsc')) {
      files.push(full);
    }
  }
  return files;
}

const files = walk('cloned_site');
console.log('Found', files.length, 'HTML and RSC files');

const oldReferences = [];
for (const f of files) {
  const content = fs.readFileSync(f, 'utf8');
  if (content.includes('0046eeb68b7d2d4d')) {
    oldReferences.push({ file: f, ref: '0046eeb68b7d2d4d' });
  }
}

console.log('Old chunk references (0046eeb68b7d2d4d):', oldReferences.length);
oldReferences.forEach(o => console.log('  ', o.file));
