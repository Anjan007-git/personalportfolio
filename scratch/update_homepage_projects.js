const fs = require('fs');

function updateHomepage(filePath) {
  console.log('=== Updating', filePath, '===');
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. MediScan
  // Subtitle in deck caption:
  content = content.replaceAll(
    'MediScan</span><span class="block text-muted">Frontend &amp; Full Stack Developer</span>',
    'MediScan</span><span class="block text-muted">AI-Powered Health Application</span>'
  );
  content = content.replaceAll(
    'MediScan</span><span class="block text-muted">Frontend & Full Stack Developer</span>',
    'MediScan</span><span class="block text-muted">AI-Powered Health Application</span>'
  );
  content = content.replaceAll(
    'aria-label="MediScan, Frontend &amp; Full Stack Developer, 2026"',
    'aria-label="MediScan, AI-Powered Health Application, 2026"'
  );
  content = content.replaceAll(
    'aria-label="MediScan, Frontend & Full Stack Developer, 2026"',
    'aria-label="MediScan, AI-Powered Health Application, 2026"'
  );

  // 2. OutreachOS
  // Replace title Outreach OS with OutreachOS where appropriate
  content = content.replaceAll(
    'Outreach OS</span><span class="block text-muted">Full Stack Developer</span>',
    'OutreachOS</span><span class="block text-muted">AI-Powered Outreach &amp; CRM Platform</span>'
  );
  content = content.replaceAll(
    'aria-label="Outreach OS, Full Stack Developer, 2026"',
    'aria-label="OutreachOS, AI-Powered Outreach &amp; CRM Platform, 2026"'
  );
  content = content.replaceAll(
    'aria-label="Show Outreach OS"',
    'aria-label="Show OutreachOS"'
  );
  content = content.replaceAll(
    'Showing <!-- -->Outreach OS',
    'Showing <!-- -->OutreachOS'
  );

  // 3. Quelvyn AI
  content = content.replaceAll(
    'Quelvyn AI</span><span class="block text-muted">Agentic AI Developer</span>',
    'Quelvyn AI</span><span class="block text-muted">Agentic AI Platform</span>'
  );
  content = content.replaceAll(
    'aria-label="Quelvyn AI, Agentic AI Developer, 2026"',
    'aria-label="Quelvyn AI, Agentic AI Platform, 2026"'
  );

  // 4. CloudFile Manager
  content = content.replaceAll(
    'CloudFile Manager</span><span class="block text-muted">Full Stack Developer</span>',
    'CloudFile Manager</span><span class="block text-muted">Cloud-Based File Management Platform</span>'
  );
  content = content.replaceAll(
    'aria-label="CloudFile Manager, Full Stack Developer, 2026"',
    'aria-label="CloudFile Manager, Cloud-Based File Management Platform, 2026"'
  );

  // Roles in JSON/RSC payloads:
  content = content.replaceAll(
    '"role":"Frontend & Full Stack Developer"',
    '"role":"AI & Healthcare Applications Engineer"'
  );
  content = content.replaceAll(
    '\"role\":\"Frontend & Full Stack Developer\"',
    '\"role\":\"AI & Healthcare Applications Engineer\"'
  );

  content = content.replaceAll(
    '"role":"Agentic AI Developer"',
    '"role":"Agentic Systems Engineer"'
  );
  content = content.replaceAll(
    '\"role\":\"Agentic AI Developer\"',
    '\"role\":\"Agentic Systems Engineer\"'
  );

  // For Full Stack Developer in project data:
  // OutreachOS:
  content = content.replaceAll(
    '{"id":2,"slug":"outreach-os","title":"Outreach OS","tagline":"Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.","summary":"A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email sequences, track real-time engagement, and manage lead pipelines.","role":"Full Stack Developer"',
    '{"id":2,"slug":"outreach-os","title":"OutreachOS","tagline":"AI-Powered Outreach & CRM Platform with Gmail integration and Gemini AI assistance.","summary":"A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email sequences, track real-time engagement, and manage lead pipelines.","role":"Full Stack & Automation Engineer"'
  );
  content = content.replaceAll(
    '{\"id\":2,\"slug\":\"outreach-os\",\"title\":\"Outreach OS\",\"tagline\":\"Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.\",\"summary\":\"A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email sequences, track real-time engagement, and manage lead pipelines.\",\"role\":\"Full Stack Developer\"',
    '{\"id\":2,\"slug\":\"outreach-os\",\"title\":\"OutreachOS\",\"tagline\":\"AI-Powered Outreach & CRM Platform with Gmail integration and Gemini AI assistance.\",\"summary\":\"A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email sequences, track real-time engagement, and manage lead pipelines.\",\"role\":\"Full Stack & Automation Engineer\"'
  );

  // CloudFile Manager:
  content = content.replaceAll(
    '{"id":4,"slug":"cloudfile-manager","title":"CloudFile Manager","tagline":"Cloud asset storage and file management application with local and cloud uploads.","summary":"A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.","role":"Full Stack Developer"',
    '{"id":4,"slug":"cloudfile-manager","title":"CloudFile Manager","tagline":"Cloud-Based File Management Platform with local and cloud uploads.","summary":"A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.","role":"Cloud & Full Stack Engineer"'
  );
  content = content.replaceAll(
    '{\"id\":4,\"slug\":\"cloudfile-manager\",\"title\":\"CloudFile Manager\",\"tagline\":\"Cloud asset storage and file management application with local and cloud uploads.\",\"summary\":\"A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.\",\"role\":\"Full Stack Developer\"',
    '{\"id\":4,\"slug\":\"cloudfile-manager\",\"title\":\"CloudFile Manager\",\"tagline\":\"Cloud-Based File Management Platform with local and cloud uploads.\",\"summary\":\"A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.\",\"role\":\"Cloud & Full Stack Engineer\"'
  );

  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Saved', filePath);
}

updateHomepage('cloned_site/index.html');
updateHomepage('cloned_site/index.rsc');
