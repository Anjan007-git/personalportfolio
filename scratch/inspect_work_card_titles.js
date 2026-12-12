const fs = require('fs');

const workHtml = fs.readFileSync('cloned_site/work.html', 'utf8');

const projects = ['MediScan', 'Outreach', 'Quelvyn', 'CloudFile'];

projects.forEach(p => {
  let idx = workHtml.indexOf('<h2 class="text-h3">' + (p === 'Outreach' ? 'Outreach OS' : p));
  if (idx !== -1) {
    console.log('=== Card for', p, '===');
    console.log(workHtml.slice(idx - 150, idx + 150));
  }
});
