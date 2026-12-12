(async () => {
  const url = 'https://personalportfolioz.vercel.app';
  for (let i = 1; i <= 8; i++) {
    console.log(`[Attempt ${i}] Checking ${url} ...`);
    try {
      const res = await fetch(url, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } });
      const html = await res.text();
      const hasSub = html.includes('AI-Powered Health Application');
      console.log(`  Status: ${res.status}, Has new subtitle: ${hasSub}`);
      if (hasSub) {
        console.log('>>> New deployment is LIVE! <<<');
        break;
      }
    } catch (e) {
      console.error('Fetch error:', e.message);
    }
    await new Promise(r => setTimeout(r, 6000));
  }
})();
