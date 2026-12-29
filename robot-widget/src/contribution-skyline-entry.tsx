import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import ContributionSkyline, { type ContributionDay } from '../../cloned_site/contribution-skyline'

/**
 * Contribution Skyline — About page integration entry.
 *
 * Mounts the supplied ContributionSkyline component into a NEW host <div>
 * inserted immediately BEFORE <section id="story"> ("The short version"). The
 * section order of the page is otherwise untouched (Experience is not moved or
 * modified).
 *
 * Real GitHub data is loaded from the same-origin `/api/contributions` endpoint
 * (server-side). Until it arrives we show a loading state; on failure an
 * "unavailable" state with Retry. We NEVER render the component's generated
 * sample year in production, so no fabricated totals/streaks/dates are shown.
 *
 * The original 21st.dev component is used as-is: the 2D/3D toggle (default
 * `showToggle`) lets the visitor switch views repeatedly in both directions,
 * and the component's own IntersectionObserver rises the flat heat map into the
 * 3D skyline the first time the stage scrolls into view. Real data only — the
 * generated sample year is never rendered in production.
 */

const HOST_ID = 'contribution-skyline-host'
const STYLE_ID = 'csl-styles'

type LoadState = 'loading' | 'ok' | 'error'

const CSS = `
#contribution-skyline {
  --color-background: var(--color-paper, #ffffff);
  --color-foreground: var(--color-ink, #0f1115);
  --color-border: var(--color-line, rgba(15,17,21,0.14));
  --color-muted-foreground: var(--color-muted, #737373);
}
#contribution-skyline.tone-paper {
  background: var(--color-paper, #fff);
  color: var(--color-ink, #0f1115);
}
#contribution-skyline .wrap {
  max-width: 78rem;
  margin-inline: auto;
  padding-inline: clamp(1.25rem, 4vw, 2.5rem);
}
#contribution-skyline .csl-state {
  display: grid;
  place-items: center;
  min-height: clamp(14rem, 30vw, 22rem);
  border: 1px solid var(--color-border, rgba(15,17,21,0.14));
  border-radius: 0.9rem;
  padding: 2rem 1.25rem;
  text-align: center;
  color: var(--color-muted, #737373);
  font-size: 0.9375rem;
  line-height: 1.6;
}
#contribution-skyline .csl-state button {
  margin-top: 0.9rem;
  font: inherit;
  font-weight: 500;
  color: var(--color-ink, #0f1115);
  border: 1px solid var(--color-border, rgba(15,17,21,0.14));
  border-radius: 999px;
  background: transparent;
  padding: 0.5rem 1.1rem;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}
#contribution-skyline .csl-state button:hover {
  border-color: var(--color-ink, #0f1115);
}
#contribution-skyline .csl-head {
  margin-bottom: clamp(2rem, 4vw, 3.5rem);
}
#contribution-skyline .csl-head h2 {
  margin: 0;
  font-size: clamp(1.875rem, 3.4vw, 3rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
  font-weight: 400;
  color: var(--color-ink, #0f1115);
}
#contribution-skyline .csl-head p {
  margin: 0.75rem 0 0;
  max-width: 58ch;
  font-size: clamp(1rem, 1.25vw, 1.125rem);
  line-height: 1.55;
  color: var(--color-muted, #737373);
}
#contribution-skyline .csl-spinner {
  width: 1.1rem; height: 1.1rem;
  border: 2px solid color-mix(in srgb, var(--color-ink,#0f1115) 18%, transparent);
  border-top-color: var(--color-ink, #0f1115);
  border-radius: 50%;
  margin: 0 auto 0.75rem;
  animation: csl-spin 0.9s linear infinite;
}
@keyframes csl-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  #contribution-skyline .csl-spinner { animation: none; }
  #contribution-skyline * { transition: none !important; }
}
`

function ensureStyles() {
  if (document.getElementById(STYLE_ID)) return
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = CSS
  document.head.appendChild(style)
}

function App() {
  const [state, setState] = useState<LoadState>('loading')
  const [data, setData] = useState<ContributionDay[]>([])

  const load = useCallback(async (signal?: AbortSignal) => {
    setState('loading')
    try {
      const res = await fetch('/api/contributions', {
        signal,
        headers: { accept: 'application/json' },
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const json = await res.json()
      const raw = Array.isArray(json) ? json : json?.contributions || json?.days || []
      const clean = raw.filter(
        (d: unknown) =>
          !!d &&
          typeof (d as ContributionDay).date === 'string' &&
          Number.isFinite(Number((d as ContributionDay).count)) &&
          Number((d as ContributionDay).count) >= 0,
      )
      if (!clean.length) throw new Error('empty feed')
      setData(clean)
      setState('ok')
    } catch (err) {
      if (signal?.aborted) return
      setState('error')
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal)
    return () => controller.abort()
  }, [load])

  return (
    <section id="contribution-skyline" className="tone-paper py-[clamp(4rem,9vw,8rem)]">
      <div className="wrap">
        <header className="csl-head">
          <h2>A Year in Contributions</h2>
          <p>A visual snapshot of my consistency, learning, and activity across GitHub.</p>
        </header>

        {state === 'loading' && (
          <div className="csl-state" role="status">
            <div>
              <div className="csl-spinner" aria-hidden="true" />
              Loading live GitHub activity…
            </div>
          </div>
        )}

        {state === 'error' && (
          <div className="csl-state" role="alert">
            <div>
              Couldn't load live GitHub contribution data right now.
              <br />
              <button type="button" onClick={() => load()}>
                Retry
              </button>
            </div>
          </div>
        )}

        {state === 'ok' && (
          <ContributionSkyline data={data} />
        )}
      </div>
    </section>
  )
}

// --- Hydration-aware, idempotent bootstrap ------------------------------
// Same deferred pattern as the Experience timeline: only touch server-rendered
// DOM once the page is stable, mount into our OWN host <div> (never React-owned
// DOM), and keep exactly one root per document.
let cslRoot: Root | null = null
let cslHostEl: HTMLElement | null = null
let cslWatcher: MutationObserver | null = null

function isAboutPath(): boolean {
  const p = window.location.pathname
  return p === '/about' || p === '/about/' || p === '/about.html'
}

function findStory(): HTMLElement | null {
  return document.querySelector<HTMLElement>('section#story')
}

function unmountSkyline() {
  if (cslRoot) {
    try {
      cslRoot.unmount()
    } catch {
      // Ignore unmount errors after route swap
    }
    cslRoot = null
  }
  cslHostEl = null
}

function createHost(): HTMLElement | null {
  const story = findStory()
  if (!story || !story.parentNode) return null
  let host = document.getElementById(HOST_ID)
  if (!host) {
    host = document.createElement('div')
    host.id = HOST_ID
    story.parentNode.insertBefore(host, story)
  }
  return host as HTMLElement
}

function install(): boolean {
  const host = createHost()
  if (!host) return false
  ensureStyles()
  if (cslRoot === null || cslHostEl !== host || !host.isConnected) {
    unmountSkyline()
    const target = host.isConnected ? host : createHost()
    if (!target) return false
    const root = createRoot(target)
    root.render(<App />)
    cslRoot = root
    cslHostEl = target
  }
  return true
}

function sweep() {
  if (!isAboutPath()) {
    unmountSkyline()
    return
  }
  if (findStory()) install()
  else unmountSkyline()
}

let cslGateObserver: MutationObserver | null = null
let cslStarted = false

function isAboutHydrationCommitted(): boolean {
  const hasAnnouncer = Boolean(document.querySelector('next-route-announcer'))
  if (!hasAnnouncer) return false
  const reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  return reduced || document.documentElement.classList.contains('lenis')
}

function disconnectCslGate() {
  if (cslGateObserver) {
    cslGateObserver.disconnect()
    cslGateObserver = null
  }
}

function startWhenReady() {
  if (cslStarted || cslWatcher) return
  cslStarted = true
  disconnectCslGate()
  sweep()
  cslWatcher = new MutationObserver(() => sweep())
  cslWatcher.observe(document.body, { childList: true, subtree: true })
  window.addEventListener('popstate', sweep, { passive: true })
}

function waitForAboutHydration() {
  if (cslStarted) return
  if (isAboutHydrationCommitted()) {
    window.setTimeout(startWhenReady, 0)
    return
  }
  if (window.MutationObserver && !cslGateObserver) {
    cslGateObserver = new MutationObserver(() => {
      if (isAboutHydrationCommitted()) {
        window.setTimeout(startWhenReady, 0)
      }
    })
    cslGateObserver.observe(document.documentElement, {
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
