const fs = require('fs');

const caseStudies = [
  'cloned_site/work/mediscan.html',
  'cloned_site/work/outreach-os.html',
  'cloned_site/work/quelvyn-ai.html',
  'cloned_site/work/cloudfile-manager.html'
];

caseStudies.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  console.log('===', f, '===');
  const h1Idx = content.indexOf('<h1');
  if (h1Idx !== -1) {
    console.log(content.slice(h1Idx, h1Idx + 350));
  }
});
