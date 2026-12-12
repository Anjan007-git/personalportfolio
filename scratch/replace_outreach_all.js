const fs = require('fs');
const path = require('path');

function replaceOutreach(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      replaceOutreach(full);
    } else if (/\.(html|rsc|json)$/i.test(f)) {
      let content = fs.readFileSync(full, 'utf8');
      if (content.includes('Outreach OS')) {
        content = content.replaceAll('Outreach OS', 'OutreachOS');
        fs.writeFileSync(full, content, 'utf8');
        console.log('Replaced Outreach OS in', full);
      }
    }
  }
}

replaceOutreach('cloned_site');
