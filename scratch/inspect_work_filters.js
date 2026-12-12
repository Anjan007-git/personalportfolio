const fs = require('fs');

const workHtml = fs.readFileSync('cloned_site/work.html', 'utf8');

const roleGroupIdx = workHtml.indexOf('role="group"');
if (roleGroupIdx !== -1) {
  console.log(workHtml.slice(roleGroupIdx, roleGroupIdx + 600));
}
