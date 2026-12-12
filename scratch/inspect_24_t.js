const fs = require('fs');

const rsc = fs.readFileSync('cloned_site/index.rsc', 'utf8');

const tIdx = rsc.indexOf('24:T563,');
console.log('tIdx for 24:T563:', tIdx);
const chunkData = rsc.slice(tIdx + '24:T563,'.length);
console.log('First 60 chars of data:\n', chunkData.slice(0, 60));
const expectedLen = parseInt('563', 16);
console.log('expectedLen:', expectedLen);
console.log('Chars around expectedLen:\n', chunkData.slice(expectedLen - 20, expectedLen + 40));
