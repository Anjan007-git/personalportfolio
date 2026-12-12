import json

# 1. Clean 4 projects definitions
projects = [
    {
        "id": 1,
        "slug": "mediscan",
        "title": "MediScan",
        "tagline": "Web application designed to analyze medicines and provide structured pharmaceutical information.",
        "summary": "A modern web application built to analyze medicines and present users with reliable insights including usage, composition, precautions, and safety guidelines in an accessible interface.",
        "role": "Frontend & Full Stack Developer",
        "year": 2026,
        "status": "Production Prototype",
        "categories": ["Healthcare Utility", "Web Application", "TypeScript"],
        "stack": ["React", "TypeScript", "Vite", "Tailwind CSS", "Shadcn UI", "Supabase"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/mediscan"}],
        "cover": {"url": "/mockups-projects/mediscan-cover.png", "width": 1450, "height": 1085, "alt": "MediScan medicine analyzer dashboard and drug interaction view", "kind": "image"},
        "gallery": [{"url": "/mockups-projects/mediscan-cover.png", "width": 1450, "height": 1085, "alt": "MediScan medicine analyzer dashboard", "kind": "image"}],
        "metrics": [],
        "award": None,
        "accentColor": "#3B82F6",
        "featured": True,
        "published": True,
        "sortOrder": 1,
        "seoTitle": "MediScan — Medicine Analyzer",
        "seoDescription": "MediScan by Anjan Prajapati: Web application designed to analyze medicines and provide structured pharmaceutical information.",
        "updatedAt": "2026-11-20T00:00:00.000Z"
    },
    {
        "id": 2,
        "slug": "outreach-os",
        "title": "Outreach OS",
        "tagline": "Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
        "summary": "A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email campaigns, monitor message status, and assist with copy synthesis.",
        "role": "Full Stack Developer",
        "year": 2026,
        "status": "Active Development",
        "categories": ["Automation", "Email Infrastructure", "Full Stack"],
        "stack": ["React", "TypeScript", "Node.js", "Express", "Vite", "Tailwind CSS", "Gmail API", "Google Gemini AI"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/OutreachOS"}],
        "cover": {"url": "/mockups-projects/outreach-cover.png", "width": 1536, "height": 1024, "alt": "Outreach OS campaign pipeline and email automation dashboard", "kind": "image"},
        "gallery": [{"url": "/mockups-projects/outreach-cover.png", "width": 1536, "height": 1024, "alt": "Outreach OS campaign pipeline and email automation dashboard", "kind": "image"}],
        "metrics": [],
        "award": None,
        "accentColor": "#8B5CF6",
        "featured": True,
        "published": True,
        "sortOrder": 2,
        "seoTitle": "Outreach OS — Email Outreach & Automation Platform",
        "seoDescription": "Outreach OS by Anjan Prajapati: Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
        "updatedAt": "2026-11-15T00:00:00.000Z"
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
        "categories": ["Generative AI", "Agentic Systems", "LLM Orchestration"],
        "stack": ["Python", "Agentic Workflows", "LLM APIs", "FastAPI"],
        "links": [{"label": "GitHub (Private / In Dev)", "url": "https://github.com/Anjan007-git/quelvyn-ai"}],
        "cover": {"url": "/mockups-projects/quelvyn-cover.png", "width": 1400, "height": 1000, "alt": "Quelvyn AI multi-agent orchestration architecture", "kind": "image"},
        "gallery": [{"url": "/mockups-projects/quelvyn-cover.png", "width": 1400, "height": 1000, "alt": "Quelvyn AI multi-agent orchestration architecture", "kind": "image"}],
        "metrics": [],
        "award": None,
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
        "tagline": "Cloud asset storage and file management application with local and cloud uploads.",
        "summary": "A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.",
        "role": "Full Stack Developer",
        "year": 2026,
        "status": "Production Prototype",
        "categories": ["Cloud Storage", "Web Application", "TypeScript"],
        "stack": ["React", "TypeScript", "Node.js", "Express", "Vite", "Firebase", "Firestore", "Google AI Studio"],
        "links": [{"label": "GitHub", "url": "https://github.com/Anjan007-git/Cloudfilemanager"}],
        "cover": {"url": "/mockups-projects/cloudfile-cover.png", "width": 1400, "height": 1000, "alt": "CloudFile Manager cloud asset explorer and file upload dashboard", "kind": "image"},
        "gallery": [{"url": "/mockups-projects/cloudfile-cover.png", "width": 1400, "height": 1000, "alt": "CloudFile Manager cloud asset explorer and file upload dashboard", "kind": "image"}],
        "metrics": [],
        "award": None,
        "accentColor": "#F59E0B",
        "featured": True,
        "published": True,
        "sortOrder": 4,
        "seoTitle": "CloudFile Manager — File Management Service",
        "seoDescription": "CloudFile Manager by Anjan Prajapati: Cloud asset storage and file management application with local and cloud uploads.",
        "updatedAt": "2026-11-05T00:00:00.000Z"
    }
]

# 2. Schema ItemLists
def get_index_itemlist():
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": "https://anjanprajapati.vercel.app#webpage",
                "url": "https://anjanprajapati.vercel.app",
                "name": "Anjan Prajapati — Full-Stack Engineer & AI Systems Developer",
                "description": "Selected engineering and design work by Anjan Prajapati.",
                "isPartOf": {"@id": "https://anjanprajapati.vercel.app/#website"},
                "about": {"@id": "https://anjanprajapati.vercel.app/#person"},
                "mainEntity": {
                    "@type": "ItemList",
                    "itemListElement": [
                        {
                            "@type": "ListItem",
                            "position": 1,
                            "name": "MediScan",
                            "description": "Web application designed to analyze medicines and provide structured pharmaceutical information.",
                            "url": "https://anjanprajapati.vercel.app/work/mediscan"
                        },
                        {
                            "@type": "ListItem",
                            "position": 2,
                            "name": "Outreach OS",
                            "description": "Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
                            "url": "https://anjanprajapati.vercel.app/work/outreach-os"
                        },
                        {
                            "@type": "ListItem",
                            "position": 3,
                            "name": "Quelvyn AI",
                            "description": "Multi-agent system engineering framework and autonomous task orchestration platform.",
                            "url": "https://anjanprajapati.vercel.app/work/quelvyn-ai"
                        },
                        {
                            "@type": "ListItem",
                            "position": 4,
                            "name": "CloudFile Manager",
                            "description": "Cloud asset storage and file management application with local and cloud uploads.",
                            "url": "https://anjanprajapati.vercel.app/work/cloudfile-manager"
                        }
                    ]
                }
            }
        ]
    }

def get_work_itemlist():
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                "@id": "https://anjanprajapati.vercel.app/work#webpage",
                "url": "https://anjanprajapati.vercel.app/work",
                "name": "Work — Anjan Prajapati",
                "description": "All work and case studies across full-stack engineering, agentic systems, and cloud infrastructure.",
                "isPartOf": {"@id": "https://anjanprajapati.vercel.app/#website"},
                "about": {"@id": "https://anjanprajapati.vercel.app/#person"},
                "mainEntity": {
                    "@type": "ItemList",
                    "numberOfItems": 4,
                    "itemListElement": [
                        {
                            "@type": "ListItem",
                            "position": 1,
                            "name": "MediScan",
                            "description": "Web application designed to analyze medicines and provide structured pharmaceutical information.",
                            "url": "https://anjanprajapati.vercel.app/work/mediscan"
                        },
                        {
                            "@type": "ListItem",
                            "position": 2,
                            "name": "Outreach OS",
                            "description": "Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
                            "url": "https://anjanprajapati.vercel.app/work/outreach-os"
                        },
                        {
                            "@type": "ListItem",
                            "position": 3,
                            "name": "Quelvyn AI",
                            "description": "Multi-agent system engineering framework and autonomous task orchestration platform.",
                            "url": "https://anjanprajapati.vercel.app/work/quelvyn-ai"
                        },
                        {
                            "@type": "ListItem",
                            "position": 4,
                            "name": "CloudFile Manager",
                            "description": "Cloud asset storage and file management application with local and cloud uploads.",
                            "url": "https://anjanprajapati.vercel.app/work/cloudfile-manager"
                        }
                    ]
                }
            }
        ]
    }

print("Components prepared.")
