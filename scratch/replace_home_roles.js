const fs = require('fs');

function updateRoles(file) {
  let content = fs.readFileSync(file, 'utf8');

  // MediScan
  content = content.replaceAll(
    '\"role\":\"Frontend & Full Stack Developer\"',
    '\"role\":\"AI & Healthcare Applications Engineer\"'
  );
  content = content.replaceAll(
    '"role":"Frontend & Full Stack Developer"',
    '"role":"AI & Healthcare Applications Engineer"'
  );

  // OutreachOS
  content = content.replaceAll(
    '\"Email Infrastructure\"],\"role\":\"Full Stack Developer\"',
    '\"Email Infrastructure\"],\"role\":\"Full Stack & Automation Engineer\"'
  );
  content = content.replaceAll(
    '"Email Infrastructure"],"role":"Full Stack Developer"',
    '"Email Infrastructure"],"role":"Full Stack & Automation Engineer"'
  );

  // Quelvyn AI
  content = content.replaceAll(
    '\"role\":\"Agentic AI Developer\"',
    '\"role\":\"Agentic Systems Engineer\"'
  );
  content = content.replaceAll(
    '"role":"Agentic AI Developer"',
    '"role":"Agentic Systems Engineer"'
  );

  // CloudFile Manager
  content = content.replaceAll(
    '\"Cloud Storage\",\"Web Application\"],\"role\":\"Full Stack Developer\"',
    '\"Cloud Storage\",\"Web Application\"],\"role\":\"Cloud & Full Stack Engineer\"'
  );
  content = content.replaceAll(
    '"Cloud Storage","Web Application"],"role":"Full Stack Developer"',
    '"Cloud Storage","Web Application"],"role":"Cloud & Full Stack Engineer"'
  );

  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated roles in', file);
}

updateRoles('cloned_site/index.html');
updateRoles('cloned_site/index.rsc');
