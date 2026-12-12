const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/1255-0046eeb68b7d2d4e.js', 'utf8');

const m88785 = content.indexOf('88785:');
if (m88785 !== -1) {
  console.log('--- 88785 ---');
  console.log(content.substring(m88785, m88785 + 1200));
}

const m28890 = content.indexOf('28890:');
if (m28890 !== -1) {
  console.log('--- 28890 ---');
  console.log(content.substring(m28890, m28890 + 1200));
}
