const fs = require('fs');

const indexHtml = fs.readFileSync('cloned_site/index.html', 'utf8');

// Find occurrences of MediScan, Outreach OS, Quelvyn AI, CloudFile Manager in index.html
const projects = ['MediScan', 'Outreach', 'Quelvyn', 'CloudFile'];

projects.forEach(p => {
  let idx = 0;
  console.log('=== ' + p + ' in index.html ===');
  while ((idx = indexHtml.indexOf(p, idx)) !== -1) {
    console.log(indexHtml.slice(Math.max(0, idx - 50), idx + 200));
    idx += p.length;
  }
});
