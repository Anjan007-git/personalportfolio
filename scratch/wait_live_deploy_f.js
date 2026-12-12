const https = require('https');

function check() {
  return new Promise((resolve) => {
    https.get('https://personalportfoliozz.vercel.app/?t=' + Date.now(), (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve(data.includes('1255-0046eeb68b7d2d4f.js'));
      });
    }).on('error', () => resolve(false));
  });
}

(async () => {
  console.log('Waiting for Vercel deployment of chunk f...');
  for (let i = 0; i < 30; i++) {
    const isLive = await check();
    if (isLive) {
      console.log(`>>> DEPLOYMENT IS LIVE! (attempt ${i + 1}) <<<`);
      process.exit(0);
    }
    console.log(`Attempt ${i + 1}: Not live yet, waiting 3s...`);
    await new Promise(r => setTimeout(r, 3000));
  }
  console.error('Timed out waiting for live deployment');
  process.exit(1);
})();
