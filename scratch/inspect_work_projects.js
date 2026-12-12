const fs = require('fs');

const workHtml = fs.readFileSync('cloned_site/work.html', 'utf8');

console.log('=== Header & Counts in work.html ===');
const h1Idx = workHtml.indexOf('<h1');
if (h1Idx !== -1) {
  console.log(workHtml.slice(h1Idx, h1Idx + 400));
}

const filterIdx = workHtml.indexOf('All ');
if (filterIdx !== -1) {
  console.log(workHtml.slice(filterIdx - 50, filterIdx + 200));
}

console.log('=== Projects in work.html ===');
const projects = ['MediScan', 'Outreach', 'Quelvyn', 'CloudFile'];
projects.forEach(p => {
  let idx = 0;
  console.log('--- ' + p + ' ---');
  while ((idx = workHtml.indexOf(p, idx)) !== -1) {
    console.log(workHtml.slice(Math.max(0, idx - 50), idx + 200));
    idx += p.length;
  }
});
