const fs = require('fs');
const html = fs.readFileSync('cloned_site/index.html', 'utf8');

const matches = html.match(/<script\b[^>]*>/gi) || [];
matches.forEach((tag, idx) => {
  if (tag.includes('src=')) {
    console.log(`${idx}: ${tag}`);
  }
});
