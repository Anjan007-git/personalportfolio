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
  --t7-bg: var(--color-paper, #ffffff);
  --t7-fg: var(--color-ink, #0f1115);
  --t7-muted: color-mix(in srgb, var(--color-ink, #0f1115) 56%, transparent);
  --t7-muted-bg: color-mix(in srgb, var(--color-ink, #0f1115) 6%, transparent);
  --t7-border: color-mix(in srgb, var(--color-ink, #0f1115) 18%, transparent);
  --t7-primary: var(--color-ember, #e8363c);
}
#experience-timeline.tone-paper {
  background: var(--t7-bg);
  color: var(--t7-fg);
}
.t7-container {
  max-width: 48rem;
  margin-inline: auto;
  padding-inline: 1rem;
  padding-block: 2.5rem;
}
@media (min-width: 640px) {
  .t7-container {
    padding-inline: 1.5rem;
    padding-block: 4rem;
  }
}
@media (min-width: 1024px) {
  .t7-container {
    padding-inline: 2rem;
    padding-block: 6rem;
  }
}
.t7-header {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 2rem;
}
.t7-eyebrow {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 500;
  font-style: italic;
  color: var(--t7-primary);
  letter-spacing: -0.01em;
}
.t7-heading {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.025em;
  color: var(--t7-fg);
}
@media (min-width: 640px) {
  .t7-eyebrow { font-size: 1.25rem; }
  .t7-heading { font-size: 1.875rem; }
}
@media (min-width: 1024px) {
  .t7-heading { font-size: 2.25rem; }
}

.t7-subtitle {
  margin: 0.25rem 0 0;
  font-size: 0.9375rem;
  line-height: 1.55;
  color: var(--t7-muted);
}
/* Segmented scroll-animated vertical timeline (matching TimelineComponent07) */
.t7-wrap {
  position: relative;
  width: 100%;
}
.t7-list {
  position: relative;
  list-style: none;
  margin: 0;
  padding: 0;
}
.t7-spacer {
  height: 4rem;
}
@media (min-width: 640px) {
  .t7-spacer { height: 7.5rem; }
}
.t7-row {
  position: relative;
}
.t7-row:not(:last-of-type) {
  padding-bottom: 2.5rem;
}
@media (min-width: 640px) {
  .t7-row:not(:last-of-type) {
    padding-bottom: 4rem;
  }
}
.t7-index {
  position: absolute;
  left: 1.75rem;
  transform: translateX(-50%);
  width: fit-content;
  padding-inline: 0.25rem;
  text-align: center;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--t7-muted);
  font-variant-numeric: tabular-nums;
  will-change: transform, opacity;
}
.t7-content {
  min-width: 0;
  padding-left: 4rem;
  will-change: transform, opacity;
}
.t7-seg {
  position: absolute;
  left: 1.75rem;
  width: 2px;
  transform: translateX(-50%);
  overflow: hidden;
  background: transparent;
  pointer-events: none;
}
.t7-seg-fill {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  width: 2px;
  height: 0;
  border-radius: 9999px;
  background: var(--t7-border);
}
@media (min-width: 640px) {
  .t7-index {
    left: 2.25rem;
    font-size: 1.25rem;
  }
  .t7-content {
    padding-left: 5rem;
  }
  .t7-seg {
    left: 2.25rem;
  }
}

/* Open editorial ExperienceCard (no boxed card border) */
.t7-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.t7-card-head {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 0.25rem;
  align-items: flex-start;
}
@media (min-width: 640px) {
  .t7-card-head {
    align-items: center;
  }
}
.t7-logo-box {
  display: flex;
  width: 3rem;
  height: 3rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 0.375rem;
  background: var(--t7-muted-bg);
  overflow: hidden;
}
@media (min-width: 640px) {
  .t7-logo-box {
    width: 3.375rem;
    height: 3.375rem;
  }
}
.t7-logo-img {
  width: 2rem;
  height: 2rem;
  object-fit: contain;
  display: block;
}
@media (min-width: 640px) {
  .t7-logo-img {
    width: 2.25rem;
    height: 2.25rem;
  }
}
.t7-initials {
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--t7-fg);
}
.t7-company {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.35;
  color: var(--t7-muted);
}
.t7-role {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: var(--t7-fg);
}
@media (min-width: 640px) {
  .t7-role {
    font-size: 1.5rem;
  }
}
.t7-meta {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  font-size: 0.875rem;
}
@media (min-width: 640px) {
  .t7-meta {
    font-size: 1rem;
  }
}
.t7-meta-line {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--t7-fg);
}
.t7-cal-img {
  width: 1.5rem;
  height: 1.5rem;
  object-fit: contain;
  flex-shrink: 0;
  display: block;
}
.t7-cal-svg {
  width: 1.2rem;
  height: 1.2rem;
  flex-shrink: 0;
  color: var(--t7-muted);
}
.t7-status {
  margin-left: 0.45rem;
  font-weight: 500;
  color: var(--t7-primary);
}
.t7-desc {
  margin: 0;
  max-width: 36.25rem;
  line-height: 1.62;
  font-size: 0.9375rem;
  color: var(--t7-muted);
}

/* Lenovo dual focus sub-list */
.t7-focuses {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-left: 0.95rem;
  border-left: 2px solid var(--t7-border);
}
.t7-focus-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 0.75rem;
}
.t7-focus-label {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--t7-fg);
}
.t7-focus-dates {
  font-size: 0.8125rem;
  color: var(--t7-muted);
}
.t7-focus-desc {
  margin: 0.4rem 0 0;
  max-width: 36.25rem;
  font-size: 0.915rem;
  line-height: 1.58;
  color: var(--t7-muted);
}

/* Expandable recovered bullet points */
.t7-expand {
  margin-top: 0.15rem;
}
.t7-seemore {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: none;
  border: none;
  padding: 0.15rem 0;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--t7-primary);
  cursor: pointer;
}
.t7-seemore:hover {
  text-decoration: underline;
}
.t7-seemore:focus-visible {
  outline: 2px solid var(--t7-primary);
  outline-offset: 3px;
  border-radius: 0.25rem;
}
.t7-chevron {
  width: 0.95rem;
  height: 0.95rem;
  transition: transform 0.25s ease;
}
.t7-chevron.is-open {
  transform: rotate(180deg);
}
.t7-hidden {
  overflow: hidden;
}
.t7-bullets {
  list-style: none;
  margin: 0.6rem 0 0;
  padding: 0;
  max-width: 36.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}
.t7-bullets li {
  position: relative;
  padding-left: 1rem;
  font-size: 0.915rem;
  line-height: 1.58;
  color: var(--t7-muted);
}
.t7-bullets li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.6em;
  width: 0.32rem;
  height: 0.32rem;
  border-radius: 9999px;
  background: var(--t7-primary);
}

@media (prefers-reduced-motion: reduce) {
  #experience-timeline *,
  #experience-timeline *::before,
  #experience-timeline *::after {
    transition: none !important;
    animation: none !important;
  }
}
`

const CONTENT_LIFT = 10
const LINE_GAP = 28
const CALENDAR_ICON_URL =
  'https://cdn.21st.dev/assets/mirror/5d/5d627b2be605614ee3610dd6ba4384f0d6c693cdfe19873ed6fd6993e3746594.png'

type Segment = { start: number; end: number }

function CalendarIcon() {
  const [failed, setFailed] = useState(false)
  if (!failed) {
    return (
      <img
        src={CALENDAR_ICON_URL}
        alt=""
        aria-hidden="true"
        className="t7-cal-img"
        onError={() => setFailed(true)}
      />
    )
  }
  return (
    <svg
      className="t7-cal-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`t7-chevron${open ? ' is-open' : ''}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function fallbackInitials(org: string, explicit?: string): string {
  if (explicit) return explicit
  return org
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

function CompanyLogo({ e }: { e: ExperienceEntry }) {
  const [failed, setFailed] = useState(false)
  const showImg = Boolean(e.logo) && !failed
  return (
    <div className="t7-logo-box">
      {showImg ? (
        <img
          src={e.logo}
          alt={e.logoAlt ?? `${e.org} logo`}
          loading="lazy"
          className="t7-logo-img"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="t7-initials" aria-hidden="true">
          {fallbackInitials(e.org, e.initials)}
        </span>
      )}
    </div>
  )
}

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
          duration: 0.36,
          ease: 'power2.inOut',
          clearProps: 'height',
          onComplete: () => ScrollTrigger.refresh(),
        },
      )
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.28,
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
    <div className="t7-expand">
      <button
        type="button"
        className="t7-seemore"
        aria-expanded={open}
        onClick={toggle}
      >
        <span>{open ? 'See less' : 'See more'}</span>
        <ChevronIcon open={open} />
      </button>
      <div
        ref={innerRef}
        className="t7-hidden"
        style={{ display: open ? 'block' : 'none' }}
      >
        <ul className="t7-bullets">
          {items.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ExperienceCard({ e }: { e: ExperienceEntry }) {
  return (
    <div className="t7-card">
      <div className="t7-card-head">
        <CompanyLogo e={e} />
        <div>
          <p className="t7-company">{e.org}</p>
          <h3 className="t7-role">{e.role}</h3>
        </div>
      </div>

      <div className="t7-meta">
        <p className="t7-meta-line">
          <CalendarIcon />
          <span>
            {e.dates}
            {e.type ? <span className="t7-status">· {e.type}</span> : null}
          </span>
        </p>
      </div>

      {e.focuses ? (
        <div className="t7-focuses">
          {e.focuses.map((f) => (
            <div key={f.label}>
              <div className="t7-focus-head">
                <span className="t7-focus-label">{f.label}</span>
                <span className="t7-focus-dates">{f.dates}</span>
              </div>
              {f.bullets ? (
                <ul className="t7-bullets">
                  {f.bullets.map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
              ) : null}
              {f.desc ? <p className="t7-focus-desc">{f.desc}</p> : null}
              {f.hidden ? <ExpandBlock items={f.hidden} /> : null}
            </div>
          ))}
        </div>
      ) : null}

      {e.desc ? <p className="t7-desc">{e.desc}</p> : null}
      {e.hidden ? <ExpandBlock items={e.hidden} /> : null}
    </div>
  )
}

function ExperienceTimeline() {
  const rootRef = useRef<HTMLElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const listRef = useRef<HTMLOListElement | null>(null)
  const rowNodes = useRef<Array<HTMLLIElement | null>>([])
  const indexNodes = useRef<Array<HTMLDivElement | null>>([])
  const segFillNodes = useRef<Array<HTMLDivElement | null>>([])
  const [segments, setSegments] = useState<Segment[]>([])

  // Measure segmented vertical line gaps between numbered index markers
  useEffect(() => {
    const contentNode = listRef.current
    if (!contentNode) return

    const measure = () => {
      const containerTop = contentNode.getBoundingClientRect().top
      const bounds = rowNodes.current
        .map((rowNode, i) =>
          rowNode ? { rowNode, indexNode: indexNodes.current[i] } : null,
        )
        .filter(
          (entry): entry is { rowNode: HTMLLIElement; indexNode: HTMLDivElement } =>
            !!entry?.indexNode,
        )
        .map(({ rowNode, indexNode }) => {
          const top = rowNode.getBoundingClientRect().top - containerTop
          const height = indexNode.getBoundingClientRect().height
          return { top, bottom: top + height }
        })

      if (!bounds.length) return

      let cursor = 0
      const nextSegments: Segment[] = []
      bounds.forEach((bound) => {
        nextSegments.push({
          start: cursor,
          end: Math.max(cursor, bound.top - LINE_GAP),
        })
        cursor = bound.bottom + LINE_GAP
      })
      setSegments(nextSegments)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(contentNode)
    return () => observer.disconnect()
  }, [])

  // GSAP ScrollTrigger row reveals + progressive segmented line reveal
  useEffect(() => {
    const root = rootRef.current
    const container = containerRef.current
    if (!root || !container || !segments.length) return

    const reduced = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      indexNodes.current.forEach((el) => {
        if (el) gsap.set(el, { opacity: 1, y: 0 })
      })
      rowNodes.current.forEach((row) => {
        const content = row?.querySelector<HTMLElement>('.t7-content')
        if (content) gsap.set(content, { opacity: 1, y: -CONTENT_LIFT })
      })
      segments.forEach((seg, i) => {
        const fill = segFillNodes.current[i]
        if (fill) gsap.set(fill, { height: seg.end - seg.start })
      })
      return
    }

    const totalHeight = segments[segments.length - 1]?.end ?? 0

    const ctx = gsap.context(() => {
      // Each row fades/slides in with CONTENT_LIFT preserved on content
      rowNodes.current.forEach((row, i) => {
        if (!row) return
        const idxEl = indexNodes.current[i]
        const contentEl = row.querySelector<HTMLElement>('.t7-content')
        if (idxEl) {
          gsap.fromTo(
            idxEl,
            { opacity: 0, y: 32 },
            {
              opacity: 1,
              y: 0,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 78%',
                end: 'top 48%',
                scrub: 0.45,
              },
            },
          )
        }
        if (contentEl) {
          gsap.fromTo(
            contentEl,
            { opacity: 0, y: 32 - CONTENT_LIFT },
            {
              opacity: 1,
              y: -CONTENT_LIFT,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 78%',
                end: 'top 48%',
                scrub: 0.45,
              },
            },
          )
        }
      })

      // Progressive segmented vertical line reveal across the full timeline
      ScrollTrigger.create({
        id: 't7-segments-reveal',
        trigger: container,
        start: 'top 80%',
        end: 'bottom 60%',
        scrub: true,
        onUpdate: (self) => {
          const revealed = self.progress * totalHeight
          segments.forEach((seg, i) => {
            const fill = segFillNodes.current[i]
            if (!fill) return
            const h = Math.min(Math.max(revealed - seg.start, 0), seg.end - seg.start)
            fill.style.height = `${h}px`
          })
        },
      })
    }, root)

    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => {
      ctx.revert()
      window.removeEventListener('load', onLoad)
    }
  }, [segments])

  return (
    <section
      id="experience-timeline"
      ref={rootRef}
      aria-labelledby="t7-heading"
      className="tone-paper"
    >
      <div className="t7-container">
        <div className="t7-header">
          <p className="t7-eyebrow">PROFESSIONAL JOURNEY</p>
          <h2 id="t7-heading" className="t7-heading">
            Experience
          </h2>
          <p className="t7-subtitle">
            My professional experience, roles, and contributions.
          </p>
        </div>

        <div ref={containerRef} className="t7-wrap">
          <ol ref={listRef} className="t7-list">
            <li aria-hidden="true" className="t7-spacer" />

            {ENTRIES.map((e, i) => (
              <li
                key={e.n}
                ref={(node) => {
                  rowNodes.current[i] = node
                }}
                className="t7-row"
                data-index={i}
              >
                <div
                  ref={(node) => {
                    indexNodes.current[i] = node
                  }}
                  aria-hidden="true"
                  className="t7-index"
                >
                  {e.n}
                </div>
                <div className="t7-content">
                  <ExperienceCard e={e} />
                </div>
              </li>
            ))}

            {segments.map((seg, i) => (
              <div
                key={`seg-${i}`}
                aria-hidden="true"
                style={{ top: seg.start, height: seg.end - seg.start }}
                className="t7-seg"
              >
                <div
                  ref={(node) => {
                    segFillNodes.current[i] = node
                  }}
                  className="t7-seg-fill"
                />
              </div>
            ))}
          </ol>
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

// --- Independent, hydration-safe, idempotent bootstrap ------------------
// Anchors directly on #experience-timeline-host or section#story (never on the
// removed Background section#experience), and mounts into a clean inner
// container when the host element carries a foreign React fiber from Next.js.
const ETT_HOST_ID = 'experience-timeline-host'
let ettRoot: Root | null = null
let ettHostEl: HTMLElement | null = null
let ettWatcher: MutationObserver | null = null

function isAboutPath(): boolean {
  const p = window.location.pathname
  return p === '/about' || p === '/about/' || p === '/about.html'
}

function findAnchor(): HTMLElement | null {
  return (
    document.getElementById(ETT_HOST_ID) ??
    document.getElementById('contribution-skyline-host') ??
    document.querySelector<HTMLElement>('section#story')
  )
}

function createHost(): HTMLElement | null {
  let host = document.getElementById(ETT_HOST_ID)
  if (!host) {
    const beforeEl =
      document.getElementById('contribution-skyline-host') ??
      document.querySelector<HTMLElement>('section#story')
    if (!beforeEl || !beforeEl.parentNode) return null
    host = document.createElement('div')
    host.id = ETT_HOST_ID
    beforeEl.parentNode.insertBefore(host, beforeEl)
  }
  return host as HTMLElement
}

function unmountTimeline() {
  if (ettRoot) {
    try {
      ettRoot.unmount()
    } catch {
      // Ignore unmount errors after route swap
    }
    ettRoot = null
  }
  ettHostEl = null
}

function installTimeline(): boolean {
  const host = createHost()
  if (!host) return false
  ensureStyles()
  // Reuse the pre-rendered #experience-timeline-host when present and mount
  // exactly one React root into a clean inner container (avoids colliding with
  // Next.js __reactFiber$ keys on RSC-rendered hosts).
  if (ettRoot === null || ettHostEl !== host || !host.isConnected) {
    unmountTimeline()
    const target = host.isConnected ? host : createHost()
    if (!target) return false
    const inner = document.createElement('div')
    inner.style.display = 'contents'
    target.replaceChildren(inner)
    const root = createRoot(inner)
    root.render(<ExperienceTimeline />)
    ettRoot = root
    ettHostEl = target
  }
  return true
}

function sweep() {
  if (!isAboutPath()) {
    unmountTimeline()
    return
  }
  if (findAnchor()) {
    installTimeline()
  } else {
    unmountTimeline()
  }
}

let ettGateObserver: MutationObserver | null = null
let ettStarted = false

function isAboutHydrationCommitted(): boolean {
  const hasAnnouncer = Boolean(document.querySelector('next-route-announcer'))
  if (!hasAnnouncer) return false
  const reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  return reduced || document.documentElement.classList.contains('lenis')
}

function disconnectEttGate() {
  if (ettGateObserver) {
    ettGateObserver.disconnect()
    ettGateObserver = null
  }
}

function startWhenReady() {
  if (ettStarted || ettWatcher) return
  ettStarted = true
  disconnectEttGate()
  sweep()
  ettWatcher = new MutationObserver(() => sweep())
  ettWatcher.observe(document.body, { childList: true, subtree: true })
  window.addEventListener('popstate', sweep, { passive: true })
}

function waitForAboutHydration() {
  if (ettStarted) return
  if (isAboutHydrationCommitted()) {
    window.setTimeout(startWhenReady, 0)
    return
  }
  if (window.MutationObserver && !ettGateObserver) {
    ettGateObserver = new MutationObserver(() => {
      if (isAboutHydrationCommitted()) {
        window.setTimeout(startWhenReady, 0)
      }
    })
    ettGateObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
      subtree: true,
    })
  }
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'complete') {
    waitForAboutHydration()
  } else {
    window.addEventListener('load', waitForAboutHydration, { once: true })
  }
}

export { ExperienceTimeline }
