const fs = require('fs');

const chunkFile = 'cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js';
let content = fs.readFileSync(chunkFile, 'utf8');

const target = 'function U(e,t,r){if("pending"!==t.status)t.reason.enqueueModel(r);';
console.log('Found target?', content.includes(target));

if (content.includes(target)) {
  const replacement = 'function U(e,t,r){if("pending"!==t.status){if(!t.reason){console.error("ENQUEUE ERROR on chunk:",t,"status:",t.status,"value:",t.value,"data:",String(r).slice(0,120));return;}t.reason.enqueueModel(r);}';
  content = content.replace(target, replacement);
  fs.writeFileSync(chunkFile, content, 'utf8');
  console.log('Patched 1255 chunk with diagnostic log!');
}
