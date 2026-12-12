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
let updated = 0;

for (const f of files) {
  let content = fs.readFileSync(f, 'utf8');
  if (content.includes('1255-0046eeb68b7d2d4e.js')) {
    content = content.replaceAll('1255-0046eeb68b7d2d4e.js', '1255-0046eeb68b7d2d4f.js');
    fs.writeFileSync(f, content);
    updated++;
    console.log('Updated:', f);
  }
}

console.log(`Updated ${updated} files.`);
