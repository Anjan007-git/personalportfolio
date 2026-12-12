const fs = require('fs');

// 1. Update work.rsc
let workRsc = fs.readFileSync('cloned_site/work.rsc', 'utf8');

// Header count (10) -> (04)
workRsc = workRsc.replace(
  '{"className":"text-meta ml-2 align-top font-normal text-muted","children":["(","10",")"]}',
  '{"className":"text-meta ml-2 align-top font-normal text-muted","children":["(","04",")"]}'
);

// Outreach title
workRsc = workRsc.replaceAll('"title":"Outreach OS"', '"title":"OutreachOS"');

// Roles
workRsc = workRsc.replaceAll('"role":"Frontend & Full Stack Developer"', '"role":"AI & Healthcare Applications Engineer"');
workRsc = workRsc.replaceAll('"role":"Agentic AI Developer"', '"role":"Agentic Systems Engineer"');

// For Outreach:
workRsc = workRsc.replace(
  '"slug":"outreach-os","title":"OutreachOS","tagline":"Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.","summary":"A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email sequences, track real-time engagement, and manage lead pipelines.","role":"Full Stack Developer"',
  '"slug":"outreach-os","title":"OutreachOS","tagline":"AI-Powered Outreach & CRM Platform with Gmail integration and Gemini AI assistance.","summary":"A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email sequences, track real-time engagement, and manage lead pipelines.","role":"Full Stack & Automation Engineer"'
);

// For CloudFile:
workRsc = workRsc.replace(
  '"slug":"cloudfile-manager","title":"CloudFile Manager","tagline":"Cloud asset storage and file management application with local and cloud uploads.","summary":"A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.","role":"Full Stack Developer"',
  '"slug":"cloudfile-manager","title":"CloudFile Manager","tagline":"Cloud-Based File Management Platform with local and cloud uploads.","summary":"A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.","role":"Cloud & Full Stack Engineer"'
);

fs.writeFileSync('cloned_site/work.rsc', workRsc, 'utf8');
console.log('Saved cloned_site/work.rsc');

// 2. Update work.html and work/index.html
['cloned_site/work.html', 'cloned_site/work/index.html'].forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');

  // Header count
  content = content.replaceAll(
    'Work<span class="text-meta ml-2 align-top font-normal text-muted">(<!-- -->10<!-- -->)</span>',
    'Work<span class="text-meta ml-2 align-top font-normal text-muted">(<!-- -->04<!-- -->)</span>'
  );
  content = content.replaceAll(
    '\"children\":[\"(\",\"10\",\")\"]',
    '\"children\":[\"(\",\"04\",\")\"]'
  );
  content = content.replaceAll(
    '\\\"children\\\":[\\\"(\\\",\\\"10\\\",\\\")\\\"]',
    '\\\"children\\\":[\\\"(\\\",\\\"04\\\",\\\")\\\"]'
  );

  // Filter count
  content = content.replaceAll(
    'All<span class="ml-1.5 text-white/60">10</span>',
    'All<span class="ml-1.5 text-white/60">04</span>'
  );

  // Outreach title
  content = content.replaceAll('<h2 class="text-h3">Outreach OS</h2>', '<h2 class="text-h3">OutreachOS</h2>');
  content = content.replaceAll('"title":"Outreach OS"', '"title":"OutreachOS"');
  content = content.replaceAll('\"title\":\"Outreach OS\"', '\"title\":\"OutreachOS\"');
  content = content.replaceAll('\\\"title\\\":\\\"Outreach OS\\\"', '\\\"title\\\":\\\"OutreachOS\\\"');

  // Roles in embedded RSC
  content = content.replaceAll(
    '\\\"role\\\":\\\"Frontend & Full Stack Developer\\\"',
    '\\\"role\\\":\\\"AI & Healthcare Applications Engineer\\\"'
  );
  content = content.replaceAll(
    '\"role\":\"Frontend & Full Stack Developer\"',
    '\"role\":\"AI & Healthcare Applications Engineer\"'
  );
  content = content.replaceAll(
    '"role":"Frontend & Full Stack Developer"',
    '"role":"AI & Healthcare Applications Engineer"'
  );

  content = content.replaceAll(
    '\\\"role\\\":\\\"Agentic AI Developer\\\"',
    '\\\"role\\\":\\\"Agentic Systems Engineer\\\"'
  );
  content = content.replaceAll(
    '\"role\":\"Agentic AI Developer\"',
    '\"role\":\"Agentic Systems Engineer\"'
  );
  content = content.replaceAll(
    '"role":"Agentic AI Developer"',
    '"role":"Agentic Systems Engineer"'
  );

  content = content.replaceAll(
    'Email Infrastructure\\\"],\\\"role\\\":\\\"Full Stack Developer\\\"',
    'Email Infrastructure\\\"],\\\"role\\\":\\\"Full Stack & Automation Engineer\\\"'
  );
  content = content.replaceAll(
    'Email Infrastructure\"],\"role\":\"Full Stack Developer\"',
    'Email Infrastructure\"],\"role\":\"Full Stack & Automation Engineer\"'
  );
  content = content.replaceAll(
    'Email Infrastructure"],"role":"Full Stack Developer"',
    'Email Infrastructure"],"role":"Full Stack & Automation Engineer"'
  );

  content = content.replaceAll(
    'Cloud Storage\\\",\\\"Web Application\\\"],\\\"role\\\":\\\"Full Stack Developer\\\"',
    'Cloud Storage\\\",\\\"Web Application\\\"],\\\"role\\\":\\\"Cloud & Full Stack Engineer\\\"'
  );
  content = content.replaceAll(
    'Cloud Storage\",\"Web Application\"],\"role\":\"Full Stack Developer\"',
    'Cloud Storage\",\"Web Application\"],\"role\":\"Cloud & Full Stack Engineer\"'
  );
  content = content.replaceAll(
    'Cloud Storage","Web Application"],"role":"Full Stack Developer"',
    'Cloud Storage","Web Application"],"role":"Cloud & Full Stack Engineer"'
  );

  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Saved', filePath);
});
