import json

projects = [
    {
        "id": 1,
        "slug": "mediscan",
        "title": "MediScan",
        "tagline": "Web application designed to analyze medicines and provide structured pharmaceutical information.",
        "summary": "A modern web application built to analyze medicines and present users with reliable insights including usage, composition, precautions, and safety guidelines in an accessible interface.",
        "categories": ["Healthcare Utility", "Web Application", "TypeScript"],
        "url": "https://anjanprajapati.vercel.app/work/mediscan",
        "image": "/mockups-projects/mediscan-cover.png",
        "alt": "MediScan medicine analyzer dashboard",
        "year": 2026,
        "role": "Frontend & Full Stack Developer"
    },
    {
        "id": 2,
        "slug": "outreach-os",
        "title": "Outreach OS",
        "tagline": "Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
        "summary": "A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email campaigns, monitor message status, and assist with copy synthesis.",
        "categories": ["Automation", "Email Infrastructure", "Full Stack"],
        "url": "https://anjanprajapati.vercel.app/work/outreach-os",
        "image": "/mockups-projects/outreach-cover.png",
        "alt": "Outreach OS campaign pipeline and email automation dashboard",
        "year": 2026,
        "role": "Full Stack Developer"
    },
    {
        "id": 3,
        "slug": "quelvyn-ai",
        "title": "Quelvyn AI",
        "tagline": "Multi-agent system engineering framework and autonomous task orchestration platform.",
        "summary": "A modular architecture exploring coordinated LLM agents, dynamic memory retrieval, and deterministic tool execution for multi-step task workflows.",
        "categories": ["Generative AI", "Agentic Systems", "LLM Orchestration"],
        "url": "https://anjanprajapati.vercel.app/work/quelvyn-ai",
        "image": "/mockups-projects/quelvyn-cover.png",
        "alt": "Quelvyn AI multi-agent orchestration architecture",
        "year": 2026,
        "role": "Agentic AI Developer"
    },
    {
        "id": 4,
        "slug": "cloudfile-manager",
        "title": "CloudFile Manager",
        "tagline": "Cloud asset storage and file management application with local and cloud uploads.",
        "summary": "A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.",
        "categories": ["Cloud Storage", "Web Application", "TypeScript"],
        "url": "https://anjanprajapati.vercel.app/work/cloudfile-manager",
        "image": "/mockups-projects/cloudfile-cover.png",
        "alt": "CloudFile Manager distributed file explorer",
        "year": 2026,
        "role": "Full Stack Developer"
    }
]

# 1. ItemList schema for Home and Work pages
item_list_elements = []
for idx, p in enumerate(projects):
    item_list_elements.append({
        "@type": "ListItem",
        "position": idx + 1,
        "name": p["title"],
        "description": p["tagline"],
        "url": p["url"]
    })

item_list_schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Projects by Anjan Prajapati",
    "numberOfItems": 4,
    "itemListElement": item_list_elements
}

schema_str = json.dumps(item_list_schema, separators=(',', ':'))
print("Schema string:")
print(schema_str)
print("Length:", len(schema_str.encode('utf-8')), hex(len(schema_str.encode('utf-8'))))
