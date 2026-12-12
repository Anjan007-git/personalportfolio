import os
import re
import json

print("=== APPLYING PHASE 1.1 FACTUAL CORRECTIONS ===")

VERIFIED_PROJECTS = [
    {
        "id": 1,
        "slug": "mediscan",
        "title": "MediScan",
        "tagline": "Web application designed to analyze medicines and provide structured pharmaceutical information.",
        "summary": "A modern web application built to analyze medicines and present users with reliable insights including usage, composition, precautions, and safety guidelines in an accessible interface.",
        "role": "Frontend & Full Stack Developer",
        "year": 2026,
        "status": "Production Prototype",
        "categories": ["Healthcare Utility", "Web Application", "TypeScript", "Frontend"],
        "stack": ["React", "TypeScript", "Vite", "Tailwind CSS", "Shadcn UI", "Supabase"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/mediscan"}],
        "cover": {"url": "/mockups-projects/mediscan-cover.png", "width": 1450, "height": 1085, "alt": "MediScan medicine analyzer dashboard", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/mediscan-cover.png", "width": 1450, "height": 1085, "alt": "MediScan interface showing medicine search and drug profile", "kind": "image"}
        ],
        "accentColor": "#3B82F6",
        "featured": True,
        "published": True,
        "sortOrder": 1,
        "seoTitle": "MediScan — Medicine Analyzer",
        "seoDescription": "MediScan by Anjan Prajapati: Web application designed to analyze medicines and provide structured pharmaceutical information.",
        "updatedAt": "2026-11-20T00:00:00.000Z",
        "problem": "Patients and consumers frequently encounter dense, confusing medication packaging and struggle to quickly find clear information on uses, dosage precautions, and contraindications.",
        "solution": "MediScan simplifies medicine comprehension by extracting and formatting critical drug details into an intuitive, accessible layout with structured safety insights.",
        "architecture": "Single-page responsive frontend built with React, Vite, and TypeScript, styled with Tailwind CSS and Radix UI components, with data persistence and backend services on Supabase.",
        "next": {"slug": "outreach-os", "title": "OutreachOS"}
    },
    {
        "id": 2,
        "slug": "outreach-os",
        "title": "OutreachOS",
        "tagline": "Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
        "summary": "A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email campaigns, monitor message status, and assist with copy synthesis.",
        "role": "Full Stack Developer & Architect",
        "year": 2026,
        "status": "Active Development",
        "categories": ["Automation", "Email Infrastructure", "Full Stack", "AI Tooling"],
        "stack": ["React", "TypeScript", "Node.js", "Express", "Vite", "Tailwind CSS", "Gmail API", "Google Gemini AI"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/OutreachOS"}],
        "cover": {"url": "/mockups-projects/outreach-cover.png", "width": 1536, "height": 1024, "alt": "OutreachOS campaign pipeline and automation dashboard", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/outreach-cover.png", "width": 1536, "height": 1024, "alt": "OutreachOS campaign view", "kind": "image"}
        ],
        "accentColor": "#8B5CF6",
        "featured": True,
        "published": True,
        "sortOrder": 2,
        "seoTitle": "OutreachOS — Email Outreach & Automation Platform",
        "seoDescription": "OutreachOS by Anjan Prajapati: Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
        "updatedAt": "2026-11-15T00:00:00.000Z",
        "problem": "Manual email outreach across growing contact lists is repetitive, prone to inconsistent messaging, and difficult to track across personal campaigns.",
        "solution": "OutreachOS integrates contact management, automated dispatch scheduling, and Gemini AI writing assistance directly into a unified Gmail-integrated web interface.",
        "architecture": "Decoupled full-stack architecture with a React and Vite client, an Express and Node.js API backend, secure OAuth2 Gmail API integration, and Gemini AI API processing.",
        "next": {"slug": "quelvyn-ai", "title": "Quelvyn AI"}
    },
    {
        "id": 3,
        "slug": "quelvyn-ai",
        "title": "Quelvyn AI",
        "tagline": "Multi-agent system engineering framework and autonomous task orchestration platform.",
        "summary": "A modular architecture exploring coordinated LLM agents, dynamic memory retrieval, and deterministic tool execution for multi-step task workflows.",
        "role": "Agentic AI Developer",
        "year": 2026,
        "status": "In Development",
        "categories": ["Generative AI", "Agentic Systems", "LLM Orchestration", "Python"],
        "stack": ["Python", "Agentic Workflows", "LLM APIs", "FastAPI"],
        "links": [{"label": "GitHub (Private / In Dev)", "url": "https://github.com/Anjan007-git/quelvyn-ai"}],
        "cover": {"url": "/mockups-projects/quelvyn-cover.png", "width": 1400, "height": 1000, "alt": "Quelvyn AI multi-agent orchestration architecture", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/quelvyn-cover.png", "width": 1400, "height": 1000, "alt": "Quelvyn AI execution graph view", "kind": "image"}
        ],
        "accentColor": "#10B981",
        "featured": True,
        "published": True,
        "sortOrder": 3,
        "seoTitle": "Quelvyn AI — Multi-Agent System Framework",
        "seoDescription": "Quelvyn AI by Anjan Prajapati: Multi-agent system engineering framework and autonomous task orchestration platform.",
        "updatedAt": "2026-11-10T00:00:00.000Z",
        "problem": "Complex technical workflows require multi-step planning, state preservation, and tool execution that exceed the reliability of single-turn LLM calls.",
        "solution": "Quelvyn AI provides an extensible coordinator-agent pattern with partitioned memory and structured tool execution for deterministic task workflows.",
        "architecture": "Graph-based orchestration pipeline with modular task routing, state persistence, and isolated tool execution environments.",
        "next": {"slug": "cloudfile-manager", "title": "CloudFile Manager"}
    },
    {
        "id": 4,
        "slug": "cloudfile-manager",
        "title": "CloudFile Manager",
        "tagline": "Cloud asset storage and file management application with local and cloud uploads.",
        "summary": "A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.",
        "role": "Full Stack Developer",
        "year": 2026,
        "status": "Production Prototype",
        "categories": ["Cloud Storage", "Web Application", "TypeScript", "Firebase"],
        "stack": ["React", "TypeScript", "Node.js", "Express", "Vite", "Firebase", "Firestore", "Google AI Studio"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/Cloudfilemanager"}],
        "cover": {"url": "/mockups-projects/cloudfile-cover.png", "width": 1400, "height": 1000, "alt": "CloudFile Manager distributed file explorer", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/cloudfile-cover.png", "width": 1400, "height": 1000, "alt": "CloudFile Manager file upload interface", "kind": "image"}
        ],
        "accentColor": "#F59E0B",
        "featured": True,
        "published": True,
        "sortOrder": 4,
        "seoTitle": "CloudFile Manager — File Management Service",
        "seoDescription": "CloudFile Manager by Anjan Prajapati: Cloud asset storage and file management application with local and cloud uploads.",
        "updatedAt": "2026-11-05T00:00:00.000Z",
        "problem": "Handling asset uploads, category filtering, and metadata storage across multiple team members requires lightweight, reliable cloud storage without unnecessary configuration overhead.",
        "solution": "CloudFile Manager provides direct file uploads, real-time metadata indexing, and cloud-backed storage with an intuitive file browser.",
        "architecture": "Client-server architecture featuring a React and TypeScript frontend, Node.js and Express upload middleware, and Firebase Firestore for document metadata.",
        "next": {"slug": "mediscan", "title": "MediScan"}
    }
]

# Update Degree Title globally
DEGREE_OLD = "Bachelor's Degree"
DEGREE_NEW = "Bachelor of Engineering (B.E.) — Cloud Computing and Data Engineering"
COLLEGE_NAME = "Shree L.R. Tiwari College of Engineering, University of Mumbai"

# 1. Update work.rsc line 17
print("Updating work.rsc ...")
with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    work_rsc = f.read()

lines = work_rsc.split('\n')
new_lines = []
for line in lines:
    if line.startswith('17:'):
        payload = ["$", "$L22", None, {"projects": VERIFIED_PROJECTS}]
        new_lines.append('17:' + json.dumps(payload, separators=(',', ':')))
    else:
        new_lines.append(line)

work_rsc = '\n'.join(new_lines)
with open('cloned_site/work.rsc', 'w', encoding='utf-8') as f:
    f.write(work_rsc)

# 2. Update work.html and work/index.html
print("Updating work.html ...")
payload = ["$", "$L22", None, {"projects": VERIFIED_PROJECTS}]
encoded_payload = json.dumps('17:' + json.dumps(payload, separators=(',', ':')))[1:-1]
replacement_push = f'self.__next_f.push([1,"{encoded_payload}"])'

for work_path in ['cloned_site/work.html', 'cloned_site/work/index.html']:
    if os.path.exists(work_path):
        with open(work_path, 'r', encoding='utf-8') as f:
            c = f.read()
        c = re.sub(r'self\.__next_f\.push\(\[1,"17:.*?"\]\)', lambda m: replacement_push, c, count=1)
        with open(work_path, 'w', encoding='utf-8') as f:
            f.write(c)

# 3. Update all HTML/RSC files with the official degree title & verified college
print("Updating academic degree title and project details across all files ...")
for root, dirs, files in os.walk('cloned_site'):
    for f in files:
        if f.endswith(('.html', '.rsc', '.json')):
            fp = os.path.join(root, f)
            with open(fp, 'r', encoding='utf-8', errors='ignore') as file:
                content = file.read()
            
            orig = content
            # Degree title
            content = content.replace("Bachelor's Degree", DEGREE_NEW)
            content = content.replace("Shree LR Tiwari College of Engineering, Mumbai", COLLEGE_NAME)
            content = content.replace("Shree LR Tiwari College of Engineering", COLLEGE_NAME)
            
            # Casing fixes for GitHub repos
            content = content.replace("https://github.com/Anjan007-git/outreach-os", "https://github.com/Anjan007-git/OutreachOS")
            content = content.replace("https://github.com/Anjan007-git/cloudfile-manager", "https://github.com/Anjan007-git/Cloudfilemanager")
            
            # MediScan description accuracy
            content = content.replace("AI emergency coordination for hospitality venues, from panic button to staff brief.",
                                      "Web application designed to analyze medicines and provide structured pharmaceutical information.")
            content = content.replace("AI-powered medical scan analysis and clinical diagnostic assistance platform.",
                                      "Web application designed to analyze medicines and provide structured pharmaceutical information.")
            
            # Quelvyn status
            content = content.replace("Core Framework", "In Development")

            if content != orig:
                with open(fp, 'w', encoding='utf-8') as file:
                    file.write(content)
                print(f"Updated verified details in: {fp}")

# 4. Re-generate project detail files with accurate content
print("Re-generating 4 project detail files with 100% verified data ...")
with open('cloned_site/work/mediscan.html', 'r', encoding='utf-8') as f:
    base_proj_html = f.read()
with open('cloned_site/work/mediscan.rsc', 'r', encoding='utf-8') as f:
    base_proj_rsc = f.read()

for p in VERIFIED_PROJECTS:
    slug = p['slug']
    title = p['title']
    tagline = p['tagline']
    summary = p['summary']
    role = p['role']
    status = p['status']
    problem = p['problem']
    solution = p['solution']
    architecture = p['architecture']
    next_slug = p['next']['slug']
    next_title = p['next']['title']
    repo_url = p['links'][0]['url']

    html = base_proj_html
    html = re.sub(r'<title>.*?</title>', f'<title>{title} — Anjan Prajapati</title>', html)
    html = html.replace('MediScan', title)
    html = html.replace('Web application designed to analyze medicines and provide structured pharmaceutical information.', tagline)
    html = html.replace('Clinical imaging workloads face severe turnaround delays and diagnostic bottlenecks, especially in high-volume radiological practices where cross-verification is labor-intensive.', problem)
    html = html.replace('MediScan provides automated anomaly detection, anatomical segmentation, and preliminary diagnostic reporting to assist medical professionals with fast, reliable cross-validation.', solution)
    html = html.replace('Dual-stage inference pipeline featuring CNN and Vision-Transformer feature extractors, decoupled inference workers via FastAPI microservices, and a high-performance Next.js interface with DICOM viewer support.', architecture)
    html = html.replace('https://github.com/Anjan007-git/mediscan', repo_url)
    html = html.replace('/work/outreach-os', f'/work/{next_slug}')
    html = html.replace('Outreach OS', next_title)
    html = html.replace('OutreachOS', next_title)

    for fp in [f'cloned_site/work/{slug}.html', f'cloned_site/work/{slug}/index.html']:
        with open(fp, 'w', encoding='utf-8') as f:
            f.write(html)

    rsc = base_proj_rsc
    rsc = rsc.replace('MediScan', title)
    rsc = rsc.replace('mediscan', slug)
    rsc = rsc.replace('Web application designed to analyze medicines and provide structured pharmaceutical information.', tagline)
    rsc = rsc.replace('https://github.com/Anjan007-git/mediscan', repo_url)
    rsc = rsc.replace('/work/outreach-os', f'/work/{next_slug}')
    rsc = rsc.replace('Outreach OS', next_title)
    rsc = rsc.replace('OutreachOS', next_title)

    with open(f'cloned_site/work/{slug}.rsc', 'w', encoding='utf-8') as f:
        f.write(rsc)
    print(f"Verified files written for {slug}")

print("=== PHASE 1.1 CORRECTIONS COMPLETED ===")
