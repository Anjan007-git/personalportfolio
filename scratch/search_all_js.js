const fs = require('fs');
const path = require('path');

function searchDir(dir, pattern) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      searchDir(full, pattern);
    } else if (f.endsWith('.js')) {
      const content = fs.readFileSync(full, 'utf8');
      if (pattern.test(content)) {
        console.log('Found match in:', full);
      }
    }
  }
}

console.log('Searching for Tanish b64 prefix:');
searchDir('cloned_site/_next/static', /iVBORw0KGgoAAAANSUhEUgAAAAYAAAAIC/);

console.log('Searching for TB®:');
searchDir('cloned_site/_next/static', /TB®/);

console.log('Searching for 9.04:');
searchDir('cloned_site/_next/static', /9\.04/);

console.log('Searching for Electric guitar:');
searchDir('cloned_site/_next/static', /Electric guitar/);
