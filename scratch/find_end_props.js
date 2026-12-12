const fs = require('fs');

const workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');

const idx = workRsc.indexOf('\"slug\":\"cloudfile-manager\"');
const nextBrace = workRsc.indexOf('}]}\n', idx);
console.log('End of component props at:', nextBrace);
console.log(workRsc.slice(nextBrace - 150, nextBrace + 100));
