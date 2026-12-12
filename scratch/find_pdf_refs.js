const fs = require('fs');
const path = require('path');

function searchPdf(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      searchPdf(full);
    } else if (/\.(html|rsc|js|json)$/i.test(f)) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes('.pdf')) {
        console.log('Found .pdf in:', full);
        let idx = 0;
        while ((idx = content.indexOf('.pdf', idx)) !== -1) {
          console.log(' ', content.slice(Math.max(0, idx - 40), idx + 20));
          idx += 4;
        }
      }
    }
  }
}

searchPdf('cloned_site');
