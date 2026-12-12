const fs = require('fs');

const workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');

const idx = workRsc.indexOf('"slug":"cloudfile-manager"');
const afterIdx = workRsc.indexOf('}]', idx);
console.log('After cloudfile:');
console.log(workRsc.slice(afterIdx, afterIdx + 300));
