const fs = require('fs');

function checkFile(file) {
  const html = fs.readFileSync(file, 'utf8');
  console.log('=== ' + file + ' ===');
  // Check for "Next" project link at bottom of case study
  const nextIdx = html.indexOf('Next project');
  if (nextIdx !== -1) {
    console.log('HTML Next project:', html.slice(nextIdx, nextIdx + 250));
  }
  // Check for "Role" in HTML
  const roleIdx = html.indexOf('>Role<');
  if (roleIdx !== -1) {
    console.log('HTML Role:', html.slice(roleIdx, roleIdx + 120));
  }
  // Check for "Year" or "Status"
  const yearIdx = html.indexOf('>Year<');
  if (yearIdx !== -1) {
    console.log('HTML Year:', html.slice(yearIdx, yearIdx + 120));
  }
  // Check for "Outreach" in HTML vs RSC
  let idx = 0;
  while ((idx = html.indexOf('Outreach', idx)) !== -1) {
    console.log('  Outreach at', idx, ':', html.slice(idx - 20, idx + 40));
    idx += 8;
  }
}

checkFile('cloned_site/work/mediscan.html');
checkFile('cloned_site/work/quelvyn-ai.html');
checkFile('cloned_site/work/cloudfile-manager.html');
