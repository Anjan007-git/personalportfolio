const fs = require('fs');
const path = require('path');

function walk(dir) {
  let files = [];
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      files = files.concat(walk(full));
    } else if (f.endsWith('.js')) {
      files.push(full);
    }
  }
  return files;
}

const jsFiles = walk('cloned_site/_next/static/chunks');
const matches = [];
for (const f of jsFiles) {
  const content = fs.readFileSync(f, 'utf8');
  if (content.includes('0046eeb68b7d2d4d')) {
    matches.push(f);
  }
}

console.log('JS files referencing 0046eeb68b7d2d4d:', matches);
