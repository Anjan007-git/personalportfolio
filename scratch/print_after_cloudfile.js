const fs = require('fs');

const workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');

const idx = workRsc.indexOf('Client-server architecture featuring a React');
console.log(workRsc.slice(idx, idx + 600));
