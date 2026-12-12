const https = require('https');

https.get('https://personalportfoliozz.vercel.app/', (res) => {
  let html = '';
  res.on('data', chunk => html += chunk);
  res.on('end', () => {
    const scripts = [...html.matchAll(/src=["']([^"']+\.js)["']/g)].map(m => m[1]);
    console.log('Live Scripts in personalportfoliozz.vercel.app:');
    scripts.forEach(s => console.log(' ', s));

    // Check if 1255-0046eeb68b7d2d4e.js is loaded
    const has1255e = scripts.some(s => s.includes('1255-0046eeb68b7d2d4e.js'));
    console.log('\nHas 1255-0046eeb68b7d2d4e.js:', has1255e);

    // Also check if any old d4d is loaded
    const has1255d = scripts.some(s => s.includes('1255-0046eeb68b7d2d4d.js'));
    console.log('Has 1255-0046eeb68b7d2d4d.js:', has1255d);
  });
}).on('error', console.error);
