const fs = require('fs');
const path = require('path');

function searchReadableStream(dir) {
  const list = fs.readdirSync(dir);
  for (const item of list) {
    const full = path.join(dir, item);
    if (fs.statSync(full).isDirectory()) {
      searchReadableStream(full);
    } else if (item.endsWith('.js')) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes('createFromReadableStream')) {
        console.log('Found createFromReadableStream in:', full);
        let idx = 0;
        while ((idx = content.indexOf('createFromReadableStream', idx)) !== -1) {
          console.log(' ', content.slice(Math.max(0, idx - 40), idx + 80));
          idx += 25;
        }
      }
    }
  }
}

searchReadableStream('cloned_site/_next/static/chunks');
