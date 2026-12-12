const fs = require('fs');

const workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');

let idx = 0;
while ((idx = workRsc.indexOf('Filter by category', idx)) !== -1) {
  console.log('Context in work.rsc:');
  console.log(workRsc.slice(Math.max(0, idx - 100), idx + 300));
  idx += 18;
}
