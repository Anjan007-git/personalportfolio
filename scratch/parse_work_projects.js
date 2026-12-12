const fs = require('fs');

const workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');

const idx = workRsc.indexOf('"projects":[');
let pEnd = workRsc.indexOf('],"categories"', idx);
console.log('projects array ends at:', pEnd);
const projectsJsonStr = workRsc.slice(idx + 11, pEnd + 1);
const projects = JSON.parse(projectsJsonStr);
console.log('Number of projects in work.rsc:', projects.length);
projects.forEach((p, i) => {
  console.log(`${i + 1}. id: ${p.id}, slug: ${p.slug}, title: ${p.title}, role: ${p.role}`);
});
