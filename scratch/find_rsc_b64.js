const fs = require('fs');
const rsc = fs.readFileSync('cloned_site/about.rsc', 'utf8');

const matches = rsc.match(/data:image\/[^"]+/g);
console.log('Matches in about.rsc:');
if (matches) {
  matches.forEach((m, i) => console.log(i, m.slice(0, 100)));
} else {
  console.log('No matches');
}
