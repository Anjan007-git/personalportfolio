const fs = require('fs');
const http = require('http');
const path = require('path');

function walk(dir) {
  let files = [];
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (f !== 'node_modules' && f !== '.git' && f !== 'scratch') {
        files = files.concat(walk(full));
      }
    } else if (f.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

const htmlFiles = walk('cloned_site');
const allImgSrcs = new Set();

for (const f of htmlFiles) {
  const content = fs.readFileSync(f, 'utf8');
  const matches = [...content.matchAll(/<img[^>]+src=["']([^"']+)["']/g)].map(m => m[1]);
  matches.forEach(s => allImgSrcs.add(s.replace(/&amp;/g, '&')));
}

console.log('Total unique <img> src across all HTML files:', allImgSrcs.size);

(async () => {
  const failed = [];
  const succeeded = [];

  for (const src of allImgSrcs) {
    const url = src.startsWith('http') ? src : `http://localhost:3000${src.startsWith('/') ? '' : '/'}${src}`;
    await new Promise(resolve => {
      http.get(url, (res) => {
        if (res.statusCode === 200) {
          succeeded.push({ src, size: res.headers['content-length'] });
        } else {
          failed.push({ src, status: res.statusCode });
        }
        resolve();
      }).on('error', (err) => {
        failed.push({ src, error: err.message });
        resolve();
      });
    });
  }

  console.log(`\nHTTP Check Summary:`);
  console.log(`  Succeeded (200 OK): ${succeeded.length}`);
  console.log(`  Failed: ${failed.length}`);

  if (failed.length > 0) {
    console.error('Failed Image URLs:', failed);
  } else {
    console.log('>>> 100% OF ALL IMAGES ACROSS ALL HTML PAGES RETURN HTTP 200 OK! <<<');
  }
})();
