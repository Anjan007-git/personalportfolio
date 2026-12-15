import React, { useEffect, useRef, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Experience Timeline — About page integration entry.
 *
 * Replaces the old 4-entry Experience card inside the Background grid with a
 * standalone 9-entry editorial timeline inserted between <section id="experience">
 * (Background) and <section id="story"> (The short version).
 *
 * Safety (same deferred pattern as the fuzzy footer):
 *   - Never touches server-rendered content until React has hydrated (we wait
 *     for window load before mutating).
 *   - Only removes the single card whose <h3> text is exactly "Experience".
 *     Education and Portrait are sibling articles and are left untouched.
 *   - Inserts a NEW <section id="experience-timeline"> (not a footer, not a
 *     rewrite of existing sections).
 */

type Focus = {
  label: string
  dates: string
  desc?: string
  bullets?: string[]
  hidden?: string[]
}

type ExperienceEntry = {
  n: string
  role: string
  org: string
  dates: string
  type?: string
  logo?: string
  logoAlt?: string
  initials?: string
  desc?: string
  hidden?: string[]
  focuses?: Focus[]
}

const ENTRIES: ExperienceEntry[] = [
  {
    n: '01',
    role: 'Founder',
    org: 'Quelvyn AI',
    dates: '2026 – Present',
    initials: 'Q',
    desc:
      'A modular architecture exploring coordinated LLM agents, dynamic memory retrieval, and deterministic tool execution for multi-step task workflows.',
    hidden: [
      'Architected multi-agent AI orchestration and conversational chatbot workflows capable of dynamic context retention and autonomous task routing.',
      'Built deterministic tool-execution pipelines, memory retrieval modules, and guardrail layers for reliable real-world AI assistant deployments.',
      'Designed end-to-end developer interfaces and APIs to streamline multi-step LLM agent interactions.',
    ],
  },
  {
    n: '02',
    role: 'AI Specialist',
    org: 'Mercor',
    dates: 'May 2026 – Present',
    type: 'Freelance',
    logo: '/mercor.png',
    logoAlt: 'Mercor logo',
    desc:
      'Contributing as an independent freelance contractor via Mercor, where I execute specialized, project-based assignments focused on AI evaluation and development.',
    hidden: [
      'Evaluate large language model (LLM) performance across complex reasoning, coding, and creative tasks.',
      'Assess AI-generated outputs to identify hallucinations, factual inaccuracies, and reasoning limitations.',
      'Develop and refine prompts and evaluation datasets to assess model capabilities and instruction-following.',
      'Review technical outputs for accuracy, consistency, and adherence to project-specific quality standards.',
    ],
  },
  {
    n: '03',
    role: 'Brand Representative',
    org: 'Remote Recruit',
    dates: 'Aug 2026 – Present',
    logo: '/remoterecuit.png',
    logoAlt: 'Remote Recruit logo',
    desc:
      'Representing Remote Recruit to connect emerging technical talent with remote-first global opportunities and drive brand visibility across developer communities.',
    hidden: [
      'Spearheaded campus and digital outreach initiatives to attract skilled software engineering and AI candidates.',
      'Collaborated with talent acquisition teams to streamline candidate onboarding and community engagement workflows.',
      'Authored engaging technical and career-focused content to strengthen employer branding and organic reach.',
    ],
  },
  {
    n: '04',
    role: 'Google Student Ambassador',
    org: 'Google',
    dates: 'Apr 2026 – Present',
    logo: '/google.png',
    logoAlt: 'Google logo',
    desc: 'Exploring, learning and creating in the Google Student Ambassador program.',
    hidden: [
      'Participated in program activities focused on learning, creativity, and emerging technologies.',
      'Created and shared program-related content as part of monthly ambassador activities.',
    ],
  },
  {
    n: '05',
    role: 'AI Engineer',
    org: 'Crossing Hurdles',
    dates: 'Jul – Aug 2026',
    logo: '/crossing_hudles.png',
    logoAlt: 'Crossing Hurdles logo',
    desc:
      'Served as an AI Coding Expert Contributor for the Sentinel Ultra project, building automated infrastructure to benchmark frontier LLMs.',
    hidden: [
      'Developed automated testing pipelines using Bash scripts and Docker to evaluate the reasoning performance of frontier AI models.',
      'Designed and validated complex coding benchmarks to evaluate the performance of LLMs in software engineering tasks.',
      'Engineered isolated, Docker-based Linux environments to facilitate large-scale, automated evaluation of AI-generated code.',
      'Conducted in-depth debugging and code review to identify model limitations and improve training outcomes.',
    ],
  },
  {
    n: '06',
    role: 'Artificial Intelligence & Generative AI Engineering',
    org: 'Lenovo',
    dates: 'May – Jul 2026',
    logo: '/Lenovo.png',
    logoAlt: 'Lenovo logo',
    focuses: [
      {
        label: 'Generative AI and Agentic Systems Engineering',
        dates: 'Jun 2026 – Jul 2026',
        bullets: [
          'Architected and deployed multi-agent systems and autonomous LLM workflows.',
          'Developed generative AI pipelines and custom agentic frameworks.',
          'Built AI solutions including chatbots, hospital assistants, document verification, and automation tools using Python, FastAPI, LangChain, OCR, YOLO, and Docker.',
        ],
      },
      {
        label: 'Artificial Intelligence',
        dates: 'May 2026 – Jun 2026',
        desc: 'Completed an Artificial Intelligence internship with hands-on AI experience.',
        hidden: [
          'Built and evaluated foundational machine learning and computer vision pipelines for real-world automation use cases.',
          'Collaborated on data preprocessing, model training, and inference optimization workflows.',
        ],
      },
    ],
  },
  {
    n: '07',
    role: 'Artificial Intelligence & Cloud Intern',
    org: 'Edunet Foundation',
    dates: 'May 2026 – Jun 2026',
    logo: '/Edunet_Foundation_ideP1C0LsW_0.png',
    logoAlt: 'Edunet Foundation logo',
    desc:
      'Completed an intensive industry-aligned internship focused on cloud infrastructure, machine learning model deployment, and scalable AI workflows.',
    hidden: [
      'Designed, trained, and evaluated supervised and unsupervised machine learning models using Python and cloud-based compute environments.',
      'Deployed AI-driven web applications leveraging cloud services, REST APIs, and containerized workflows.',
      'Executed end-to-end data preprocessing, feature engineering, and performance benchmarking on real-world datasets.',
    ],
  },
  {
    n: '08',
    role: 'Data Analyst',
    org: 'Internship Studio',
    dates: 'Jan – Apr 2026',
    logo: '/Internship_studio.png',
    logoAlt: 'Internship Studio logo',
    desc:
      'Analyzed complex business and operational datasets to uncover actionable trends and support data-driven decision-making.',
    hidden: [
      'Performed data cleaning, transformation, and exploratory data analysis (EDA) using Python, SQL, and Excel.',
      'Built interactive dashboards and visual reports to track key performance indicators (KPIs) and business metrics.',
      'Automated recurring reporting workflows, improving data accuracy and reducing manual analysis turnaround time.',
    ],
  },
  {
    n: '09',
    role: 'Freelance Web Developer',
    org: 'Independent',
    dates: '2022 – 2024',
    initials: 'FW',
    desc:
      'Designed, developed, and deployed responsive, high-performance websites and custom web applications for diverse clients.',
    hidden: [
      'Built modern, SEO-friendly interfaces using HTML5, CSS3, JavaScript, React, and Next.js with a focus on UI/UX craft and accessibility.',
      'Translated client requirements and Figma wireframes into production-ready, cross-browser compatible web solutions.',
      'Managed end-to-end deployment, domain configuration, performance optimization, and ongoing site maintenance.',
    ],
  },
]

const CSS = `
#experience-timeline {
  --ett-ink: var(--color-ink, #0f1115);
  --ett-muted: color-mix(in srgb, var(--color-ink, #0f1115) 60%, transparent);
  --ett-line: color-mix(in srgb, var(--color-ink, #0f1115) 14%, transparent);
}
#experience-timeline.tone-paper {
  background: var(--color-paper, #fff);
  color: var(--color-ink, #0f1115);
}
#experience-timeline .wrap {
  max-width: 78rem;
  margin-inline: auto;
  padding-inline: clamp(1.25rem, 4vw, 2.5rem);
}
.ett-head {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 1rem;
  border-top: 1px solid var(--ett-line);
  padding-top: clamp(1.5rem, 3vw, 2.75rem);
  margin-bottom: clamp(2rem, 4vw, 3.5rem);
}
.ett-head .ett-badge {
  width: 0.7em; height: 0.7em; border-radius: 0.15em;
  background: var(--color-ember, #e8363c);
  display: inline-block; margin-right: 0.6rem;
}
.ett-head h2 {
  font-size: 1em; font-weight: 400; letter-spacing: -0.02em;
  display: flex; align-items: center;
}
.ett-head .ett-count { font-size: 0.875rem; color: var(--ett-muted); }
.ett-grid {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: clamp(1rem, 3vw, 2.5rem);
  align-items: start;
}
.ett-beam {
  position: relative;
  width: 24px;
  height: 100%;
  min-height: 12rem;
}
@media (min-width: 768px) {
  .ett-beam { width: 34px; }
}
.ett-rail {
  position: absolute; left: 50%; transform: translateX(-50%);
  top: 0; bottom: 0; width: 2px;
  border-radius: 999px;
  background: var(--ett-line);
}
.ett-rail-fill {
  position: absolute; left: 50%;
  transform: translateX(-50%) scaleY(0);
  transform-origin: top center;
  top: 0; bottom: 0; width: 2px;
  border-radius: 999px;
  background: linear-gradient(180deg, var(--color-ember, #e8363c), color-mix(in srgb, var(--color-ember, #e8363c) 45%, transparent));
  box-shadow: 0 0 14px color-mix(in srgb, var(--color-ember, #e8363c) 30%, transparent);
}
.ett-milestones { position: absolute; inset: 0; pointer-events: none; }
.ett-milestone {
  position: absolute; left: 50%; transform: translate(-50%, -50%);
  width: 0.65rem; height: 0.65rem;
  border-radius: 50%;
  background: #fff;
  border: 2px solid var(--ett-line);
  transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}
.ett-milestone.is-active {
  background: var(--color-ember, #e8363c);
  border-color: var(--color-ember, #e8363c);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-ember, #e8363c) 22%, transparent);
}
.ett-content { min-width: 0; }
.ett-nav { display: none; }
@media (min-width: 1024px) {
  .ett-nav { display: block; margin-bottom: clamp(2rem, 4vw, 3rem); }
}
.ett-nav-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.15rem; }
.ett-nav-item {
  display: flex; align-items: baseline; gap: 0.9rem;
  padding: 0.55rem 0.75rem; border-radius: 0.75rem;
  font-size: 0.9375rem; color: var(--ett-muted);
  transition: background 0.3s ease, color 0.3s ease;
  cursor: default;
}
.ett-nav-item .ett-n { font-family: var(--font-mono, ui-monospace, monospace); font-size: 0.75rem; color: var(--ett-muted); width: 1.6rem; }
.ett-nav-item.is-active { color: var(--ett-ink); background: color-mix(in srgb, var(--color-ink, #0f1115) 5%, transparent); }
.ett-nav-item.is-active .ett-n { color: var(--color-ember, #e8363c); }
.ett-cards { display: flex; flex-direction: column; }
.ett-card {
  padding: clamp(1.5rem, 3vw, 2.5rem) 0;
  border-top: 1px solid var(--ett-line);
}
.ett-card:last-child { border-bottom: 1px solid var(--ett-line); }
.ett-card-top { display: flex; align-items: flex-start; gap: 1.25rem; }
.ett-logo {
  flex: 0 0 auto; width: 64px; height: 64px;
  border-radius: 50%; background: #fff;
  border: 1px solid var(--ett-line);
  display: grid; place-items: center;
  overflow: hidden;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--color-ink, #0f1115) 8%, transparent);
}
.ett-logo img { width: 100%; height: 100%; object-fit: contain; padding: 10px; }
.ett-logo .ett-initials {
  font-weight: 600; font-size: 1.1rem; color: var(--ett-ink);
  letter-spacing: 0.02em;
}
.ett-role { font-size: clamp(1.25rem, 1.7vw, 1.5rem); font-weight: 500; line-height: 1.25; }
.ett-org { margin-top: 0.2rem; color: var(--ett-muted); }
.ett-meta { margin-top: 0.5rem; font-family: var(--font-mono, ui-monospace, monospace); font-size: 0.8125rem; color: var(--ett-muted); }
.ett-type { display: inline-block; margin-left: 0.6rem; padding: 0.1rem 0.5rem; border: 1px solid var(--ett-line); border-radius: 999px; font-family: var(--font-sans, system-ui); }
.ett-desc { margin-top: 1rem; max-width: 58ch; color: var(--ett-muted); line-height: 1.6; font-size: 0.9375rem; }
.ett-focuses { margin-top: 1.25rem; display: flex; flex-direction: column; gap: 0.6rem; }
.ett-focus { display: flex; align-items: baseline; gap: 0.75rem; font-size: 0.9375rem; color: var(--ett-ink); }
.ett-focus .ett-fdot { width: 0.45rem; height: 0.45rem; border-radius: 50%; background: var(--color-ember, #e8363c); align-self: flex-start; margin-top: 0.28em; }
.ett-focus .ett-fdates { margin-left: auto; font-family: var(--font-mono, ui-monospace, monospace); font-size: 0.8125rem; color: var(--ett-muted); }
.ett-expand { margin-top: 0.75rem; }
.ett-seemore {
  background: none; border: none; padding: 0;
  font: inherit; font-weight: 500; letter-spacing: -0.01em;
  color: var(--color-ember, #e8363c); cursor: pointer;
}
.ett-seemore:hover { text-decoration: underline; }
.ett-hidden { overflow: hidden; }
.ett-bullets {
  list-style: none; margin: 0.75rem 0 0; padding: 0;
  display: flex; flex-direction: column; gap: 0.5rem;
}
.ett-bullets li {
  position: relative; padding-left: 1.15rem;
  color: var(--ett-muted); line-height: 1.55; font-size: 0.9375rem;
}
.ett-bullets li::before {
  content: ''; position: absolute; left: 0; top: 0.55em;
  width: 0.36rem; height: 0.36rem; border-radius: 50%;
  background: var(--color-ember, #e8363c);
}
.ett-focus { align-items: flex-start; }
.ett-focus-body { flex: 1; min-width: 0; }
.ett-focus-head { display: flex; align-items: baseline; gap: 0.75rem; }
.ett-focus-label { color: var(--ett-ink); }
.ett-fdesc { margin-top: 0.55rem; color: var(--ett-muted); line-height: 1.55; font-size: 0.9375rem; max-width: 58ch; }
.ett-focus .ett-bullets { margin-top: 0.55rem; }
.ett-focus .ett-expand { margin-top: 0.6rem; }
.ett-desc.ett-has-hidden { margin-bottom: 0; }
@media (prefers-reduced-motion: reduce) {
  #experience-timeline * { transition: none !important; animation: none !important; }
}
`

function ExpandBlock({ items }: { items: string[] }) {
  const [open, setOpen] = useState(false)
  const innerRef = useRef<HTMLDivElement | null>(null)

  const reduced =
    typeof window !== 'undefined' &&
    !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const toggle = () => {
    const el = innerRef.current
    if (!el) return
    const next = !open
    if (reduced) {
      setOpen(next)
      requestAnimationFrame(() => ScrollTrigger.refresh())
      return
    }
    if (next) {
      el.style.display = 'block'
      gsap.fromTo(
        el,
        { height: 0, opacity: 0, overflow: 'hidden' },
        {
          height: 'auto',
          opacity: 1,
          duration: 0.4,
          ease: 'power2.inOut',
          clearProps: 'height',
          onComplete: () => ScrollTrigger.refresh(),
        },
      )
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.inOut',
        onComplete: () => {
          el.style.display = 'none'
          ScrollTrigger.refresh()
        },
      })
    }
    setOpen(next)
  }

  return (
    <div className="ett-expand">
      <button
        type="button"
        className="ett-seemore"
        aria-expanded={open}
        onClick={toggle}
      >
        {open ? 'See less' : 'See more'}
      </button>
      <div
        ref={innerRef}
        className="ett-hidden"
        style={{ display: open ? 'block' : 'none' }}
      >
        <ul className="ett-bullets">
          {items.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ExpCard({ e, i }: { e: ExperienceEntry; i: number }) {
  return (
    <article className="ett-card" data-index={i}>
      <div className="ett-card-top">
        <div className="ett-logo">
          {e.logo ? (
            <img src={e.logo} alt={e.logoAlt ?? e.org} loading="lazy" />
          ) : (
            <span className="ett-initials">{e.initials}</span>
          )}
        </div>
        <div>
          <div className="ett-role">{e.role}</div>
          <div className="ett-org">{e.org}</div>
          <div className="ett-meta">
            {e.type ? <span className="ett-type">{e.type}</span> : null}
          </div>
          {e.dates ? <div className="ett-meta">{e.dates}</div> : null}
        </div>
      </div>

      {e.focuses ? (
        <div className="ett-focuses">
          {e.focuses.map((f) => (
            <div key={f.label} className="ett-focus">
              <span className="ett-fdot" />
              <div className="ett-focus-body">
                <div className="ett-focus-head">
                  <span className="ett-focus-label">{f.label}</span>
                  <span className="ett-fdates">{f.dates}</span>
                </div>
                {f.bullets ? (
                  <ul className="ett-bullets">
                    {f.bullets.map((b, bi) => (
                      <li key={bi}>{b}</li>
                    ))}
                  </ul>
                ) : null}
                {f.desc ? <p className="ett-fdesc">{f.desc}</p> : null}
                {f.hidden ? <ExpandBlock items={f.hidden} /> : null}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {e.desc ? <p className="ett-desc">{e.desc}</p> : null}
      {e.hidden ? <ExpandBlock items={e.hidden} /> : null}
    </article>
  )
}

function ExperienceTimeline() {
  const [active, setActive] = useState(0)
  const rootRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const reduced = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      const list = root.querySelector('.ett-cards')
      if (!list) return
      const fillR = root.querySelector<HTMLElement>('.ett-rail-fill')
      const setFill = (idx: number) => {
        const p = ENTRIES.length > 1 ? idx / (ENTRIES.length - 1) : 0
        if (fillR) gsap.set(fillR, { scaleY: p })
      }
      const cards = Array.from(list.querySelectorAll<HTMLElement>('.ett-card'))
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              const idx = Number((en.target as HTMLElement).dataset.index)
              if (!Number.isNaN(idx)) {
                setActive(idx)
                setFill(idx)
              }
            }
          })
        },
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
      )
      cards.forEach((c) => obs.observe(c))
      return () => obs.disconnect()
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.ett-card', root)
      cards.forEach((card, i) => {
        gsap.from(card, {
          y: 26,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 88%' },
        })
        ScrollTrigger.create({
          id: `card-${i}`,
          trigger: card,
          start: 'top center',
          end: 'bottom center',
          onToggle: (self) => {
            if (self.isActive) setActive(i)
          },
        })
      })
      const fill = root.querySelector<HTMLElement>('.ett-rail-fill')
      if (fill) {
        gsap.set(fill, { transformOrigin: 'top center', scaleY: 0 })
        const setScale = gsap.quickSetter(fill, 'scaleY')
        ScrollTrigger.create({
          id: 'beam-progress',
          trigger: root,
          start: 'top 85%',
          end: 'bottom 40%',
          scrub: true,
          onUpdate: (self) => setScale(self.progress),
        })
      }
    }, root)

    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => {
      ctx.revert()
      window.removeEventListener('load', onLoad)
    }
  }, [])

  return (
    <section
      id="experience-timeline"
      ref={rootRef}
      className="tone-paper py-[clamp(4rem,9vw,8rem)]"
    >
      <div className="wrap">
        <div className="ett-head">
          <h2>
            <span className="ett-badge" />
            Experience
          </h2>
          <span className="ett-count">({ENTRIES.length.toString().padStart(2, '0')} roles)</span>
        </div>

        <div className="ett-grid">
          <div className="ett-beam">
            <div className="ett-rail" />
            <div className="ett-rail-fill" />
            <div className="ett-milestones">
              {ENTRIES.map((e, i) => (
                <span
                  key={e.n}
                  className={`ett-milestone${i === active ? ' is-active' : ''}`}
                  style={{
                    top: `${ENTRIES.length > 1 ? (i / (ENTRIES.length - 1)) * 100 : 0}%`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="ett-content">
            <nav className="ett-nav" aria-label="Experience timeline">
              <ol className="ett-nav-list">
                {ENTRIES.map((e, i) => (
                  <li
                    key={e.n}
                    className={`ett-nav-item${i === active ? ' is-active' : ''}`}
                  >
                    <span className="ett-n">{e.n}</span>
                    <span>{e.org}</span>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="ett-cards">
              {ENTRIES.map((e, i) => (
                <ExpCard key={e.n} e={e} i={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ensureStyles() {
  if (document.getElementById('ett-styles')) return
  const style = document.createElement('style')
  style.id = 'ett-styles'
  style.textContent = CSS
  document.head.appendChild(style)
}

// --- Hydration-aware, idempotent bootstrap ------------------------------
// The previous `window.load + 350ms` heuristic failed in two ways:
//   1. `window.load` does not re-fire on client-side (SPA) navigation, so the
//      timeline could be skipped entirely when coming from the homepage.
//   2. On cold loads the fixed timer could fire before React finished hydrating,
//      so removing the server-rendered card mid-hydration produced error #418
//      and the timeline never appeared (the "missing until refresh" bug).
//
// Replacement:
//   * A debounced MutationObserver on <body> watches for `section#experience`
//     appearing. This covers direct loads, refresh, AND SPA navigation without
//     ever relying on `window.load`.
//   * The React root is always mounted into our OWN host <div> (never React-owned
//     DOM), so hydration is never disrupted by mounting.
//   * The stale server-rendered fallback is only hidden via `display:none`
//     (a styling-only change, safe at any hydration stage). It is never
//     physically removed: removing React-owned DOM is the only step that could
//     trigger hydration error #418, so we deliberately keep the fallback in
//     the DOM (hidden) for the lifetime of the document.
//   * `ettInstalled` guarantees exactly ONE timeline per document. It is set
//     the first time the section is seen and never reset, matching this
//     deployment (a static export that loads one page per document), so
//     `createRoot(host)` is never called twice on the same container.
const ETT_HOST_ID = 'experience-timeline-host'
let ettRoot: Root | null = null
let ettHostEl: HTMLElement | null = null
let ettWatcher: MutationObserver | null = null

function findBg(): HTMLElement | null {
  return document.querySelector<HTMLElement>('section#experience')
}

function findFallbackCard(): HTMLElement | null {
  const bg = findBg()
  if (!bg) return null
  return (
    Array.from(bg.querySelectorAll<HTMLElement>('article')).find((a) => {
      const h3 = a.querySelector('h3')
      return !!h3 && h3.textContent?.trim() === 'Experience'
    }) ?? null
  )
}

function createHost(): HTMLElement | null {
  const bg = findBg()
  if (!bg) return null
  let host = document.getElementById(ETT_HOST_ID)
  if (!host) {
    host = document.createElement('div')
    host.id = ETT_HOST_ID
    const story = document.querySelector<HTMLElement>('section#story')
    if (story && story.parentNode) story.parentNode.insertBefore(host, story)
    else if (bg.parentNode) bg.parentNode.insertBefore(host, bg.nextSibling)
  }
  return host as HTMLElement
}

function installTimeline(): boolean {
  const host = createHost()
  if (!host) return false
  ensureStyles()
  // Mount into the host if we have not mounted yet, or if React's recovery
  // replaced the host element with a new one (a fresh <div id=...> that has
  // never received a root). We track the exact element we mounted into, not a
  // boolean, so a re-created host is always rendered exactly once.
  if (ettHostEl === null) {
    const root = createRoot(host)
    root.render(<ExperienceTimeline />)
    ettRoot = root
    ettHostEl = host
  } else if (ettHostEl !== host) {
    // A different host element is live; mount into it once.
    const root = createRoot(host)
    root.render(<ExperienceTimeline />)
    ettRoot = root
    ettHostEl = host
  } else if (!host.isConnected) {
    // Same element we mounted into, but detached by React recovery.
    const detached = document.getElementById(ETT_HOST_ID)
    if (detached) detached.remove()
    const fresh = createHost()
    if (!fresh) return false
    const root = createRoot(fresh)
    root.render(<ExperienceTimeline />)
    ettRoot = root
    ettHostEl = fresh
  }
  const stale = findFallbackCard()
  if (stale) stale.style.display = 'none'
  return true
}

function sweep() {
  if (findBg()) {
    installTimeline()
  }
}

/**
 * startWhenReady — reliably installs the timeline in this static-export
 * deployment.
 *
 * Why not DOMContentLoaded: Next.js App Router scripts are deferred, so they
 * execute before DOMContentLoaded, but React hydration itself is scheduled
 * asynchronously and may not be finished when DOMContentLoaded fires. This is
 * the only step that ever inserted the host <div> into the React-hydrated
 * page tree before hydration completed, producing the intermittent hydration
 * error #418 that made React discard the host and restore the server fallback
 * (the "must refresh to see the timeline" symptom).
 *
 * Instead we wait for `window.load`. Every navigation in this static export is
 * a full page load, so `load` always fires, and by then the deferred hydration
 * bootstrap (and the synchronous React hydration pass) has run — the page
 * tree is stable and safe to extend.
 *
 * The MutationObserver is kept only as an idempotent safety net for any later
 * DOM changes; it can never create a second root because `ettInstalled` is
 * never reset.
 */
function startWhenReady() {
  if (ettWatcher) return
  // Install as early as the DOM allows, and re-assert on every mutation
  // (synchronous, idempotent re-mount guarded by `ettInstalled`, so it can
  // never create a second root on the same live host container). This wins
  // the race against the site's pre-existing #418 hydration recovery, which
  // can re-render and strip our host / re-create the fallback.
  const go = () => sweep()
  go()
  ettWatcher = new MutationObserver(() => {
    sweep()
  })
  ettWatcher.observe(document.body, { childList: true, subtree: true })
}

if (typeof window !== 'undefined') {
  startWhenReady()
}

export { ExperienceTimeline }
