const fs = require('fs');
const path = require('path');

const targetRoles = [
  'Frontend & Full Stack Developer',
  'Frontend &amp; Full Stack Developer',
  'Full Stack Developer',
  'Agentic AI Developer'
];

function scanFiles(dir) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      scanFiles(full);
    } else if (/\.(html|rsc|js|json)$/i.test(f)) {
      const content = fs.readFileSync(full, 'utf8');
      targetRoles.forEach(r => {
        if (content.includes(r)) {
          console.log(`Found "${r}" in ${full}`);
        }
      });
    }
  }
}

scanFiles('cloned_site');
