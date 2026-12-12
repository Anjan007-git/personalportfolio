const fs = require('fs');

const indexHtml = fs.readFileSync('cloned_site/index.html', 'utf8');

const targets = ['"9:', '\n9:'];
targets.forEach(t => {
  let idx = 0;
  while ((idx = indexHtml.indexOf(t, idx)) !== -1) {
    console.log(`Match for ${JSON.stringify(t)} at ${idx}:`);
    console.log(indexHtml.slice(Math.max(0, idx - 40), idx + 80));
    idx += t.length;
  }
});
