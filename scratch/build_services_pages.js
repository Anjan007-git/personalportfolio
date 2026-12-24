const fs = require("fs");
const path = require("path");

const SERVICES_DIR = path.join(__dirname, "..", "cloned_site", "services");

const WORK = {
  mediscan: {
    title: "MediScan",
    meta: "Healthcare Utility · Web Application · AI/ML",
    href: "/work/mediscan",
  },
  outreach: {
    title: "OutreachOS",
    meta: "Automation · Email Infrastructure · Full Stack",
    href: "/work/outreach-os",
  },
  quelvyn: {
    title: "Quelvyn AI",
    meta: "Generative AI · Agentic Systems",
    href: "/work/quelvyn-ai",
  },
  cloudfile: {
    title: "CloudFile Manager",
    meta: "Cloud Storage · Web Application",
    href: "/work/cloudfile-manager",
  },
  deployforge: {
    title: "DeployForge",
    meta: "Cloud & DevOps · Automation",
    href: "/work/deployforge",
  },
};

const SERVICES = [
  {
    slug: "3d-web-development",
    requirements: ["3D / WebGL experience", "Custom shaders", "Three.js scene", "Interactive website", "Performance optimization", "Not sure yet"],
    title: "3D Web Development",
    discipline: "WebGL · Three.js · Shaders",
    subtitle:
      "Immersive three-dimensional web experiences using WebGL, Three.js, and custom shaders.",
    image: "/images/services/3d-web-dev.jpg",
    involves: [
      "Real-time 3D scenes embedded directly into the browser without plugins or heavy desktop downloads. Every geometry pass, lighting setup, and shader is engineered to serve the story of the product rather than distract from it.",
      "Work focuses on predictable frame pacing across desktop and mobile GPUs, clean integration with existing web routing, and graceful fallbacks when WebGL is unavailable or reduced motion is enabled.",
    ],
    capabilities: [
      {
        name: "Custom WebGL & WebGL2 shaders",
        desc: "Vertex deformation, surface refraction, texture blending, and lightweight post-processing written in GLSL.",
      },
      {
        name: "Three.js scene architecture",
        desc: "Structured lighting, camera choreography, instancing, and memory-safe asset disposal for long-lived pages.",
      },
      {
        name: "Model & texture optimization",
        desc: "GLTF compression, mipmapped textures, and progressive loading so 3D scenes stay fast over real connections.",
      },
      {
        name: "Accessible fallbacks",
        desc: "Static imagery, semantic HTML equivalents, and prefers-reduced-motion handling built in from the start.",
      },
    ],
    approach: [
      {
        name: "Scope the visual intent",
        desc: "Define what the 3D scene needs to communicate, target devices, and how it fits the rest of the page.",
      },
      {
        name: "Prototype the core shader early",
        desc: "Validate motion feel, camera framing, and GPU cost inside the browser before layering polish.",
      },
      {
        name: "Integrate and harden",
        desc: "Connect scroll, pointer, and touch inputs cleanly, verify cleanup on route changes, and tune mobile performance.",
      },
    ],
    work: [],
    ctaHeading: "Planning a 3D experience on the web?",
    ctaCopy: "Share the concept, target devices, and timeline to work through a lean technical approach.",
  },
  {
    slug: "immersive-digital-experiences",
    requirements: ["Interactive website", "3D / WebGL experience", "Scroll choreography", "Motion & transitions", "Custom functionality", "Not sure yet"],
    title: "Immersive Digital Experiences",
    discipline: "Interactive Systems · Real-Time Web",
    subtitle:
      "Interactive installations and web experiences that respond to user input in real-time.",
    image: "/images/services/immersive-digital.jpg",
    involves: [
      "Digital spaces built around direct feedback: pointer movement, scroll velocity, touch gestures, and paced transitions that make an interface feel physically responsive.",
      "Rather than bolting animation on at the end, interaction physics and visual direction are designed together so every transition communicates hierarchy and keeps the user oriented.",
    ],
    capabilities: [
      {
        name: "Physics-informed interaction",
        desc: "Spring damping, momentum, inertia, and velocity-coupled visuals tuned to feel calm and intentional.",
      },
      {
        name: "Scroll-choreographed storytelling",
        desc: "Coordinated section transitions, sticky stages, and timeline-driven reveals using GSAP and scoped smooth scroll.",
      },
      {
        name: "Real-time input systems",
        desc: "Unified handling across mouse, trackpad, touch, and keyboard so interactions stay consistent everywhere.",
      },
      {
        name: "Frame-budget engineering",
        desc: "IntersectionObserver pausing, off-screen culling, and GPU-friendly transforms to keep motion silky.",
      },
    ],
    approach: [
      {
        name: "Map the interaction rhythm",
        desc: "Identify key focal moments and keep quieter reading sections calm and unobstructed.",
      },
      {
        name: "Build responsive states",
        desc: "Design desktop pointer interactions alongside clean, direct touch alternatives for phones and tablets.",
      },
      {
        name: "Verify motion comfort",
        desc: "Respect prefers-reduced-motion and ensure navigation stays crisp under rapid scrolling or back/forward jumps.",
      },
    ],
    work: [],
    ctaHeading: "Want an interface that feels alive?",
    ctaCopy: "Tell me about the launch, showcase, or product story you want people to experience.",
  },
  {
    slug: "creative-frontend-engineering",
    requirements: ["Interactive website", "Custom animations", "Design-to-code build", "Performance optimization", "Custom functionality", "Not sure yet"],
    title: "Creative Frontend Engineering",
    discipline: "UI Architecture · Motion · Performance",
    subtitle:
      "Pushing the boundaries of web UI/UX with custom interactions, animations, and performance optimization.",
    image: "/images/services/creative-frontend.jpg",
    involves: [
      "Production frontend engineering that bridges strong visual craft and reliable code. Clean component architecture, crisp typography, intentional motion, and careful attention to layout stability.",
      "The goal is an interface that holds up closely during real use — fast initial paint, predictable responsive behavior, keyboard accessibility, and maintainable code the team can keep shipping on.",
    ],
    capabilities: [
      {
        name: "Design-to-code fidelity",
        desc: "Translating typography, spacing systems, and editorial layouts accurately across breakpoints.",
      },
      {
        name: "Custom motion & page transitions",
        desc: "Shared-element transitions, timeline choreography, and subtle micro-interactions that clarify navigation.",
      },
      {
        name: "Frontend performance",
        desc: "Lean asset loading, avoiding layout shifts, clean event lifecycles, and fast interaction latency.",
      },
      {
        name: "Maintainable systems",
        desc: "Scoped CSS, clear module boundaries, and reusable patterns built for long-term iteration.",
      },
    ],
    approach: [
      {
        name: "Audit the foundations",
        desc: "Review tokens, typography hierarchy, assets, and routing before introducing new interactions.",
      },
      {
        name: "Engineer in vertical slices",
        desc: "Ship working interactive sections early so feel, pacing, and responsiveness can be judged directly in the browser.",
      },
      {
        name: "Polish across viewports",
        desc: "Refine spacing, contrast, focus states, and touch ergonomics across desktop, tablet, and mobile.",
      },
    ],
    work: [WORK.mediscan, WORK.cloudfile],
    ctaHeading: "Need a frontend built with care?",
    ctaCopy: "Send over your design direction, existing repo, or product idea and we can scope the build.",
  },
  {
    slug: "ai-agent-systems",
    requirements: ["AI integration", "Autonomous agent workflow", "RAG / retrieval pipeline", "Automation", "Custom functionality", "Not sure yet"],
    title: "AI Agent Systems",
    discipline: "LLM Orchestration · Tool Use · Memory",
    subtitle:
      "Custom AI-powered agents and workflows for business process automation and intelligent assistance.",
    image: "/images/services/ai-agent-systems.jpg",
    involves: [
      "Practical AI systems built to run reliably beyond a quick prompt demo. Structured tool calling, clear guardrails, context retrieval, and human-readable outputs integrated straight into web applications.",
      "Focus is on predictability and transparency — keeping workflows debuggable, handling failure modes cleanly, and exposing clear controls where people need to review or approve actions.",
    ],
    capabilities: [
      {
        name: "Multi-step agent orchestration",
        desc: "Coordinated task execution with explicit state transitions, retry handling, and deterministic tool interfaces.",
      },
      {
        name: "Retrieval & structured outputs",
        desc: "Grounding model responses in domain data and validating outputs against strict schemas before they hit the UI.",
      },
      {
        name: "API & application integration",
        desc: "Connecting LLM pipelines to FastAPI, Node.js, databases, and responsive frontend workflows.",
      },
      {
        name: "Fallback & error resilience",
        desc: "Graceful handling of rate limits, timeouts, and partial responses so user sessions stay intact.",
      },
    ],
    approach: [
      {
        name: "Define the real task boundary",
        desc: "Pin down inputs, permitted tools, failure paths, and where human review belongs.",
      },
      {
        name: "Build deterministic plumbing",
        desc: "Wrap model calls with schema validation, clear logging, and predictable state updates.",
      },
      {
        name: "Ship a clear interface",
        desc: "Surface agent status, reasoning steps, and editable results so users stay in control.",
      },
    ],
    work: [WORK.quelvyn, WORK.mediscan],
    ctaHeading: "Building an AI-powered product or agent?",
    ctaCopy: "Outline the workflow you want to automate or assist and what stack you are already using.",
  },
  {
    slug: "intelligent-workflow-automation",
    requirements: ["Automation", "AI integration", "API & tool integration", "Data pipeline", "Custom functionality", "Not sure yet"],
    title: "Intelligent Workflow Automation",
    discipline: "Automation · Pipelines · Integrations",
    subtitle:
      "Automating complex business processes with smart routing, data transformation, and decision engines.",
    image: "/images/services/workflow-automation.jpg",
    involves: [
      "Turning repetitive manual processes into reliable, auditable pipelines. Combining conventional backend automation with AI-assisted drafting, classification, and routing where it genuinely saves time.",
      "Everything is designed around existing tools and authorized APIs so automation slots into how work already happens without fragile workarounds.",
    ],
    capabilities: [
      {
        name: "End-to-end process pipelines",
        desc: "Connecting intake forms, email accounts, APIs, and databases into cohesive automated flows.",
      },
      {
        name: "Smart routing & transformation",
        desc: "Validating, enriching, and structuring incoming data before passing it downstream.",
      },
      {
        name: "AI-assisted content & triage",
        desc: "Using language models selectively for drafting, summarizing, and categorizing high-volume inputs.",
      },
      {
        name: "Status tracking & visibility",
        desc: "Clean dashboards and logs showing what ran, what succeeded, and what needs attention.",
      },
    ],
    approach: [
      {
        name: "Map the manual path",
        desc: "Document every step, handoff, and edge case in the existing workflow before automating.",
      },
      {
        name: "Automate the highest-friction seams",
        desc: "Start with clean API integrations and deterministic rules, adding AI only where judgment or language is needed.",
      },
      {
        name: "Instrument and hand over",
        desc: "Include clear status visibility, retry safety, and documentation for maintaining the pipeline.",
      },
    ],
    work: [WORK.outreach, WORK.deployforge],
    ctaHeading: "Have a workflow worth automating?",
    ctaCopy: "Describe the process, tools involved, and the bottlenecks you want to eliminate.",
  },
  {
    slug: "interactive-product-experiences",
    requirements: ["3D / WebGL experience", "Interactive website", "Product configurator", "Custom animations", "Custom functionality", "Not sure yet"],
    title: "Interactive Product Experiences",
    discipline: "Product Showcases · Configurators · 3D",
    subtitle:
      "Product showcases and configurators that let users explore and interact with products in 3D.",
    image: "/images/services/interactive-product.jpg",
    involves: [
      "Focused digital showcases that let visitors inspect details, explore states, and understand a product through direct interaction rather than static feature grids.",
      "Built for clarity and speed: fast-loading assets, responsive camera transitions, and clear pathways from exploration to action.",
    ],
    capabilities: [
      {
        name: "Interactive showcases",
        desc: "Guided product tours, scroll-linked highlights, and responsive media transitions.",
      },
      {
        name: "Real-time exploration & configurators",
        desc: "Smooth switching between views, finishes, or states with instant visual feedback.",
      },
      {
        name: "Sharp media presentation",
        desc: "Clean cropping, parallax framing, and high-DPI rendering that keeps imagery crisp on Retina displays.",
      },
      {
        name: "Conversion-ready flow",
        desc: "Direct, calm calls to action placed naturally alongside the product narrative.",
      },
    ],
    approach: [
      {
        name: "Structure the product story",
        desc: "Sequence what visitors should understand first, second, and last before touching effects.",
      },
      {
        name: "Craft tactile interactions",
        desc: "Tune easing, drag feel, and transitions so exploring the product feels effortless.",
      },
      {
        name: "Optimize across devices",
        desc: "Keep loading tight and controls comfortable on both wide monitors and handheld screens.",
      },
    ],
    work: [WORK.mediscan, WORK.outreach],
    ctaHeading: "Launching a product that deserves a closer look?",
    ctaCopy: "Send over your product details and goals to plan an interactive showcase.",
  },
  {
    slug: "webgl-spatial-experiences",
    requirements: ["3D / WebGL experience", "Spatial gallery / UI", "3D data visualization", "Custom shaders", "Interactive website", "Not sure yet"],
    title: "WebGL Spatial Experiences",
    discipline: "Spatial UI · Depth · Visualization",
    subtitle:
      "Spatial web applications with perspective correction, parallax, and three-dimensional data visualization.",
    image: "/images/services/webgl-spatial.jpg",
    involves: [
      "Web interfaces that use depth, perspective, and spatial continuity to make complex collections or structures easier to navigate.",
      "By combining hardware-accelerated rendering with clean typographic hierarchy, spatial layouts remain legible and calm rather than overwhelming.",
    ],
    capabilities: [
      {
        name: "Perspective & parallax systems",
        desc: "Camera-relative depth layers, curved panel deformation, and velocity-driven spatial motion.",
      },
      {
        name: "Continuous gallery navigation",
        desc: "Smooth transitions between spatial overviews and full editorial detail views.",
      },
      {
        name: "3D & spatial data views",
        desc: "Structured visual representations that stay interactive and readable as datasets grow.",
      },
      {
        name: "Lifecycle & memory discipline",
        desc: "Proper shader, buffer, and texture disposal so single-page and multi-page sites stay leak-free.",
      },
    ],
    approach: [
      {
        name: "Design the spatial model",
        desc: "Establish clear axes of movement and keep resting states flat and easy to scan.",
      },
      {
        name: "Tune the GPU pipeline",
        desc: "Minimize draw overhead and use high-quality filtering so text and imagery stay sharp in motion.",
      },
      {
        name: "Keep navigation grounded",
        desc: "Pair spatial interactions with standard scroll release, keyboard support, and accessible links.",
      },
    ],
    work: [WORK.quelvyn],
    ctaHeading: "Exploring a spatial interface on the web?",
    ctaCopy: "Share what you want users to navigate or visualize and we can shape a clean prototype.",
  },
  {
    slug: "digital-experience-engineering",
    requirements: ["Interactive website", "AI integration", "Automation", "3D / WebGL experience", "Custom functionality", "Not sure yet"],
    title: "Digital Experience Engineering",
    discipline: "End-to-End · Design · Engineering",
    subtitle:
      "End-to-end digital experience design, development, and optimization across all touchpoints.",
    image: "/images/services/digital-experience.jpg",
    involves: [
      "Taking a digital product or portfolio from early direction through architecture, visual craft, backend integration, and production deployment.",
      "Ideal when you want one cohesive engineering mindset across interface, motion, performance, and infrastructure instead of disconnected handoffs.",
    ],
    capabilities: [
      {
        name: "Architecture & technical direction",
        desc: "Choosing straightforward, maintainable stacks suited to the product and team.",
      },
      {
        name: "Full-stack implementation",
        desc: "Connecting responsive frontends, APIs, cloud storage, and deployment pipelines.",
      },
      {
        name: "Motion & editorial polish",
        desc: "Typography systems, coordinated page transitions, and restrained interaction design.",
      },
      {
        name: "Deployment & release hygiene",
        desc: "Clean build setup, environment configuration, and production readiness checks.",
      },
    ],
    approach: [
      {
        name: "Align on scope and priorities",
        desc: "Clarify what matters most for launch, what can follow later, and how success will be reviewed.",
      },
      {
        name: "Build transparently",
        desc: "Work in reviewable increments so layout, copy, and interactions evolve with direct feedback.",
      },
      {
        name: "Ship cleanly",
        desc: "Verify routes, responsiveness, performance, and handover notes before going live.",
      },
    ],
    work: [WORK.deployforge, WORK.cloudfile],
    ctaHeading: "Ready to build something end to end?",
    ctaCopy: "Tell me what you are shipping and where you need the most help.",
  },
];

function headCommon(title, description) {
  return `<!DOCTYPE html>
<html lang="en-IN" class="__variable_d8ebd1 __variable_ae301a __variable_8c25df">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>${title} — Anjan Prajapati</title>
  <meta name="description" content="${description}"/>
  <meta name="theme-color" content="#ffffff"/>
  <meta name="color-scheme" content="light"/>
  <link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="48x48"/>
  <link rel="stylesheet" href="/_next/static/css/69bec84043e722a7.css"/>
  <link rel="stylesheet" href="/_next/static/css/21f01898705a7723.css"/>
  <link rel="stylesheet" href="/components/services-pages.css"/>
</head>`;
}

function headerNav(isOverview) {
  return `<header class="svc-head">
    <div class="svc-wrap svc-head-inner">
      <a class="svc-brand" href="/">Anjan</a>
      <nav class="svc-nav" aria-label="Services navigation">
        <a href="/">Home</a>
        <a href="/services"${isOverview ? ' aria-current="page"' : ""}>Services</a>
        <a href="/work">Work</a>
        <a href="/contact">Contact</a>
        <a class="svc-close-btn" href="/#services-arc" data-svc-close aria-label="Close and return to Services">
          <span>Close</span>
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8"/>
          </svg>
        </a>
      </nav>
    </div>
  </header>`;
}

function footerNav() {
  return `<footer class="svc-foot">
    <div class="svc-wrap svc-foot-inner">
      <span>Anjan Prajapati</span>
      <span><a href="/#services-arc" data-svc-close>Back to homepage Services</a> · <a href="/work">Work</a> · <a href="/contact">Contact</a></span>
    </div>
  </footer>`;
}

function scriptsCommon() {
  return `<script src="/components/vendor/gsap.min.js" defer></script>
  <script src="/components/vendor/ScrollTrigger.min.js" defer></script>
  <script src="/components/vendor/lenis.min.js" defer></script>
  <script src="/components/services-pages.js" defer></script>`;
}

function renderOverviewPage() {
  const cards = SERVICES.map((s, idx) => `
    <li data-svc-scroll-reveal>
      <a class="svc-overview-card" href="/services/${s.slug}" data-svc-open data-slug="${s.slug}" data-index="${idx}">
        <div class="svc-overview-media">
          <img src="${s.image}" alt="${s.title}" loading="${idx < 2 ? "eager" : "lazy"}" decoding="async"/>
        </div>
        <div class="svc-overview-body">
          <div>
            <h2>${s.title}</h2>
            <p>${s.subtitle}</p>
          </div>
          <span class="svc-work-arrow" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4.5 11.5L11.5 4.5M5.5 4.5h6v6"/>
            </svg>
          </span>
        </div>
      </a>
    </li>`).join("\n");

  return `${headCommon("Services", "Digital experiences, engineered with intent. Explore services across 3D web development, creative frontend engineering, AI agent systems, and automation.")}
<body class="svc-page" data-service-page="overview">
  ${headerNav(true)}
  <div class="svc-shell">
    <main class="svc-wrap">
      <section class="svc-overview-hero">
        <div class="svc-overview-header">
          <div>
            <p class="svc-discipline" data-svc-reveal>Overview</p>
            <h1 class="svc-title" data-svc-reveal>Services.</h1>
          </div>
          <p class="svc-lede" style="margin:0;max-width:34ch" data-svc-reveal>Digital experiences, engineered with intent. Select any discipline for scope, capabilities, and implementation details.</p>
        </div>
      </section>

      <ul class="svc-overview-grid" aria-label="All services">
        ${cards}
      </ul>
    </main>

    <section class="svc-cta">
      <div class="svc-wrap svc-cta-inner">
        <div>
          <h2>Have a project in mind?</h2>
          <p>Share what you are building, what matters most, and a rough timeline.</p>
        </div>
        <div class="svc-cta-actions">
          <a class="svc-btn-primary" href="/contact">Get in touch</a>
          <a class="svc-btn-secondary" href="/work">View Work</a>
        </div>
      </div>
    </section>

    ${footerNav()}
  </div>
  ${scriptsCommon()}
</body>
</html>
`;
}

function renderInquiryForm(s) {
  const reqChips = (s.requirements || [])
    .map(
      (r) => `<label class="svc-chip"><input type="checkbox" name="requirements" value="${r}"/><span>${r}</span></label>`
    )
    .join("\n              ");

  return `
    <section id="project-inquiry" class="svc-inquiry" aria-labelledby="inquiry-heading">
      <div class="svc-wrap svc-inquiry-grid">
        <div class="svc-inquiry-meta">
          <h2 id="inquiry-heading">Start a project inquiry</h2>
          <p>Share the essentials below. Every detail is structured cleanly with a unique reference ID for fast follow-up.</p>
          <p class="svc-inquiry-badge">Service: <strong>${s.title}</strong></p>
        </div>

        <form id="svc-inquiry-form" class="svc-form" data-service-title="${s.title}" data-service-slug="${s.slug}" novalidate>
          <input type="hidden" name="serviceName" value="${s.title}"/>
          <input type="hidden" name="serviceSlug" value="${s.slug}"/>

          <div class="svc-form-row svc-form-row--2">
            <div class="svc-field">
              <label class="svc-label" for="svc-fullName">Full Name *</label>
              <input class="svc-input" id="svc-fullName" name="fullName" type="text" required autocomplete="name" placeholder="Your name"/>
              <p class="svc-error" data-error-for="fullName" role="alert"></p>
            </div>
            <div class="svc-field">
              <label class="svc-label" for="svc-email">Email Address *</label>
              <input class="svc-input" id="svc-email" name="email" type="email" required autocomplete="email" placeholder="you@company.com"/>
              <p class="svc-error" data-error-for="email" role="alert"></p>
            </div>
          </div>

          <div class="svc-field">
            <label class="svc-label" for="svc-company">Company / Brand <span class="svc-label-opt">(optional)</span></label>
            <input class="svc-input" id="svc-company" name="company" type="text" autocomplete="organization" placeholder="Company or project name"/>
          </div>

          <div class="svc-field">
            <label class="svc-label" for="svc-description">What would you like to build? *</label>
            <textarea class="svc-textarea" id="svc-description" name="description" required placeholder="Briefly describe the goal, key features, or problem you want to solve."></textarea>
            <p class="svc-error" data-error-for="description" role="alert"></p>
          </div>

          <div class="svc-field">
            <span class="svc-label">Project Requirements <span class="svc-label-opt">(select any that apply)</span></span>
            <div class="svc-chips">
              ${reqChips}
            </div>
          </div>

          <div class="svc-form-row svc-form-row--2">
            <div class="svc-field">
              <label class="svc-label" for="svc-budget">Estimated Budget <span class="svc-label-opt">(optional)</span></label>
              <select class="svc-select" id="svc-budget" name="budget">
                <option value="Not decided yet">Not decided yet</option>
                <option value="Under ₹25,000">Under ₹25,000</option>
                <option value="₹25,000–₹50,000">₹25,000–₹50,000</option>
                <option value="₹50,000–₹1,00,000">₹50,000–₹1,00,000</option>
                <option value="₹1,00,000+">₹1,00,000+</option>
              </select>
            </div>
            <div class="svc-field">
              <label class="svc-label" for="svc-timeline">Expected Timeline <span class="svc-label-opt">(optional)</span></label>
              <select class="svc-select" id="svc-timeline" name="timeline">
                <option value="Flexible">Flexible</option>
                <option value="As soon as possible">As soon as possible</option>
                <option value="Within 2–4 weeks">Within 2–4 weeks</option>
                <option value="Within 1–2 months">Within 1–2 months</option>
              </select>
            </div>
          </div>

          <div class="svc-form-actions">
            <button type="submit" class="svc-btn-primary">Send Message</button>
            <p class="svc-form-note">Service is pre-selected automatically for this inquiry.</p>
          </div>

          <div id="svc-inquiry-status" class="svc-status" role="status" aria-live="polite" hidden></div>
        </form>
      </div>
    </section>`;
}

function renderServicePage(s, idx) {
  const prev = SERVICES[(idx - 1 + SERVICES.length) % SERVICES.length];
  const next = SERVICES[(idx + 1) % SERVICES.length];

  const involvesHtml = s.involves.map((p) => `<p>${p}</p>`).join("\n            ");
  const capabilitiesHtml = s.capabilities
    .map((c) => `<li><strong>${c.name}</strong><span>${c.desc}</span></li>`)
    .join("\n            ");
  const approachHtml = s.approach
    .map((a) => `<li><strong>${a.name}</strong><span>${a.desc}</span></li>`)
    .join("\n            ");

  const workSection = s.work.length
    ? `
        <div class="svc-row" data-svc-scroll-reveal>
          <div class="svc-row-label-wrap">
            <h2 class="svc-row-label">Relevant work</h2>
          </div>
          <div class="svc-work-grid">
            ${s.work
              .map(
                (w) => `<a class="svc-work-item" href="${w.href}">
              <div>
                <span class="svc-work-item-title">${w.title}</span>
                <span class="svc-work-item-meta">${w.meta}</span>
              </div>
              <span class="svc-work-arrow" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4.5 11.5L11.5 4.5M5.5 4.5h6v6"/>
                </svg>
              </span>
            </a>`
              )
              .join("\n            ")}
          </div>
        </div>`
    : "";

  // NO navbar on individual service detail pages — matches /work/mediscan clean top layout
  return `${headCommon(s.title, s.subtitle)}
<body class="svc-page" data-service-slug="${s.slug}" data-service-index="${idx}">
  <div class="svc-shell">
    <main class="svc-wrap">
      <div class="svc-detail-top" data-svc-reveal>
        <a class="svc-back-pill" href="/#services-arc" data-svc-close>
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M13 8H3M7 4L3 8l4 4"/>
          </svg>
          <span>Back to Services</span>
        </a>
        <a class="svc-top-text-link" href="/services">All Services</a>
      </div>

      <section class="svc-hero">
        <p class="svc-discipline" data-svc-reveal>${s.discipline}</p>
        <h1 class="svc-title" data-svc-reveal>${s.title}</h1>
        <p class="svc-lede" data-svc-reveal>${s.subtitle}</p>

        <figure class="svc-hero-media">
          <img src="${s.image}" alt="${s.title}" decoding="async"/>
        </figure>
      </section>

      <section class="svc-editorial">
        <div class="svc-row" data-svc-scroll-reveal>
          <div class="svc-row-label-wrap">
            <h2 class="svc-row-label">What it involves</h2>
          </div>
          <div class="svc-prose">
            ${involvesHtml}
          </div>
        </div>

        <div class="svc-row" data-svc-scroll-reveal>
          <div class="svc-row-label-wrap">
            <h2 class="svc-row-label">Core capabilities</h2>
          </div>
          <ul class="svc-list">
            ${capabilitiesHtml}
          </ul>
        </div>

        <div class="svc-row" data-svc-scroll-reveal>
          <div class="svc-row-label-wrap">
            <h2 class="svc-row-label">Approach &amp; implementation</h2>
          </div>
          <ul class="svc-list">
            ${approachHtml}
          </ul>
        </div>
${workSection}
      </section>
    </main>

    <section class="svc-cta">
      <div class="svc-wrap svc-cta-inner">
        <div>
          <h2>${s.ctaHeading}</h2>
          <p>${s.ctaCopy}</p>
        </div>
        <div class="svc-cta-actions">
          <a class="svc-btn-primary" href="#project-inquiry">Start a conversation</a>
          <a class="svc-btn-secondary" href="/#services-arc" data-svc-close>Back to Services</a>
        </div>
      </div>
    </section>

    ${renderInquiryForm(s)}

    <nav class="svc-sibling-nav" aria-label="Adjacent services">
      <div class="svc-wrap svc-sibling-grid">
        <a class="svc-sibling-link" href="/services/${prev.slug}">
          <span class="svc-sibling-label">Previous service</span>
          <span class="svc-sibling-title">${prev.title}</span>
        </a>
        <a class="svc-sibling-link svc-sibling-link--next" href="/services/${next.slug}">
          <span class="svc-sibling-label">Next service</span>
          <span class="svc-sibling-title">${next.title}</span>
        </a>
      </div>
    </nav>

    ${footerNav()}
  </div>
  ${scriptsCommon()}
</body>
</html>
`;
}

// Write overview page
fs.writeFileSync(path.join(SERVICES_DIR, "index.html"), renderOverviewPage(), "utf8");
console.log("Wrote services/index.html");

// Write all 8 service detail pages
SERVICES.forEach((s, idx) => {
  const outPath = path.join(SERVICES_DIR, `${s.slug}.html`);
  fs.writeFileSync(outPath, renderServicePage(s, idx), "utf8");
  console.log(`Wrote services/${s.slug}.html`);
});
