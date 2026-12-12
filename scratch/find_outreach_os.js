const fs = require('fs');
const path = require('path');

function searchOutreach(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      searchOutreach(full);
    } else if (/\.(html|rsc|js|json)$/i.test(f)) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes('Outreach OS')) {
        console.log('Found "Outreach OS" in:', full);
      }
    }
  }
}

searchOutreach('cloned_site');
