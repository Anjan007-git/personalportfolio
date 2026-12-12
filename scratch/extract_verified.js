const fs = require('fs');

function extractText(file) {
  const content = fs.readFileSync(file, 'utf8');
  // Print lines that look like data payloads
  const lines = content.split('\n');
  console.log(`\n=== ${file} ===`);
  for (const line of lines) {
    if (line.includes('Anjan') || line.includes('mediscan') || line.includes('outreach') || line.includes('quelvyn') || line.includes('cloudfile') || line.includes('gmail') || line.includes('linkedin') || line.includes('github') || line.includes('Mumbai') || line.includes('CGPA')) {
      console.log(line.slice(0, 500));
    }
  }
}

extractText('cloned_site/about.rsc');
extractText('cloned_site/contact.rsc');
extractText('cloned_site/work.rsc');
