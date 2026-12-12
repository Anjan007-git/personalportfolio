const fs = require('fs');

const workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');

const idx = workRsc.indexOf('"slug":"cloudfile-manager"');
console.log(workRsc.slice(idx, idx + 800));
