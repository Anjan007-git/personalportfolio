const fs = require('fs');
const html = fs.readFileSync('cloned_site/index.html', 'utf8');
const regex = /<a\s+[^>]*href=["']\/about["'][^>]*>(.*?)<\/a>/gs;
let match;
while ((match = regex.exec(html)) !== null) {
  console.log('--- Match ---');
  console.log('Full:', match[0]);
  console.log('Inner:', JSON.stringify(match[1]));
}
