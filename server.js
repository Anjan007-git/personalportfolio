const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const contributions = require('./lib/contributions.cjs');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'cloned_site');

// Load image cache map
let imageMap = {};
const mapPath = path.join(PUBLIC_DIR, 'next_image_map.json');
if (fs.existsSync(mapPath)) {
  try {
    imageMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
  } catch (e) {
    console.error('Error loading next_image_map.json:', e);
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp3': 'audio/mpeg',
  '.pdf': 'application/pdf',
  '.rsc': 'text/x-component; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

function sendFile(res, filePath, contentType, cacheControl, req) {
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const mime = contentType || MIME_TYPES[ext] || 'application/octet-stream';
    const isMedia = ['.png', '.jpg', '.jpeg', '.webp', '.avif', '.svg', '.ico'].includes(ext);
    const isAudio = ext === '.mp3';
    const isUnhashedComponentCss = ext === '.css' && (filePath.includes(path.sep + 'components' + path.sep) || filePath.includes(path.sep + 'music' + path.sep));
    const cache = cacheControl || (ext === '.html' || ext === '.js' || isMedia || isUnhashedComponentCss ? 'no-cache, must-revalidate' : 'public, max-age=31536000, immutable');

    const rangeHeader = req && req.headers ? req.headers.range : null;
    if (isAudio && rangeHeader) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
      if (m) {
        let start = m[1] === '' ? 0 : parseInt(m[1], 10);
        let end = m[2] === '' ? stats.size - 1 : parseInt(m[2], 10);
        if (m[1] === '' && m[2] !== '') {
          const suffix = parseInt(m[2], 10);
          start = Math.max(0, stats.size - suffix);
          end = stats.size - 1;
        }
        if (start >= stats.size || end >= stats.size || start > end) {
          res.writeHead(416, {
            'Content-Range': `bytes */${stats.size}`,
            'Accept-Ranges': 'bytes',
            'Access-Control-Allow-Origin': '*'
          });
          res.end();
          return;
        }
        res.writeHead(206, {
          'Content-Type': mime,
          'Content-Length': end - start + 1,
          'Content-Range': `bytes ${start}-${end}/${stats.size}`,
          'Accept-Ranges': 'bytes',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': cache
        });
        fs.createReadStream(filePath, { start, end }).pipe(res);
        return;
      }
    }

    const headers = {
      'Content-Type': mime,
      'Content-Length': stats.size,
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': cache
    };
    if (isAudio) headers['Accept-Ranges'] = 'bytes';

    res.writeHead(200, headers);

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  let pathname = decodeURIComponent(parsedUrl.pathname);

  // 0. Handle POST requests
  if (req.method === 'POST') {
    // If it's Vercel telemetry, respond 204 immediately
    if (pathname.includes('/view') || pathname.includes('/vitals')) {
      res.writeHead(204, { 'Access-Control-Allow-Origin': '*' });
      res.end();
      return;
    }

    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const entry = { date: new Date().toISOString(), path: pathname, data: body };
        fs.appendFileSync(path.join(__dirname, 'contact_submissions.jsonl'), JSON.stringify(entry) + '\n');
      } catch (e) { }

      // Return Next.js App Router action response
      res.writeHead(200, {
        'Content-Type': 'text/x-component; charset=utf-8',
        'Access-Control-Allow-Origin': '*'
      });
      res.end('0:{"a":{"ok":true},"f":[]}\n');
    });
    return;
  }

  // 0b. GitHub contributions for the About skyline (same-origin JSON)
  if (pathname === '/api/contributions') {
    if (req.method !== 'GET') {
      res.writeHead(405, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'method not allowed' }));
      return;
    }
    contributions.getContributions().then((data) => {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=3600'
      });
      res.end(JSON.stringify(data));
    }).catch(() => {
      res.writeHead(502, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'contributions unavailable' }));
    });
    return;
  }

  // 1. Handle Vercel analytics / speed insights telemetry stubs (prevent 404s/console noise)
  if (pathname.startsWith('/_vercel/')) {
    if (pathname.endsWith('.js')) {
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
      res.end('// vercel analytics stub\n');
      return;
    }
    res.writeHead(204, { 'Access-Control-Allow-Origin': '*' });
    res.end();
    return;
  }

  // 2. Handle opengraph-image
  if (pathname.includes('/opengraph-image')) {
    const ogPath = path.join(PUBLIC_DIR, 'opengraph-image.png');
    if (fs.existsSync(ogPath)) {
      return sendFile(res, ogPath, 'image/png');
    }
  }

  // 3. Handle Next.js image optimizer requests
  if (pathname === '/_next/image') {
    const rawUrl = req.url;
    // If imageMap has this exact request, serve cached file with no-cache so browser re-checks
    if (imageMap[rawUrl]) {
      const cachedFile = path.join(PUBLIC_DIR, imageMap[rawUrl]);
      if (fs.existsSync(cachedFile)) {
        return sendFile(res, cachedFile, null, 'no-cache, must-revalidate');
      }
    }
    // Try unescaped or alternative matches
    const imgParam = parsedUrl.query.url;
    if (imgParam) {
      const decodedImg = decodeURIComponent(imgParam);
      const baseName = path.basename(decodedImg);
      const isPortrait = baseName.includes('Anjan_Prajapati') || baseName.includes('Blue Rim Light');
      const isCard = baseName.includes('anjan-card') || baseName.includes('tanish-card');

      if (isPortrait) {
        const w = parseInt(parsedUrl.query.w, 10) || 384;
        const candidateKey = `/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FBlue%20Rim%20Light%20Portrait.c4a95cbb.png&w=${w}&q=75`;
        if (imageMap[candidateKey] && fs.existsSync(path.join(PUBLIC_DIR, imageMap[candidateKey]))) {
          return sendFile(res, path.join(PUBLIC_DIR, imageMap[candidateKey]), null, 'no-cache, must-revalidate');
        }
        const directAsset = path.join(PUBLIC_DIR, '_next', 'static', 'media', 'Anjan_Prajapati.png');
        if (fs.existsSync(directAsset)) {
          return sendFile(res, directAsset, 'image/png', 'no-cache, must-revalidate');
        }
      }

      if (isCard) {
        const w = parseInt(parsedUrl.query.w, 10) || 640;
        const candidateKey = `/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fanjan-card.d1f0a3aa.png&w=${w}&q=75`;
        if (imageMap[candidateKey] && fs.existsSync(path.join(PUBLIC_DIR, imageMap[candidateKey]))) {
          return sendFile(res, path.join(PUBLIC_DIR, imageMap[candidateKey]), null, 'no-cache, must-revalidate');
        }
      }

      // Look for original asset
      const directPath = path.join(PUBLIC_DIR, decodedImg.replace(/^\//, ''));
      if (fs.existsSync(directPath)) {
        return sendFile(res, directPath, null, 'no-cache, must-revalidate');
      }
    }
  }

  // 4. Handle RSC requests (Next.js App Router client navigation & prefetching)
  const isRSC = req.headers['rsc'] === '1' || parsedUrl.query._rsc !== undefined || pathname.endsWith('.rsc');
  if (isRSC) {
    let rscPathname = pathname.endsWith('.rsc') ? pathname.slice(0, -4) : pathname;
    if (rscPathname.length > 1 && rscPathname.endsWith('/')) {
      rscPathname = rscPathname.slice(0, -1);
    }
    let rscRel = (rscPathname === '/' || rscPathname === '') ? 'index.rsc' : rscPathname.replace(/^\//, '') + '.rsc';
    let rscPath = path.join(PUBLIC_DIR, rscRel);

    if (fs.existsSync(rscPath) && fs.statSync(rscPath).isFile()) {
      return sendFile(res, rscPath, 'text/x-component; charset=utf-8');
    }

    // Dynamic extraction fallback from matching HTML
    let candidateHtml = path.join(PUBLIC_DIR, (rscPathname === '/' ? 'index' : rscPathname.replace(/^\//, '')) + '.html');
    if (!fs.existsSync(candidateHtml)) {
      candidateHtml = path.join(PUBLIC_DIR, rscPathname.replace(/^\//, ''), 'index.html');
    }
    if (fs.existsSync(candidateHtml) && fs.statSync(candidateHtml).isFile()) {
      try {
        const htmlContent = fs.readFileSync(candidateHtml, 'utf8');
        const pushes = htmlContent.match(/self\.__next_f\.push\(\[1,"(.*?)"\]\)/gs);
        if (pushes) {
          const stream = pushes.map(p => {
            const m = p.match(/self\.__next_f\.push\(\[1,"(.*?)"\]\)/s);
            return m ? JSON.parse('"' + m[1] + '"') : '';
          }).join('');
          res.writeHead(200, {
            'Content-Type': 'text/x-component; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'no-cache'
          });
          res.end(stream);
          return;
        }
      } catch (err) {
        console.error('Error dynamically extracting RSC from HTML:', err);
      }
    }

    // If still not found, return 404 as text/x-component so router catches without a fatal SyntaxError
    res.writeHead(404, { 'Content-Type': 'text/x-component; charset=utf-8' });
    res.end();
    return;
  }

  // 5. Clean URLs & Static Files
  let cleanPathname = pathname;
  if (cleanPathname.length > 1 && cleanPathname.endsWith('/')) {
    cleanPathname = cleanPathname.slice(0, -1);
  }
  if (cleanPathname === '/') {
    cleanPathname = '/index.html';
  }

  let localPath = path.join(PUBLIC_DIR, cleanPathname.replace(/^\//, ''));

  // If path exists and is a file
  if (fs.existsSync(localPath) && fs.statSync(localPath).isFile()) {
    return sendFile(res, localPath, null, null, req);
  }

  // If directory, look for index.html
  if (fs.existsSync(localPath) && fs.statSync(localPath).isDirectory()) {
    const indexHtml = path.join(localPath, 'index.html');
    if (fs.existsSync(indexHtml)) {
      return sendFile(res, indexHtml);
    }
  }

  // Try appending .html (clean URL support)
  const htmlPath = localPath + '.html';
  if (fs.existsSync(htmlPath) && fs.statSync(htmlPath).isFile()) {
    return sendFile(res, htmlPath);
  }

  // If path has encoded or decoded [slug]
  if (cleanPathname.includes('[slug]')) {
    const encPath = path.join(PUBLIC_DIR, cleanPathname.replace('[slug]', '%5Bslug%5D').replace(/^\//, ''));
    if (fs.existsSync(encPath)) {
      return sendFile(res, encPath);
    }
  }

  // SPA fallback for HTML page navigations (not for static assets or _next)
  if (!cleanPathname.startsWith('/_next/') && !path.extname(cleanPathname)) {
    const fallback = path.join(PUBLIC_DIR, 'index.html');
    if (fs.existsSync(fallback)) {
      return sendFile(res, fallback);
    }
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('404 Not Found');
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
