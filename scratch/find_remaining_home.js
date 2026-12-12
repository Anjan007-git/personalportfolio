const fs = require('fs');

function showMatches(f, target) {
  const content = fs.readFileSync(f, 'utf8');
  let idx = 0;
  while ((idx = content.indexOf(target, idx)) !== -1) {
    console.log(`[${f}] ${target} at ${idx}:`);
    console.log(content.slice(Math.max(0, idx - 50), idx + target.length + 50));
    idx += target.length;
  }
}

showMatches('cloned_site/index.html', 'Frontend &');
showMatches('cloned_site/index.html', 'Agentic AI Developer');
showMatches('cloned_site/index.html', 'Full Stack Developer');
showMatches('cloned_site/index.rsc', 'Full Stack Developer');
