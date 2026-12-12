const fs = require('fs');

const files = [
  'cloned_site/work/mediscan.html', 'cloned_site/work/mediscan/index.html', 'cloned_site/work/mediscan.rsc',
  'cloned_site/work/outreach-os.html', 'cloned_site/work/outreach-os/index.html', 'cloned_site/work/outreach-os.rsc',
  'cloned_site/work/quelvyn-ai.html', 'cloned_site/work/quelvyn-ai/index.html', 'cloned_site/work/quelvyn-ai.rsc',
  'cloned_site/work/cloudfile-manager.html', 'cloned_site/work/cloudfile-manager/index.html', 'cloned_site/work/cloudfile-manager.rsc'
];

for (const f of files) {
  let s = fs.readFileSync(f, 'utf8');
  if (s.includes('150 ms')) {
    s = s.replaceAll('150 ms', '3 s');
    fs.writeFileSync(f, s, 'utf8');
    console.log('Synced 150 ms -> 3 s in', f);
  }
}
