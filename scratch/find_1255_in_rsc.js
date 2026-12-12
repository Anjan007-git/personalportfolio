const fs = require('fs');
const path = require('path');

function walk(dir) {
  let files = [];
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      files = files.concat(walk(full));
    } else if (f.endsWith('.rsc')) {
      files.push(full);
    }
  }
  return files;
}

const rscFiles = walk('cloned_site');
console.log('Total RSC files:', rscFiles.length);

for (const f of rscFiles) {
  const content = fs.readFileSync(f, 'utf8');
  if (content.includes('1255-0046eeb68b7d2d4')) {
    console.log('Matches in', f);
  }
}
