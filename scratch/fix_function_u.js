const fs = require('fs');

const file = 'cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4d.js';
let content = fs.readFileSync(file, 'utf8');

// Find function U(e,t,r)
const idx = content.indexOf('function U(e,t,r){');
console.log('Function U index:', idx);
console.log(content.slice(idx, idx + 180));

// Replace function U with safe check
const oldCode = content.slice(idx, content.indexOf('function D(', idx));
console.log('Old function U:\n', oldCode);

const newCode = 'function U(e,t,r){if("pending"!==t.status){if(t.reason&&typeof t.reason.enqueueModel==="function")t.reason.enqueueModel(r);}else{var n=t.value,u=t.reason;t.status="resolved_model",t.value=r,t.reason=e,null!==n&&(I(t),A(t,n,u))}}';

content = content.replace(oldCode, newCode);
fs.writeFileSync(file, content, 'utf8');
console.log('Successfully installed safe function U in 1255 chunk!');
