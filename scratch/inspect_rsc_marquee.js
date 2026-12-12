const fs = require('fs');

function inspect(file, escaped) {
  const txt = fs.readFileSync(file, 'utf8');
  const marker = escaped
    ? 'toolkit-track\\",\\"aria-label\\":\\"Key skills and technologies\\",\\"children\\":['
    : 'toolkit-track","aria-label":"Key skills and technologies","children":[';
  const idx = txt.indexOf(marker);
  console.log(file, 'marker idx:', idx);
  if (idx >= 0) {
    console.log(txt.slice(idx, idx + 400));
  }
}

inspect('cloned_site/index.rsc', false);
inspect('cloned_site/index.html', true);
