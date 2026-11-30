export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectStep {
  title: string;
  detail: string;
}

export interface ProjectData {
  id: number;
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  summary: string;
  role: string;
  year: number;
  status: string;
  categories: string[];
  stack: string[];
  links: ProjectLink[];
  cover: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  accentColor: string;
  problem: string;
  approach: string[];
  architectureSummary: string;
  architectureNodes: { from: string; to: string; label?: string }[];
  pipeline: ProjectStep[];
  metrics: ProjectMetric[];
  next: {
    slug: string;
    title: string;
  };
}

export const PROFILE = {
  name: "Anjan Prajapati",
  shortName: "Anjan",
  brand: "Anjan®",
  role: "AI Engineer | Full-Stack Developer | Creative Technologist",
  headlineRole: "AI engineer and full-stack developer",
  location: "Mumbai, India",
  timezone: "Asia/Kolkata",
  email: "anjanp93722@gmail.com",
  availability: "Open to freelance and internships",
  resumeUrl: "/anjan-prajapati-cv.pdf",
  portraitUrl: "/hero-portfolio.png",
  avatarUrl: "/desktop/avatar.webp",
  profilePhotoUrl: "/anjan-prajapati.jpg",
  siteUrl: "https://personalportfoliozz.vercel.app",
  bio: "I'm Anjan Prajapati, an AI engineer and full-stack developer based in Mumbai. I build AI systems and the interfaces around them, from the model to the last pixel.",
  extendedBio: [
    "It started with curiosity about how things work. I began with plain HTML and CSS, moved on to JavaScript, React and the backend, and kept getting pulled toward the place where design and function meet.",
    "My interest in AI grew alongside the web work, once I saw how much it could change the way people use technology. Now I do both: the model and the product around it. Most of what I know came from building real things, alongside my degree."
  ],
  socials: [
    { label: "GitHub", url: "https://github.com/Anjan007-git", handle: "@Anjan007-git" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/anjan-prajapati", handle: "in/anjan-prajapati" },
    { label: "X", url: "https://x.com/anjan_prajapati", handle: "@anjan_prajapati" },
    { label: "LeetCode", url: "https://leetcode.com/u/Anjan007", handle: "u/Anjan007" }
  ],
  education: [
    {
      period: "2025 – 2029",
      degree: "B.E., Cloud Computing and Data Engineering",
      institution: "Shree L.R. Tiwari College of Engineering, University of Mumbai, Mumbai",
      note: "7.70 CGPA"
    },
    {
      period: "2022 – 2023",
      degree: "Web Development Certification",
      institution: "Training in modern web technologies",
      note: "Certified"
    }
  ],
  experience: [
    {
      period: "Nov 2024 – present",
      role: "Freelance Developer",
      company: "Independent",
      summary: "Web applications for clients, with API integrations and custom features: turning requirements into working software, designed and built end to end."
    },
    {
      period: "Jun – Aug 2025",
      role: "Gen AI and Agentic System Engineering Intern",
      company: "Lenovo",
      summary: "Built AI solutions including chatbots, hospital assistants, document verification and automation tools, using Python, FastAPI, LangChain, OCR, YOLO and Docker."
    }
  ],
  highlights: [
    { title: "Top 100 — Google Solution Challenge 2026", detail: "Recognized among top global engineering entries." },
    { title: "Lenovo Gen AI Internship (2025)", detail: "Shipped production chatbots, OCR verification, and YOLO pipelines." },
    { title: "4 Verified Full-Stack & AI Products", detail: "MediScan, OutreachOS, Quelvyn AI, and CloudFile Manager." },
    { title: "B.E. Cloud & Data Engineering", detail: "7.70 CGPA at University of Mumbai (2025–2029)." }
  ],
  capabilities: [
    {
      id: "01",
      title: "AI Engineering",
      description: "Models, pipelines and evaluation, taken from a notebook to a service that holds up in production."
    },
    {
      id: "02",
      title: "Agentic Systems",
      description: "Tool-using agents with guardrails, memory and clear failure modes, built on Gemini and Claude."
    },
    {
      id: "03",
      title: "Full-Stack Web",
      description: "Next.js, TypeScript and Postgres. Fast pages, typed APIs and deploys that don't need babysitting."
    },
    {
      id: "04",
      title: "UI/UX",
      description: "Interfaces designed in Figma and shipped in code, with the details intact."
    },
    {
      id: "05",
      title: "Hardware & IoT",
      description: "Raspberry Pi and Arduino builds that put voice, sensing and AI into the physical world."
    }
  ],
  interests: [
    "Open source AI & developer tools",
    "Autonomous systems & robotics",
    "Design & editorial typography",
    "Books on technology, philosophy and science fiction",
    "Mentoring in tech communities"
  ]
};

export interface SkillFolder {
  id: string;
  name: string;
  category: string;
  description: string;
  items: { name: string; icon?: string; note: string }[];
}

export const SKILL_FOLDERS: SkillFolder[] = [
  {
    id: "ai-ml",
    name: "AI / Machine Learning",
    category: "Core Intelligence",
    description: "Computer vision, OCR pipelines, and neural model deployment.",
    items: [
      { name: "TensorFlow", icon: "/icons/app-tensorflow.png", note: "Deep learning models & inference" },
      { name: "PyTorch", icon: "/icons/app-pytorch.png", note: "Neural architectures & training" },
      { name: "OpenCV", icon: "/icons/app-opencv.png", note: "Image processing & vision pipelines" },
      { name: "YOLO & OCR", note: "Real-time object detection & document verification" }
    ]
  },
  {
    id: "ai-agents",
    name: "AI Agents & LLMs",
    category: "Orchestration",
    description: "Multi-agent systems, tool calling, and structured synthesis.",
    items: [
      { name: "Google Gemini", icon: "/icons/app-gemini.png", note: "Multimodal reasoning & structured generation" },
      { name: "Claude", icon: "/icons/claude.svg", note: "Agentic coding & complex workflow synthesis" },
      { name: "LangChain", icon: "/icons/langchain.svg", note: "Chains, retrieval & memory state" },
      { name: "ElevenLabs", icon: "/icons/app-elevenlabs.png", note: "Voice synthesis for interactive agents" }
    ]
  },
  {
    id: "programming",
    name: "Programming",
    category: "Languages",
    description: "Typed application logic, systems scripting, and performance.",
    items: [
      { name: "Python", icon: "/icons/app-python.png", note: "AI services, FastAPI backends & automation" },
      { name: "TypeScript", icon: "/icons/app-typescript.png", note: "Type-safe full-stack web applications" },
      { name: "JavaScript", icon: "/icons/javascript.svg", note: "Browser runtime & Node.js tooling" },
      { name: "C++", icon: "/icons/app-cplusplus.png", note: "Algorithms, competitive coding & embedded" }
    ]
  },
  {
    id: "frontend",
    name: "Frontend Development",
    category: "Web Interfaces",
    description: "Fast, accessible, motion-crafted React & Next.js interfaces.",
    items: [
      { name: "React", icon: "/icons/app-react.png", note: "Component systems & interactive state" },
      { name: "Next.js", icon: "/icons/app-nextjs.png", note: "App Router, SSR & production web apps" },
      { name: "Tailwind CSS", note: "Design tokens & responsive layouts" },
      { name: "Vite & Shadcn UI", note: "Rapid SPA builds & accessible primitives" }
    ]
  },
  {
    id: "backend",
    name: "Backend Development",
    category: "APIs & Services",
    description: "REST APIs, OAuth2 integrations, and real-time servers.",
    items: [
      { name: "FastAPI", icon: "/icons/app-fastapi.png", note: "High-performance Python AI APIs" },
      { name: "Node.js", icon: "/icons/app-nodejs.png", note: "Express servers & middleware" },
      { name: "Socket.IO", note: "Real-time bidirectional event streams" },
      { name: "Gmail API", note: "Authorized OAuth2 campaign dispatch" }
    ]
  },
  {
    id: "databases",
    name: "Databases",
    category: "Data Layer",
    description: "Relational schemas, real-time document stores, and cloud sync.",
    items: [
      { name: "PostgreSQL", icon: "/icons/app-postgresql.png", note: "Relational data & typed queries" },
      { name: "Firebase & Firestore", icon: "/icons/app-firebase.png", note: "Real-time cloud documents & FCM" },
      { name: "MongoDB", icon: "/icons/app-mongodb.png", note: "Flexible document persistence" },
      { name: "Supabase", note: "Managed Postgres & auth backend" }
    ]
  },
  {
    id: "cloud-devops",
    name: "Cloud / DevOps",
    category: "Infrastructure",
    description: "Containerized deployments and cloud AI platforms.",
    items: [
      { name: "Docker", icon: "/icons/app-docker.png", note: "Reproducible containers & services" },
      { name: "Vertex AI", note: "Cloud model hosting & evaluation" },
      { name: "Google AI Studio", note: "Rapid prompt prototyping & APIs" },
      { name: "Vercel", note: "Zero-config production edge deploys" }
    ]
  },
  {
    id: "ui-ux",
    name: "UI / UX",
    category: "Design Craft",
    description: "Editorial typography, 3D modeling, and interface prototyping.",
    items: [
      { name: "Figma", icon: "/icons/figma.svg", note: "Wireframes, tokens & UI systems" },
      { name: "Framer", icon: "/icons/framer.avif", note: "Interactive motion prototypes" },
      { name: "Photoshop", icon: "/icons/photoshop.avif", note: "Visual assets & compositing" },
      { name: "Blender", icon: "/icons/app-blender.png", note: "3D scenes & product renders" }
    ]
  },
  {
    id: "devtools-hw",
    name: "Developer Tools & IoT",
    category: "Tooling & Hardware",
    description: "Version control workflows and physical computing prototypes.",
    items: [
      { name: "GitHub", icon: "/icons/github.svg", note: "Source control, PRs & CI workflows" },
      { name: "Arduino", icon: "/icons/app-arduino.png", note: "Microcontroller sensing & actuation" },
      { name: "Raspberry Pi", icon: "/icons/app-raspberrypi.png", note: "Edge AI & voice hardware builds" },
      { name: "Webflow", icon: "/icons/webflow.avif", note: "Marketing & client web builds" }
    ]
  }
];

export const TECH_SHOWCASE = [
  { name: "Python", icon: "/icons/app-python.png", category: "Language" },
  { name: "TypeScript", icon: "/icons/app-typescript.png", category: "Language" },
  { name: "React", icon: "/icons/app-react.png", category: "Frontend" },
  { name: "Next.js", icon: "/icons/app-nextjs.png", category: "Framework" },
  { name: "FastAPI", icon: "/icons/app-fastapi.png", category: "Backend" },
  { name: "Node.js", icon: "/icons/app-nodejs.png", category: "Backend" },
  { name: "Gemini", icon: "/icons/app-gemini.png", category: "AI / LLM" },
  { name: "Claude", icon: "/icons/claude.svg", category: "AI / LLM" },
  { name: "LangChain", icon: "/icons/langchain.svg", category: "Agents" },
  { name: "TensorFlow", icon: "/icons/app-tensorflow.png", category: "ML" },
  { name: "PyTorch", icon: "/icons/app-pytorch.png", category: "ML" },
  { name: "OpenCV", icon: "/icons/app-opencv.png", category: "Vision" },
  { name: "PostgreSQL", icon: "/icons/app-postgresql.png", category: "Database" },
  { name: "Firebase", icon: "/icons/app-firebase.png", category: "Cloud DB" },
  { name: "MongoDB", icon: "/icons/app-mongodb.png", category: "Database" },
  { name: "Docker", icon: "/icons/app-docker.png", category: "DevOps" },
  { name: "Figma", icon: "/icons/figma.svg", category: "Design" },
  { name: "Framer", icon: "/icons/framer.avif", category: "Motion" },
  { name: "Blender", icon: "/icons/app-blender.png", category: "3D" },
  { name: "Arduino", icon: "/icons/app-arduino.png", category: "Hardware" },
  { name: "Raspberry Pi", icon: "/icons/app-raspberrypi.png", category: "Hardware" },
  { name: "ElevenLabs", icon: "/icons/app-elevenlabs.png", category: "Voice AI" },
  { name: "JavaScript", icon: "/icons/javascript.svg", category: "Language" },
  { name: "C++", icon: "/icons/app-cplusplus.png", category: "Systems" }
];

export const PROJECTS: ProjectData[] = [
  {
    id: 1,
    number: "01",
    slug: "mediscan",
    title: "MediScan",
    subtitle: "AI-Powered Health Application",
    tagline: "Web application designed to analyze medicines and provide structured pharmaceutical information.",
    summary: "A modern web application built to analyze medicines and present users with reliable insights including usage, composition, precautions, and safety guidelines in an accessible interface.",
    role: "AI & Healthcare Applications Engineer",
    year: 2026,
    status: "Production Prototype",
    categories: ["Healthcare Utility", "Web Application", "TypeScript"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Shadcn UI", "Supabase"],
    links: [
      { label: "GitHub", url: "https://github.com/Anjan007-git/mediscan" }
    ],
    cover: {
      url: "/mockups-projects/mediscan-cover.png",
      width: 1450,
      height: 1085,
      alt: "MediScan medicine analyzer dashboard"
    },
    accentColor: "#3B82F6",
    problem: "Patients and consumers frequently encounter dense, confusing medication packaging and struggle to quickly find clear information on uses, dosage precautions, and contraindications.",
    approach: [
      "MediScan simplifies medicine comprehension by extracting and formatting critical drug details into an intuitive, accessible layout with structured safety insights and precautions.",
      "Users can search pharmaceutical profiles, review active ingredients, and check contraindications with structured guidance designed for clarity and safety."
    ],
    architectureSummary: "Single-page responsive frontend built with React, Vite, and TypeScript, styled with Tailwind CSS and Radix UI / Shadcn components, with data persistence and backend services on Supabase.",
    architectureNodes: [
      { from: "User Search", to: "React Client" },
      { from: "React Client", to: "Supabase Backend" },
      { from: "Supabase Backend", to: "Drug Database" },
      { from: "Drug Database", to: "Pharmaceutical Insights" }
    ],
    pipeline: [
      { title: "Query submission", detail: "Structured request payload dispatched from the client application." },
      { title: "Data ingestion", detail: "Inputs validated and sanitized against security policies and schema specifications." },
      { title: "Profile retrieval", detail: "Active ingredients, usage guidance, and contraindications queried from Supabase." },
      { title: "Structured presentation", detail: "Safety warnings and composition rendered in an accessible, scannable layout." }
    ],
    metrics: [
      { value: "< 3 s", label: "Response latency" },
      { value: "4", label: "Core modules" },
      { value: "TypeScript", label: "Strict client typing" },
      { value: "Prototype", label: "Deployment state" }
    ],
    next: { slug: "outreach-os", title: "OutreachOS" }
  },
  {
    id: 2,
    number: "02",
    slug: "outreach-os",
    title: "OutreachOS",
    subtitle: "AI-Powered Outreach & CRM Platform",
    tagline: "Email outreach and automation platform with Gmail integration, contact management, and Gemini AI assistance.",
    summary: "A full-stack outreach automation system that connects with authorized Google Workspace / Gmail accounts to dispatch personalized email campaigns, monitor message status, and assist with copy synthesis.",
    role: "Full Stack & Automation Engineer",
    year: 2026,
    status: "Active Development",
    categories: ["Automation", "Email Infrastructure", "Full Stack"],
    stack: ["React", "TypeScript", "Node.js", "Express", "Vite", "Tailwind CSS", "Gmail API", "Google Gemini AI"],
    links: [
      { label: "GitHub", url: "https://github.com/Anjan007-git/OutreachOS" }
    ],
    cover: {
      url: "/mockups-projects/outreach-cover.png",
      width: 1536,
      height: 1024,
      alt: "OutreachOS campaign pipeline and automation dashboard"
    },
    accentColor: "#8B5CF6",
    problem: "Manual email outreach across growing contact lists is repetitive, prone to inconsistent messaging, and difficult to track across personal campaigns.",
    approach: [
      "OutreachOS integrates contact management, automated dispatch scheduling, and Gemini AI writing assistance directly into a unified Gmail-integrated web interface.",
      "Authorized OAuth2 sessions connect cleanly to Google Workspace so campaigns are dispatched directly from the user's verified mailbox with full status visibility."
    ],
    architectureSummary: "Decoupled full-stack architecture with a React and Vite client, an Express and Node.js API backend, secure OAuth2 Gmail API integration, and Gemini AI API processing.",
    architectureNodes: [
      { from: "React Dashboard", to: "Express API" },
      { from: "Express API", to: "Gemini AI Synthesis" },
      { from: "Express API", to: "Gmail OAuth2 Dispatch" },
      { from: "Gmail OAuth2 Dispatch", to: "Campaign Status Tracker" }
    ],
    pipeline: [
      { title: "OAuth2 authorization", detail: "Secure Google Workspace token exchange for authorized Gmail access." },
      { title: "Contact segmentation", detail: "Structured recipient lists organized and validated before dispatch." },
      { title: "AI copy synthesis", detail: "Google Gemini generates personalized message drafts tailored to campaign context." },
      { title: "Scheduled dispatch", detail: "Node.js backend queues and tracks delivery status across campaigns." }
    ],
    metrics: [
      { value: "OAuth2", label: "Gmail authentication" },
      { value: "Gemini AI", label: "Copy synthesis" },
      { value: "Full Stack", label: "React + Express" },
      { value: "Active", label: "Development status" }
    ],
    next: { slug: "quelvyn-ai", title: "Quelvyn AI" }
  },
  {
    id: 3,
    number: "03",
    slug: "quelvyn-ai",
    title: "Quelvyn AI",
    subtitle: "Agentic AI Platform",
    tagline: "Multi-agent system engineering framework and autonomous task orchestration platform.",
    summary: "A modular architecture exploring coordinated LLM agents, dynamic memory retrieval, and deterministic tool execution for multi-step task workflows.",
    role: "Agentic Systems Engineer",
    year: 2026,
    status: "In Development",
    categories: ["Generative AI", "Agentic Systems", "LLM Orchestration"],
    stack: ["Python", "Agentic Workflows", "LLM APIs", "FastAPI"],
    links: [
      { label: "GitHub (Private / In Dev)", url: "https://github.com/Anjan007-git/quelvyn-ai" }
    ],
    cover: {
      url: "/mockups-projects/quelvyn-cover.png",
      width: 1400,
      height: 1000,
      alt: "Quelvyn AI multi-agent orchestration architecture"
    },
    accentColor: "#10B981",
    problem: "Complex technical workflows require multi-step planning, state preservation, and tool execution that exceed the reliability of single-turn LLM calls.",
    approach: [
      "Quelvyn AI provides an extensible coordinator-agent pattern with partitioned memory and structured tool execution for deterministic task workflows.",
      "Agents coordinate sub-tasks across dynamic execution trees with validation checkpoints before state commits."
    ],
    architectureSummary: "Graph-based orchestration pipeline with modular task routing, state persistence, and isolated tool execution environments powered by Python and FastAPI.",
    architectureNodes: [
      { from: "Task Prompt", to: "Coordinator Agent" },
      { from: "Coordinator Agent", to: "Partitioned Memory" },
      { from: "Coordinator Agent", to: "Tool Execution Tree" },
      { from: "Tool Execution Tree", to: "Validated State Commit" }
    ],
    pipeline: [
      { title: "Intent decomposition", detail: "Coordinator breaks high-level objectives into bounded sub-tasks." },
      { title: "Memory retrieval", detail: "Partitioned context fetches relevant state without polluting worker windows." },
      { title: "Deterministic tool call", detail: "Isolated FastAPI tool runners execute actions with schema validation." },
      { title: "Checkpoint verification", detail: "Outputs verified against guardrails before committing workflow state." }
    ],
    metrics: [
      { value: "Graph", label: "Execution topology" },
      { value: "Python", label: "FastAPI runtime" },
      { value: "Isolated", label: "Tool execution" },
      { value: "In Dev", label: "Active research" }
    ],
    next: { slug: "cloudfile-manager", title: "CloudFile Manager" }
  },
  {
    id: 4,
    number: "04",
    slug: "cloudfile-manager",
    title: "CloudFile Manager",
    subtitle: "Cloud-Based File Management Platform",
    tagline: "Cloud asset storage and file management application with local and cloud uploads.",
    summary: "A cloud file management web application allowing users to upload, organize, search, and manage assets with Firebase and Google AI Studio integration.",
    role: "Cloud & Full Stack Engineer",
    year: 2026,
    status: "Production Prototype",
    categories: ["Cloud Storage", "Web Application", "TypeScript"],
    stack: ["React", "TypeScript", "Node.js", "Express", "Vite", "Firebase", "Firestore", "Google AI Studio"],
    links: [
      { label: "GitHub", url: "https://github.com/Anjan007-git/Cloudfilemanager" }
    ],
    cover: {
      url: "/mockups-projects/cloudfile-cover.png",
      width: 1400,
      height: 1000,
      alt: "CloudFile Manager distributed file explorer"
    },
    accentColor: "#F59E0B",
    problem: "Handling asset uploads, category filtering, and metadata storage across multiple team members requires lightweight, reliable cloud storage without unnecessary configuration overhead.",
    approach: [
      "CloudFile Manager provides direct file uploads, real-time metadata indexing, and cloud-backed storage with an intuitive file browser.",
      "Built-in Google AI Studio integration assists with organizing and inspecting uploaded digital assets."
    ],
    architectureSummary: "Client-server architecture featuring a React and TypeScript frontend, Node.js and Express upload middleware, and Firebase Firestore for document metadata.",
    architectureNodes: [
      { from: "React File Browser", to: "Express Upload API" },
      { from: "Express Upload API", to: "Firebase Storage" },
      { from: "Express Upload API", to: "Firestore Metadata" },
      { from: "Google AI Studio", to: "Asset Tagging" }
    ],
    pipeline: [
      { title: "Direct upload", detail: "Files ingested via Express middleware with type and size validation." },
      { title: "Cloud persistence", detail: "Binary assets stored securely in Firebase-backed cloud storage." },
      { title: "Metadata indexing", detail: "Firestore indexes file attributes for instant search and category filtering." },
      { title: "AI-assisted organization", detail: "Google AI Studio helps summarize and categorize stored assets." }
    ],
    metrics: [
      { value: "Real-time", label: "Firestore indexing" },
      { value: "Dual", label: "Local & cloud sync" },
      { value: "TypeScript", label: "End-to-end client" },
      { value: "Prototype", label: "Deployment state" }
    ],
    next: { slug: "mediscan", title: "MediScan" }
  }
];

export const FAQS = [
  {
    q: "Who is Anjan Prajapati?",
    a: "I'm Anjan Prajapati, an AI engineer and full-stack developer based in Mumbai, India. I build AI systems and the interfaces around them, from the model to the last pixel. I'm studying for a Bachelor of Engineering (B.E.) in Cloud Computing and Data Engineering at Shree L.R. Tiwari College of Engineering, University of Mumbai."
  },
  {
    q: "What kind of work do you take on?",
    a: "AI Engineering (models, pipelines and evaluation), Agentic Systems (tool-using agents with guardrails and memory on Gemini and Claude), Full-Stack Web (Next.js, TypeScript and Postgres), UI/UX (interfaces designed in Figma and shipped in code), and Hardware & IoT (Raspberry Pi and Arduino)."
  },
  {
    q: "Which technologies do you work with?",
    a: "Python, TypeScript, JavaScript, C++, React, Next.js, FastAPI, Node.js, Gemini, Claude, LangChain, TensorFlow, PyTorch, OpenCV, PostgreSQL, Firebase, MongoDB, Docker, Figma, Framer, Blender, Arduino and Raspberry Pi."
  },
  {
    q: "What have you built?",
    a: "I have built and shipped MediScan (medicine analysis web app), OutreachOS (email outreach automation with Gemini AI and Gmail API), Quelvyn AI (multi-agent orchestration framework), and CloudFile Manager (cloud storage and digital asset management)."
  },
  {
    q: "What experience do you have?",
    a: "Freelance Developer (Nov 2024 – present) building end-to-end web applications for clients, and Gen AI & Agentic System Engineering Intern at Lenovo (Jun – Aug 2025) building chatbots, hospital assistants, document verification and automation tools."
  },
  {
    q: "Are you available for freelance work or internships?",
    a: "Yes. Open to freelance work and internships. Email anjanp93722@gmail.com or use the contact form; I usually reply within a day."
  }
];
