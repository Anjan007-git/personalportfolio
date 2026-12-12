import json
import re
import os

case_studies_meta = {
    "mediscan": {
        "title": "MediScan",
        "slug": "mediscan",
        "tagline": "Web application designed to analyze medicines and provide structured pharmaceutical information.",
        "description": "A modern web application built to analyze medicines and present users with reliable insights including usage, composition, precautions, and safety guidelines in an accessible interface.",
        "role": "Frontend & Full Stack Developer",
        "year": "2026",
        "status": "Production Prototype",
        "categories_str": "Healthcare Utility · Web Application · TypeScript",
        "badge": "Medicine Intelligence",
        "github": "https://github.com/Anjan007-git/mediscan",
        "cover": "/mockups-projects/mediscan-cover.png",
        "accent": "#3B82F6",
        "stack": ["React", "TypeScript", "Vite", "Tailwind CSS", "Shadcn UI", "Supabase"],
        "problem": "Patients and consumers frequently encounter dense, confusing medication packaging and struggle to quickly find clear information on uses, dosage precautions, and contraindications.",
        "approach_1": "MediScan simplifies medicine comprehension by extracting and formatting critical drug details into an intuitive, accessible layout with structured safety insights and precautions.",
        "approach_2": "Users can search pharmaceutical profiles, review active ingredients, and check contraindications with structured guidance designed for clarity and safety.",
        "architecture_chart": "flowchart LR\\n  U[User Search] --> R[React Client]\\n  R --> S[Supabase Backend]\\n  S --> D[(Drug Database)]\\n  D --> S\\n  S --> P[Pharmaceutical Insights]\\n  P --> R",
        "outcome": "Shipped as a functional responsive medicine intelligence web prototype providing clear drug information, dosage guidance, and precautions.",
        "next": {
            "title": "Outreach OS",
            "slug": "outreach-os",
            "year": "2026",
            "cover": "/mockups-projects/outreach-cover.png",
            "alt": "Outreach OS campaign pipeline and email automation dashboard"
        }
    },
    "outreach-os": {
        "title": "Outreach OS",
        "slug": "outreach-os",
        "tagline": "Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
        "description": "A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email campaigns, monitor message status, and assist with copy synthesis.",
        "role": "Full Stack Developer",
        "year": "2026",
        "status": "Active Development",
        "categories_str": "Automation · Email Infrastructure · Full Stack",
        "badge": "Email Automation",
        "github": "https://github.com/Anjan007-git/OutreachOS",
        "cover": "/mockups-projects/outreach-cover.png",
        "accent": "#8B5CF6",
        "stack": ["React", "TypeScript", "Node.js", "Express", "Vite", "Tailwind CSS", "Gmail API", "Google Gemini AI"],
        "problem": "Manual email outreach across growing contact lists is repetitive, prone to inconsistent messaging, and difficult to track across personal campaigns.",
        "approach_1": "Outreach OS integrates contact management, automated dispatch scheduling, and Gemini AI writing assistance directly into a unified Gmail-integrated web interface.",
        "approach_2": "The system streamlines campaign configuration, message queueing, and deliverability tracking while ensuring compliant API authorization.",
        "architecture_chart": "flowchart LR\\n  C[Campaign Manager] --> E[Express Backend]\\n  E --> G[Gmail API]\\n  E --> AI[Gemini API]\\n  AI --> E\\n  E --> D[(Contact Database)]\\n  E <--> W[Web Dashboard]",
        "outcome": "Built full-stack automation platform enabling direct Gmail dispatch, message tracking, and AI-assisted email generation.",
        "next": {
            "title": "Quelvyn AI",
            "slug": "quelvyn-ai",
            "year": "2026",
            "cover": "/mockups-projects/quelvyn-cover.png",
            "alt": "Quelvyn AI multi-agent orchestration architecture"
        }
    },
    "quelvyn-ai": {
        "title": "Quelvyn AI",
        "slug": "quelvyn-ai",
        "tagline": "Multi-agent system engineering framework and autonomous task orchestration platform.",
        "description": "A modular architecture exploring coordinated LLM agents, dynamic memory retrieval, and deterministic tool execution for multi-step task workflows.",
        "role": "Agentic AI Developer",
        "year": "2026",
        "status": "In Development",
        "categories_str": "Generative AI · Agentic Systems · LLM Orchestration",
        "badge": "Agentic Orchestration",
        "github": "https://github.com/Anjan007-git/quelvyn-ai",
        "cover": "/mockups-projects/quelvyn-cover.png",
        "accent": "#10B981",
        "stack": ["Python", "Agentic Workflows", "LLM APIs", "FastAPI"],
        "problem": "Complex technical workflows require multi-step planning, state preservation, and tool execution that exceed the reliability of single-turn LLM calls.",
        "approach_1": "Quelvyn AI provides an extensible coordinator-agent pattern with partitioned memory and structured tool execution for deterministic task workflows.",
        "approach_2": "Agents coordinate sub-tasks across dynamic execution trees with validation checkpoints before state commits.",
        "architecture_chart": "flowchart LR\\n  T[Task Input] --> C[Coordinator Agent]\\n  C --> M[(Working Memory)]\\n  C --> W1[Worker Agent]\\n  C --> W2[Tool Executor]\\n  W2 --> O[Structured Output]",
        "outcome": "Engineered an autonomous multi-agent orchestration architecture supporting dynamic tool calling and persistent agent coordination.",
        "next": {
            "title": "CloudFile Manager",
            "slug": "cloudfile-manager",
            "year": "2026",
            "cover": "/mockups-projects/cloudfile-cover.png",
            "alt": "CloudFile Manager cloud asset explorer and file upload dashboard"
        }
    },
    "cloudfile-manager": {
        "title": "CloudFile Manager",
        "slug": "cloudfile-manager",
        "tagline": "Cloud asset storage and file management application with local and cloud uploads.",
        "description": "A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.",
        "role": "Full Stack Developer",
        "year": "2026",
        "status": "Production Prototype",
        "categories_str": "Cloud Storage · Web Application · TypeScript",
        "badge": "Asset Management",
        "github": "https://github.com/Anjan007-git/Cloudfilemanager",
        "cover": "/mockups-projects/cloudfile-cover.png",
        "accent": "#F59E0B",
        "stack": ["React", "TypeScript", "Node.js", "Express", "Vite", "Firebase", "Firestore", "Google AI Studio"],
        "problem": "Handling asset uploads, category filtering, and metadata storage across multiple team members requires lightweight, reliable cloud storage without unnecessary configuration overhead.",
        "approach_1": "CloudFile Manager provides direct file uploads, real-time metadata indexing, and cloud-backed storage with an intuitive file browser.",
        "approach_2": "Built-in search indexing and metadata tags enable team members to organize digital media and documents seamlessly.",
        "architecture_chart": "flowchart LR\\n  U[File Upload] --> C[React Client]\\n  C --> E[Express Middleware]\\n  E --> F[(Cloud Storage)]\\n  E --> D[(Firestore Metadata)]\\n  D --> C",
        "outcome": "Implemented cloud asset storage service with secure uploads, Firestore metadata indexing, and interactive search.",
        "next": {
            "title": "MediScan",
            "slug": "mediscan",
            "year": "2026",
            "cover": "/mockups-projects/mediscan-cover.png",
            "alt": "MediScan medicine analyzer dashboard and drug interaction view"
        }
    }
}

print("Case studies metadata prepared for all 4 projects.")
