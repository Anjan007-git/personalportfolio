(async () => {
  const url = 'https://personalportfoliozz.vercel.app/';
  for (let i = 1; i <= 12; i++) {
    try {
      const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } });
      const html = await res.text();
      const updated = html.includes('1255-0046eeb68b7d2d4e.js');
      console.log(`[Attempt ${i}] Status: ${res.status}, New chunk hash live: ${updated}`);
      if (updated) break;
    } catch (e) {
      console.log('Fetch error:', e.message);
    }
    await new Promise(r => setTimeout(r, 5000));
  }
})();
