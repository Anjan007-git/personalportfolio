const fs = require('fs');

const rsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');

function inspectChunk(tag, hex) {
  const tIdx = rsc.indexOf(tag);
  console.log(`=== ${tag} ===`);
  if (tIdx === -1) return console.log('Not found');
  const chunkData = rsc.slice(tIdx + tag.length);
  const expectedLen = parseInt(hex, 16);
  console.log('expectedLen:', expectedLen);
  console.log('Chars around expectedLen:\n', chunkData.slice(expectedLen - 20, expectedLen + 40));
}

inspectChunk('14:T58b,', '58b');
inspectChunk('19:T925,', '925');
