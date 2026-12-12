const fs = require('fs');
const content = fs.readFileSync('cloned_site/_next/static/chunks/app/(site)/page-49b8b31183b97ce0.js', 'utf8');

const keys = [
  '7225',  '7554',  '15239',
  '17012', '18068', '30926',
  '33763', '50560', '51951',
  '52841', '54652', '59421',
  '62208', '66234', '0',
  '76664', '83959', '85795',
  '88413', '92863', '95102',
  '96608'
];

for (const k of keys) {
  const idx = content.indexOf(k + ':(');
  if (idx !== -1) {
    const snip = content.substring(idx, idx + 200).replace(/\n/g, ' ');
    console.log(`${k}: ${snip.substring(0, 120)}`);
  }
}
