const fs = require('fs');
const path = require('path');

function checkHtmlFiles(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      checkHtmlFiles(full);
    } else if (f.endsWith('.html')) {
      const content = fs.readFileSync(full, 'utf8');
      const matches = content.match(/([0-9a-f]+):T([0-9a-f]+),/gi);
      if (matches) {
        console.log(`Found :T in ${full}:`, matches);
      }
    }
  }
}

checkHtmlFiles('cloned_site');
