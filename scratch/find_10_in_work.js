const fs = require('fs');

const workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');

// Find all occurrences of "10" in work.rsc
let idx = 0;
while ((idx = workRsc.indexOf('"10"', idx)) !== -1) {
  console.log('Context of "10" in work.rsc at', idx);
  console.log(workRsc.slice(Math.max(0, idx - 80), idx + 100));
  idx += 4;
}
