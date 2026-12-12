const fs = require('fs');

const workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');
const lines = workRsc.split('\n');
lines.forEach((l, i) => {
  if (l.includes('"slug":"cloudfile-manager"')) {
    console.log(`Line ${i}: starts with "${l.slice(0, 40)}"`);
  }
});
