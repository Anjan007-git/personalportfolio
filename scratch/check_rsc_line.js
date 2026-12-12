const fs = require('fs');
const rsc = fs.readFileSync('cloned_site/about.rsc', 'utf8');

const lines = rsc.split('\n');
lines.forEach((line, i) => {
  if (line.includes('Blue Rim Light Portrait')) {
    console.log(`Line ${i}: starts with "${line.slice(0, 30)}", length: ${line.length}`);
  }
});
