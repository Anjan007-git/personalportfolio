const fs = require('fs');
const http = require('http');

const html = fs.readFileSync('cloned_site/index.html', 'utf8');
const links = [...html.matchAll(/<link[^>]+href=["']([^"']+)["'][^>]*>/g)].map(m => m[1]);

(async () => {
  const failed = [];
  const succeeded = [];

  for (const href of links) {
    if (href.startsWith('http://') || href.startsWith('https://')) continue;
    const url = `http://localhost:3000${href.startsWith('/') ? '' : '/'}${href}`;
    await new Promise(resolve => {
      http.get(url, (res) => {
        if (res.statusCode === 200) {
          succeeded.push({ href, status: 200 });
        } else {
          failed.push({ href, status: res.statusCode });
        }
        resolve();
      }).on('error', (err) => {
        failed.push({ href, error: err.message });
        resolve();
      });
    });
  }

  console.log(`Preload/Link tag audit: Succeeded=${succeeded.length}, Failed=${failed.length}`);
  if (failed.length > 0) console.log('Failed links:', failed);
})();
