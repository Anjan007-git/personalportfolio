import os
import re
import json

NEW_PROJECTS = [
    {
        "id": 1,
        "slug": "mediscan",
        "title": "MediScan",
        "tagline": "AI-powered medical scan analysis and clinical diagnostic assistance platform.",
        "summary": "A diagnostic imaging platform that processes MRI, CT, and X-ray scans with deep learning models, generating structured clinical findings, anomaly localization, and patient-ready reports.",
        "role": "System Architecture & ML Engineering",
        "year": 2026,
        "status": "Production Prototype",
        "categories": ["AI/ML", "Healthcare", "Computer Vision", "Full Stack"],
        "stack": ["Python", "PyTorch", "FastAPI", "React", "Next.js", "Tailwind CSS", "Docker", "OpenCV"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/mediscan"}],
        "cover": {"url": "/mockups-projects/mediscan-cover.png", "width": 1450, "height": 1085, "alt": "MediScan diagnostic imaging analysis dashboard", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/mediscan-cover.png", "width": 1450, "height": 1085, "alt": "MediScan interface showing MRI anomaly localization", "kind": "image"}
        ],
        "accentColor": "#3B82F6",
        "featured": True,
        "published": True,
        "sortOrder": 1,
        "seoTitle": "MediScan — AI Diagnostic Imaging Platform",
        "seoDescription": "MediScan by Anjan Prajapati: AI-powered medical scan analysis and clinical diagnostic assistance platform.",
        "updatedAt": "2026-11-20T00:00:00.000Z"
    },
    {
        "id": 2,
        "slug": "outreach-os",
        "title": "Outreach OS",
        "tagline": "Autonomous outbound campaign orchestration and lead intelligence engine.",
        "summary": "An automated B2B outbound infrastructure that enriches prospect data, synthesizes personalized multi-touch communication, and monitors engagement across communication channels.",
        "role": "Lead Architect & Developer",
        "year": 2026,
        "status": "Active Development",
        "categories": ["Autonomous Agents", "SaaS", "Automation", "Full Stack"],
        "stack": ["TypeScript", "Node.js", "Next.js", "PostgreSQL", "Redis", "BullMQ", "Tailwind CSS", "OpenAI API"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/outreach-os"}],
        "cover": {"url": "/mockups-projects/outreach-cover.png", "width": 1536, "height": 1024, "alt": "Outreach OS campaign pipeline and automation dashboard", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/outreach-cover.png", "width": 1536, "height": 1024, "alt": "Outreach OS automated email sequence view", "kind": "image"}
        ],
        "accentColor": "#8B5CF6",
        "featured": True,
        "published": True,
        "sortOrder": 2,
        "seoTitle": "Outreach OS — Autonomous Outbound Engine",
        "seoDescription": "Outreach OS by Anjan Prajapati: Autonomous outbound campaign orchestration and lead intelligence engine.",
        "updatedAt": "2026-11-15T00:00:00.000Z"
    },
    {
        "id": 3,
        "slug": "quelvyn-ai",
        "title": "Quelvyn AI",
        "tagline": "Multi-agent system engineering framework and autonomous task orchestration platform.",
        "summary": "A modular framework for coordinating specialized LLM agents, dynamic memory retrieval, and deterministic tool execution across enterprise workflows.",
        "role": "Agentic AI Engineer",
        "year": 2026,
        "status": "Core Framework",
        "categories": ["Generative AI", "Agentic Systems", "LLM Orchestration", "Python"],
        "stack": ["Python", "LangChain", "FastAPI", "Vector DB", "ChromaDB", "React", "WebSockets", "Docker"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/quelvyn-ai"}],
        "cover": {"url": "/mockups-projects/quelvyn-cover.png", "width": 1400, "height": 1000, "alt": "Quelvyn AI multi-agent orchestration topology graph", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/quelvyn-cover.png", "width": 1400, "height": 1000, "alt": "Quelvyn AI execution graph and live agent steps", "kind": "image"}
        ],
        "accentColor": "#10B981",
        "featured": True,
        "published": True,
        "sortOrder": 3,
        "seoTitle": "Quelvyn AI — Multi-Agent System Framework",
        "seoDescription": "Quelvyn AI by Anjan Prajapati: Multi-agent system engineering framework and autonomous task orchestration platform.",
        "updatedAt": "2026-11-10T00:00:00.000Z"
    },
    {
        "id": 4,
        "slug": "cloudfile-manager",
        "title": "CloudFile Manager",
        "tagline": "High-throughput cloud storage and distributed file management service.",
        "summary": "A secure cloud asset storage and lifecycle management platform featuring chunked multipart uploads, fine-grained access control, and edge-cached asset distribution.",
        "role": "Backend & Cloud Engineer",
        "year": 2026,
        "status": "Production Service",
        "categories": ["Cloud Infrastructure", "Distributed Systems", "Full Stack", "Security"],
        "stack": ["Go", "Node.js", "React", "AWS S3 / Cloud Storage", "Redis", "PostgreSQL", "Docker", "Tailwind CSS"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/cloudfile-manager"}],
        "cover": {"url": "/mockups-projects/cloudfile-cover.png", "width": 1400, "height": 1000, "alt": "CloudFile Manager distributed file explorer", "kind": "image"},
        "gallery": [
            {"url": "/mockups-projects/cloudfile-cover.png", "width": 1400, "height": 1000, "alt": "CloudFile Manager upload metrics and asset lifecycle view", "kind": "image"}
        ],
        "accentColor": "#F59E0B",
        "featured": True,
        "published": True,
        "sortOrder": 4,
        "seoTitle": "CloudFile Manager — Distributed Cloud Storage",
        "seoDescription": "CloudFile Manager by Anjan Prajapati: High-throughput cloud storage and distributed file management service.",
        "updatedAt": "2026-11-05T00:00:00.000Z"
    }
]

# 1. Update push line 17 in work.html and work/index.html
payload = ["$", "$L22", None, {"projects": NEW_PROJECTS}]
encoded_payload = json.dumps('17:' + json.dumps(payload, separators=(',', ':')))[1:-1]
replacement_push = f'self.__next_f.push([1,"{encoded_payload}"])'

for work_path in ['cloned_site/work.html', 'cloned_site/work/index.html']:
    if os.path.exists(work_path):
        with open(work_path, 'r', encoding='utf-8') as f:
            c = f.read()

        c = re.sub(r'self\.__next_f\.push\(\[1,"17:.*?"\]\)', lambda m: replacement_push, c, count=1)
        
        # Replace old project names in schema
        c = c.replace('"name":"CredZen"', '"name":"Outreach OS"')
        c = c.replace('\"name\":\"CredZen\"', '\"name\":\"Outreach OS\"')
        c = c.replace('Explainable alternative credit scoring for credit-invisible people in India.',
                      'Autonomous outbound campaign orchestration and lead intelligence engine.')
        c = c.replace('An AI health companion that takes a patient from scan to specialist.',
                      'Multi-agent system engineering framework and autonomous task orchestration platform.')
        c = c.replace('"name":"MediQ"', '"name":"Quelvyn AI"')
        c = c.replace('\"name\":\"MediQ\"', '\"name\":\"Quelvyn AI\"')

        with open(work_path, 'w', encoding='utf-8') as f:
            f.write(c)
        print(f"Updated push in {work_path}")

# 2. Update work.rsc
with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    rsc = f.read()

rsc = rsc.replace('"name":"CredZen"', '"name":"Outreach OS"')
rsc = rsc.replace('Explainable alternative credit scoring for credit-invisible people in India.',
                  'Autonomous outbound campaign orchestration and lead intelligence engine.')
rsc = rsc.replace('"name":"MediQ"', '"name":"Quelvyn AI"')
rsc = rsc.replace('An AI health companion that takes a patient from scan to specialist.',
                  'Multi-agent system engineering framework and autonomous task orchestration platform.')
rsc = rsc.replace('CredZen builds an alternative credit signal from financial behaviour the person agrees to share',
                  'Outreach OS builds autonomous outbound workflows with dynamic context retrieval and queue throttles')
rsc = rsc.replace('MediQ puts the whole path in one platform, with separate experiences for patients and for doctors.',
                  'Quelvyn AI coordinates multi-agent systems with episodic memory and structured tool execution.')

with open('cloned_site/work.rsc', 'w', encoding='utf-8') as f:
    f.write(rsc)
print("Updated work.rsc")

print("Done fix_work_and_clean.py")
