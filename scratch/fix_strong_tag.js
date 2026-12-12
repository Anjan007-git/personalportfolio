const fs = require('fs');

const files = [
  'cloned_site/work/mediscan.html', 'cloned_site/work/mediscan/index.html',
  'cloned_site/work/quelvyn-ai.html', 'cloned_site/work/quelvyn-ai/index.html',
  'cloned_site/work/cloudfile-manager.html', 'cloned_site/work/cloudfile-manager/index.html',
  'cloned_site/work/outreach-os.html', 'cloned_site/work/outreach-os/index.html'
];

const target = '<strong class="font-medium">Client interface. A responsive web frontend allowing instant search, category navigation, and structured data viewing.</li>';
const replacement = '<strong class="font-medium">Client interface.</strong> A responsive web frontend allowing instant search, category navigation, and structured data viewing.</li>';

for (const f of files) {
  let s = fs.readFileSync(f, 'utf8');
  if (s.includes(target)) {
    s = s.replaceAll(target, replacement);
    fs.writeFileSync(f, s, 'utf8');
    console.log('Fixed missing </strong> in', f);
  }
}
