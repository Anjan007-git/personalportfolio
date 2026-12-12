const fs = require('fs');

const caseStudies = [
  'cloned_site/work/mediscan.html',
  'cloned_site/work/outreach-os.html',
  'cloned_site/work/quelvyn-ai.html',
  'cloned_site/work/cloudfile-manager.html'
];

caseStudies.forEach(f => {
  if (!fs.existsSync(f)) return console.log(f, 'not found');
  const content = fs.readFileSync(f, 'utf8');
  console.log('===', f, '===');
  // find <dt class="text-meta mb-2 text-muted">Role</dt> or similar
  const roleIdx = content.indexOf('Role</dt>');
  if (roleIdx !== -1) {
    console.log(content.slice(roleIdx - 50, roleIdx + 250));
  } else {
    console.log('Role not found');
  }
});
