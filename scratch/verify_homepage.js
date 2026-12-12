const fs = require('fs');

['cloned_site/index.html', 'cloned_site/index.rsc'].forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  console.log('===', f, '===');
  console.log('Contains Frontend & Full Stack Developer:', content.includes('Frontend & Full Stack Developer') || content.includes('Frontend &amp; Full Stack Developer'));
  console.log('Contains Full Stack Developer:', content.includes('Full Stack Developer'));
  console.log('Contains Agentic AI Developer:', content.includes('Agentic AI Developer'));
});
