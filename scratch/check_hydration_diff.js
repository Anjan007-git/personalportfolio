const fs = require('fs');

['cloned_site/work/mediscan.html', 'cloned_site/work/quelvyn-ai.html', 'cloned_site/work/cloudfile-manager.html'].forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  console.log('===', f, '===');
  // Check dd in static HTML:
  const ddIdx = content.indexOf('<dt class="text-meta mb-2 text-muted">Role</dt>');
  if (ddIdx !== -1) {
    console.log('HTML dd:', content.slice(ddIdx, ddIdx + 130));
  }
  // Check in embedded RSC:
  const rscIdx = content.indexOf('\"Role\"');
  if (rscIdx !== -1) {
    console.log('RSC Role:', content.slice(rscIdx - 30, rscIdx + 150));
  }
});
