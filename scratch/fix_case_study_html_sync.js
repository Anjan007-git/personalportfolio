const fs = require('fs');

const files = [
  'cloned_site/work/mediscan.html', 'cloned_site/work/mediscan/index.html',
  'cloned_site/work/outreach-os.html', 'cloned_site/work/outreach-os/index.html',
  'cloned_site/work/quelvyn-ai.html', 'cloned_site/work/quelvyn-ai/index.html',
  'cloned_site/work/cloudfile-manager.html', 'cloned_site/work/cloudfile-manager/index.html'
];

const oldLi1 = '<strong class="font-medium">A guest web trigger.</strong> A phone screen with the same four choices, a required room number, voice activation and a swipe to confirm, so an alert can&#x27;t be sent by accident.';
const newLi1 = '<strong class="font-medium">Backend services.</strong> High-performance API endpoints providing secure data persistence and structured processing.';

const oldLi2 = '<strong class="font-medium">Overview dashboard</strong> for total, active, responding and resolved incidents, plus today&#x27;s count.';
const newLi2 = '<strong class="font-medium">Overview dashboard</strong> providing real-time activity status and key project metrics.';

for (const f of files) {
  let s = fs.readFileSync(f, 'utf8');
  let changed = false;
  if (s.includes(oldLi1)) {
    s = s.replaceAll(oldLi1, newLi1);
    changed = true;
  }
  if (s.includes(oldLi2)) {
    s = s.replaceAll(oldLi2, newLi2);
    changed = true;
  }
  if (changed) {
    fs.writeFileSync(f, s, 'utf8');
    console.log('Fixed leftover HTML text in', f);
  }
}
