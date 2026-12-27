import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

export type Testimonial = {
  quote: string
  highlight: string
  name: string
  href: string
}

type Line = { x: number; y: number; w: number; h: number }

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'
function subscribeReduced(onChange: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {}
  const media = window.matchMedia(REDUCED_QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function useReducedMotionPref() {
  return useSyncExternalStore(
    subscribeReduced,
    () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(REDUCED_QUERY).matches : false),
    () => false,
  )
}

const MARKER_SPEED = 620
const MARK_DELAY = 380
const COVER_TOP = 0.2
const COVER = 0.7
const OVERSHOOT = 4

function random(seed: number) {
  let s = seed >>> 0 || 1
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

function strokePath(w: number, h: number, seed: number) {
  const next = random(seed)
  const step = 10
  const wobble = () => (next() - 0.5) * 2.2
  const top: string[] = []
  const bottom: string[] = []
  const slant = h * 0.28
  for (let x = slant; x <= w; x += step) {
    top.push(`${x.toFixed(1)} ${(1.2 + wobble()).toFixed(1)}`)
  }
  top.push(`${w.toFixed(1)} ${(1 + wobble()).toFixed(1)}`)
  for (let x = w - slant; x >= 0; x -= step) {
    bottom.push(`${x.toFixed(1)} ${(h - 1.2 + wobble()).toFixed(1)}`)
  }
  bottom.push(`0 ${(h - 1 + wobble()).toFixed(1)}`)
  return `M${top.join(' L')} L${bottom.join(' L')} Z`
}

export function TestimonialHighlight({
  testimonials,
  interval = 6500,
}: {
  testimonials: readonly Testimonial[]
  interval?: number
}) {
  const reduceMotion = useReducedMotionPref()
  const rootRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(true)
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [paused, setPaused] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [marked, setMarked] = useState(false)
  const barRef = useRef<HTMLSpanElement>(null)
  const timerRef = useRef<Animation | null>(null)
  const n = testimonials.length

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver !== 'function') return
    const io = new IntersectionObserver(
      entries => {
        setInView(Boolean(entries[0]?.isIntersecting))
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const go = useCallback(
    (i: number) => {
      setMarked(false)
      setIndex(((i % n) + n) % n)
    },
    [n],
  )

  useEffect(() => {
    const bar = barRef.current
    if (!bar || !marked || reduceMotion) return
    const run = bar.animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: interval, easing: 'linear', fill: 'forwards' },
    )
    run.onfinish = () => go(index + 1)
    timerRef.current = run
    return () => {
      run.onfinish = null
      run.cancel()
      timerRef.current = null
    }
  }, [marked, index, interval, go, reduceMotion])

  const holding = hovered || focused || paused || hidden || !inView
  useEffect(() => {
    const run = timerRef.current
    if (!run) return
    if (holding) run.pause()
    else run.play()
  }, [holding, marked, index])

  // Gentle fallback timer when reduced-motion skips the bar animation
  useEffect(() => {
    if (!reduceMotion || !marked || holding) return
    const t = window.setTimeout(() => go(index + 1), interval)
    return () => window.clearTimeout(t)
  }, [reduceMotion, marked, holding, index, interval, go])

  const current = testimonials[index]
  const initials = current.name
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Favorite quotes"
      className="thl-card"
      onPointerEnter={e => e.pointerType !== 'touch' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={e => setFocused(e.target.matches(':focus-visible'))}
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false)
      }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') go(index + 1)
        else if (e.key === 'ArrowLeft') go(index - 1)
      }}
    >
      <div className="thl-body">
        <svg aria-hidden viewBox="0 0 32 24" className="thl-qmark">
          <path d="M0 24V14.4C0 6.6 4.2 1.8 12.4 0l1.4 3.4C9.4 4.8 7.3 7.6 7 11.2h6.2V24H0Zm18.2 0V14.4C18.2 6.6 22.4 1.8 30.6 0L32 3.4c-4.4 1.4-6.5 4.2-6.8 7.8h6.2V24H18.2Z" />
        </svg>

        <div className="thl-stack">
          {testimonials.map((t, i) => (
            <Quote
              key={t.name}
              testimonial={t}
              state={i === index ? 'active' : i === (index - 1 + n) % n ? 'past' : 'future'}
              play={i === index && inView}
              reduceMotion={reduceMotion}
              onMarked={() => i === index && setMarked(true)}
            />
          ))}
        </div>
      </div>

      <div className="thl-footer">
        <div className="thl-author-slot">
          <div className={`thl-author${marked ? ' is-visible' : ''}`}>
            <span className="thl-avatar" aria-hidden="true">{initials}</span>
            <a
              href={current.href}
              target="_blank"
              rel="noopener noreferrer"
              className="thl-author-link"
            >
              <span>{current.name}</span>
              <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
              </svg>
            </a>
          </div>
        </div>

        <div className="thl-controls">
          <div role="group" aria-label="Choose a quote" className="thl-dots">
            {testimonials.map((t, i) => {
              const on = i === index
              return (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Quote by ${t.name}`}
                  aria-current={on ? 'true' : undefined}
                  className="thl-dot-btn"
                >
                  <span className={`thl-dot${on ? ' is-on' : ''}`}>
                    {on ? <span ref={barRef} className="thl-dot-fill" /> : null}
                  </span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setPaused(p => !p)}
            aria-label={paused ? 'Resume rotation' : 'Pause rotation'}
            aria-pressed={paused}
            className="thl-pause-btn"
          >
            {paused ? (
              <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
                <path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.4-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor" aria-hidden="true">
                <path d="M4.5 3h2v10h-2zM9.5 3h2v10h-2z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <p className="thl-sr" aria-live={holding ? 'polite' : 'off'}>
        {`${current.quote} — ${current.name}`}
      </p>
    </div>
  )
}

function Quote({
  testimonial,
  state,
  play,
  reduceMotion,
  onMarked,
}: {
  testimonial: Testimonial
  state: 'active' | 'past' | 'future'
  play: boolean
  reduceMotion: boolean
  onMarked: () => void
}) {
  const textRef = useRef<HTMLParagraphElement>(null)
  const markRef = useRef<HTMLElement>(null)
  const strokes = useRef<(SVGSVGElement | null)[]>([])
  const [lines, setLines] = useState<Line[]>([])
  const drawn = useRef(false)
  const done = useRef(onMarked)
  const filterId = useId().replace(/:/g, '')
  useEffect(() => {
    done.current = onMarked
  })

  const { quote, highlight } = testimonial
  const at = quote.indexOf(highlight)
  const before = at >= 0 ? quote.slice(0, at) : quote
  const after = at >= 0 ? quote.slice(at + highlight.length) : ''

  useLayoutEffect(() => {
    const text = textRef.current
    const mark = markRef.current
    if (!text || !mark) return
    const measure = () => {
      const base = text.getBoundingClientRect()
      const scale = base.width / text.offsetWidth || 1
      const rects = Array.from(mark.getClientRects()).filter(r => r.width > 1)
      setLines(
        rects.map(r => ({
          x: (r.left - base.left) / scale - OVERSHOOT,
          y: (r.top - base.top) / scale + (r.height / scale) * COVER_TOP,
          w: r.width / scale + OVERSHOOT * 2,
          h: (r.height / scale) * COVER,
        })),
      )
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(text)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const svgs = strokes.current.slice(0, lines.length).filter(Boolean) as SVGSVGElement[]
    if (state !== 'active') {
      drawn.current = false
      const t = window.setTimeout(() => {
        svgs.forEach(s => { s.style.clipPath = 'inset(0 100% 0 0)' })
      }, 280)
      return () => window.clearTimeout(t)
    }
    if (!play) return
    if (!svgs.length) {
      if (!drawn.current) {
        drawn.current = true
        done.current()
      }
      return
    }
    if (drawn.current || reduceMotion) {
      svgs.forEach(s => { s.style.clipPath = 'inset(0 0 0 0)' })
      if (!drawn.current) {
        drawn.current = true
        done.current()
      }
      return
    }
    let delay = MARK_DELAY
    const runs = svgs.map((svg, i) => {
      const duration = Math.max(160, (lines[i].w / MARKER_SPEED) * 1000)
      const first = i === 0
      const last = i === svgs.length - 1
      const easing =
        first && last
          ? 'cubic-bezier(0.45, 0, 0.3, 1)'
          : first
            ? 'cubic-bezier(0.45, 0, 1, 1)'
            : last
              ? 'cubic-bezier(0, 0, 0.3, 1)'
              : 'linear'
      const run = svg.animate(
        [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }],
        { duration, delay, easing, fill: 'forwards' },
      )
      delay += duration
      return run
    })
    const lastRun = runs[runs.length - 1]
    lastRun.onfinish = () => {
      svgs.forEach(s => { s.style.clipPath = 'inset(0 0 0 0)' })
      runs.forEach(r => r.cancel())
      drawn.current = true
      done.current()
    }
    return () => {
      lastRun.onfinish = null
      runs.forEach(r => r.cancel())
    }
  }, [state, play, lines, reduceMotion])

  return (
    <blockquote
      aria-hidden={state !== 'active'}
      className={`thl-quote thl-state-${state}`}
    >
      <p ref={textRef} className="thl-text">
        <svg aria-hidden className="thl-filter-defs">
          <filter id={filterId} x="-2%" y="-20%" width="104%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05 0.3" numOctaves={2} seed={3} result="grain" />
            <feDisplacementMap in="SourceGraphic" in2="grain" scale={1.5} result="edge" />
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.5" numOctaves={1} seed={9} result="streak" />
            <feColorMatrix in="streak" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.45 1.15" result="mask" />
            <feComposite in="edge" in2="mask" operator="in" />
          </filter>
        </svg>
        {lines.map((line, i) => (
          <svg
            key={`${i}-${Math.round(line.w)}`}
            ref={el => { strokes.current[i] = el }}
            aria-hidden
            className="thl-stroke"
            style={{
              left: line.x,
              top: line.y,
              width: line.w,
              height: line.h,
              clipPath: 'inset(0 100% 0 0)',
            }}
            viewBox={`0 0 ${line.w} ${line.h}`}
          >
            <path
              d={strokePath(line.w, line.h, (i + 1) * 97 + quote.length)}
              filter={`url(#${filterId})`}
              className="thl-stroke-fill"
            />
          </svg>
        ))}
        <span>{before}</span>
        <mark ref={markRef} className="thl-mark">{highlight}</mark>
        <span>{after}</span>
      </p>
    </blockquote>
  )
}
