const fs = require('fs');

function inspectChunk(file) {
  const content = fs.readFileSync(file, 'utf8');
  const idx = content.indexOf('9.04');
  if (idx !== -1) {
    console.log('===', file, '===');
    console.log(content.slice(Math.max(0, idx - 100), idx + 100));
  }
}

inspectChunk('cloned_site/_next/static/chunks/4a9a213e.32af5d9e273c7a02.js');
inspectChunk('cloned_site/_next/static/chunks/5396.125e4c099f3c4f12.js');
