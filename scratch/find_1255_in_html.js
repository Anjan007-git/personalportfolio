const fs = require('fs');
const path = require('path');

function walk(dir) {
  let files = [];
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      files = files.concat(walk(full));
    } else if (f.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

const htmlFiles = walk('cloned_site');
console.log('Total HTML files:', htmlFiles.length);

const matchedHtml = [];
for (const f of htmlFiles) {
  const content = fs.readFileSync(f, 'utf8');
  if (content.includes('1255-0046eeb68b7d2d4e.js')) {
    matchedHtml.push(f);
  }
}
console.log('Matches in HTML:', matchedHtml.length);
matchedHtml.forEach(f => console.log(' ', f));
