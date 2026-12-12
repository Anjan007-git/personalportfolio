const fs = require('fs');

const workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');

// Find the projects array in work.rsc
const idx = workRsc.indexOf('"projects":[');
if (idx !== -1) {
  const slice = workRsc.slice(idx, idx + 400);
  console.log('projects array starts at:', idx);
  console.log(slice);
} else {
  console.log('projects array not found');
}
