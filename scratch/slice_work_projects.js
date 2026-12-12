const fs = require('fs');

const workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');

const idx = workRsc.indexOf('"projects":[');
console.log('projects array slice:');
console.log(workRsc.slice(idx, idx + 2000));
