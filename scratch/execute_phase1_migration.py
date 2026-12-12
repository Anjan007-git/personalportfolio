import os
import re
import json
import shutil

print("--- Starting Phase 1 Migration Script ---")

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
        "updatedAt": "2026-11-20T00:00:00.000Z",
        "problem": "Clinical imaging workloads face severe turnaround delays and diagnostic bottlenecks, especially in high-volume radiological practices where cross-verification is labor-intensive.",
        "solution": "MediScan provides automated anomaly detection, anatomical segmentation, and preliminary diagnostic reporting to assist medical professionals with fast, reliable cross-validation.",
        "architecture": "Dual-stage inference pipeline featuring CNN and Vision-Transformer feature extractors, decoupled inference workers via FastAPI microservices, and a high-performance Next.js interface with DICOM viewer support."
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
        "updatedAt": "2026-11-15T00:00:00.000Z",
        "problem": "Traditional outbound workflows suffer from fragmented data pipelines, generic spam-like templates, and manual deliverability monitoring across separate tools.",
        "solution": "Outreach OS orchestrates dynamic lead enrichment, intent-based context generation, queue-backed deliverability controls, and real-time response classification.",
        "architecture": "Event-driven worker architecture utilizing BullMQ and Redis for throttled deliverability queues, PostgreSQL for state management, and an interactive dashboard for pipeline analytics."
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
        "updatedAt": "2026-11-10T00:00:00.000Z",
        "problem": "Single-prompt LLM architectures degrade on long-horizon, multi-step tasks requiring external verification, persistent context, and specialized sub-tasks.",
        "solution": "Quelvyn AI establishes a coordinator-worker topology with partitioned episodic memory, structured schema-based tool routing, and automated self-correction loops.",
        "architecture": "Graph-based execution DAG with state checkpoints, dynamic tool sandboxing, asynchronous message queues, and real-time step streaming over WebSockets."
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
        "updatedAt": "2026-11-05T00:00:00.000Z",
        "problem": "Managing large file uploads across distributed teams often leads to timeout failures, unmanaged bandwidth costs, and complex permissions.",
        "solution": "CloudFile Manager offers resilient multipart parallel uploading, presigned direct-to-cloud streams, automatic format transcode triggers, and role-based sharing.",
        "architecture": "Resilient direct-to-storage presigned upload architecture with checksum verification, webhook-driven lifecycle metadata sync, and responsive search indexing."
    }
]

print("1. Updating cloned_site/work.rsc ...")
with open('cloned_site/work.rsc', 'r', encoding='utf-8') as f:
    work_rsc = f.read()

# Replace line 17 in work.rsc
# The line starts with 17:["$","$L22",null,{"projects":[...]}]
lines = work_rsc.split('\n')
new_lines = []
for line in lines:
    if line.startswith('17:'):
        # build clean payload with NEW_PROJECTS
        payload = ["$", "$L22", None, {"projects": NEW_PROJECTS}]
        new_lines.append('17:' + json.dumps(payload, separators=(',', ':')))
    else:
        new_lines.append(line)

updated_work_rsc = '\n'.join(new_lines)
with open('cloned_site/work.rsc', 'w', encoding='utf-8') as f:
    f.write(updated_work_rsc)
print("Updated cloned_site/work.rsc successfully.")

print("2. Updating cloned_site/work.html and cloned_site/work/index.html ...")
for work_html_path in ['cloned_site/work.html', 'cloned_site/work/index.html']:
    if os.path.exists(work_html_path):
        with open(work_html_path, 'r', encoding='utf-8') as f:
            html = f.read()
        
        # Replace the __next_f push for line 17
        def replace_push_17(m):
            payload = ["$", "$L22", None, {"projects": NEW_PROJECTS}]
            encoded = json.dumps('17:' + json.dumps(payload, separators=(',', ':')))[1:-1]
            return f'self.__next_f.push([1,"{encoded}"])'
        
        html = re.sub(r'self\.__next_f\.push\(\[1,"17:\[\\"\$\\".*?\]"\]\)', replace_push_17, html)
        
        # Also clean up HTML list elements in work.html
        # Replace rapid-crisis-response, credzen etc. references
        old_slugs = ['rapid-crisis-response', 'credzen', 'awesome-dev-agents', 'fifa-2026-dashboard',
                     'ajinkya-jadhav-photography', 'ignisia-26', 'mediq', 'blucarbon', 'siri', 'sre-copilot']
        for s in old_slugs:
            html = html.replace(f'/work/{s}', '/work/mediscan')
        
        with open(work_html_path, 'w', encoding='utf-8') as f:
            f.write(html)
        print(f"Updated {work_html_path}")

print("Phase 1 work files updated.")
