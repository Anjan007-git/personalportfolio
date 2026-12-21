import React from 'react'
import { createRoot, type Root } from 'react-dom/client'
import gsap from 'gsap'
import { BeyondTheScreenEntry, PersonalModeExperience } from '../components/ui/AboutBeyondTheScreen'

const STYLES = `
/* Reserve the vertical scrollbar gutter so it never appears/disappears between
   modes, which would shift the viewport horizontally (a visible "shake") on
   classic-scrollbar browsers. Applied only while the mode-switch is active. */
html.abm-mode-stable {
  scrollbar-gutter: stable;
}

[data-about-modes="entry-mount"] {
  /* Shared mode-switch slot: anchored to the top-right of the hero, at the
     same coordinates as the Personal-mode return button (right edge aligns to
     the .abm-wrap column; top matches the personal top-return padding). */
  position: absolute;
  top: clamp(5.5rem, 8vw, 7rem);
  right: calc((100% - min(100% - clamp(2rem, 5vw, 5rem), 78rem)) / 2);
  z-index: 30;
  display: flex;
  justify-content: flex-end;
}

[data-about-modes="entry-mount"] .gab-label-short {
  display: none;
}

[data-about-modes="entry-mount"] .gab-label-full {
  display: inline;
}

.abm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  border-radius: 999px;
  border: 1px solid transparent;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.2s ease;
}

.abm-btn:focus-visible {
  outline: 2px solid var(--color-ember, #e8363c);
  outline-offset: 3px;
}

.abm-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}

.abm-btn-icon {
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: #0a0a0a;
  color: #fff;
  transition: transform 0.25s ease, background-color 0.25s ease, color 0.25s ease;
}

.abm-btn-icon svg {
  width: 0.9rem;
  height: 0.9rem;
}

.abm-btn-return-compact {
  height: 2.5rem;
  padding: 0 1rem 0 0.35rem;
  background: rgba(255, 255, 255, 0.08);
  color: #f4f4f1;
  border-color: rgba(255, 255, 255, 0.16);
  font-size: 0.8125rem;
}

.abm-btn-return-compact:hover:not(:disabled) {
  background: #fff;
  color: #0a0a0a;
  border-color: #fff;
}

.abm-btn-return-compact .abm-btn-icon {
  width: 1.85rem;
  height: 1.85rem;
  background: rgba(255, 255, 255, 0.12);
}

.abm-btn-return-compact:hover:not(:disabled) .abm-btn-icon {
  background: #0a0a0a;
  color: #fff;
  transform: translateX(-2px);
}

.abm-btn-return-large {
  height: 3.1rem;
  padding: 0 1.4rem 0 0.45rem;
  background: #fff;
  color: #0a0a0a;
}

.abm-btn-return-large:hover:not(:disabled) {
  background: var(--color-ember, #e8363c);
  color: #fff;
}

.abm-btn-return-large:hover:not(:disabled) .abm-btn-icon {
  background: #fff;
  color: var(--color-ember, #e8363c);
  transform: translateX(-2px);
}

/* Personal Mode Container */
[data-about-modes="personal-mount"] {
  background: #09090b;
  color: #f4f4f1;
  min-height: 100svh;
}

[data-about-modes="personal-mount"][hidden] {
  display: none !important;
}

.abm-personal {
  background:
    radial-gradient(60% 45% at 85% 0%, rgba(232, 54, 60, 0.08), transparent 65%),
    #09090b;
  padding-bottom: clamp(4rem, 8vw, 7rem);
}

.abm-wrap {
  width: min(100% - clamp(2rem, 5vw, 5rem), 78rem);
  margin-inline: auto;
}

.abm-top-return {
  padding-top: clamp(5.5rem, 8vw, 7rem);
  padding-bottom: 1rem;
}

.abm-top-return-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.abm-mode-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.04);
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.8);
}

.abm-hero {
  padding: clamp(2rem, 5vw, 4.5rem) 0 clamp(3rem, 6vw, 5rem);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.abm-eyebrow {
  margin: 0 0 1rem;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.58);
}

.abm-hero-title {
  margin: 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(2.6rem, 6.2vw, 5.2rem);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 0.96;
  max-width: 14ch;
  color: #fff;
}

.abm-hero-title em {
  font-family: var(--font-serif, Georgia, serif);
  font-style: italic;
  font-weight: 400;
  color: var(--color-ember, #e8363c);
}

.abm-hero-sub {
  margin: 1.5rem 0 0;
  max-width: 40rem;
  font-size: clamp(0.95rem, 1.3vw, 1.1rem);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.7);
}

.abm-section {
  padding: clamp(3.5rem, 7vw, 6rem) 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.abm-section-alt {
  background: rgba(255, 255, 255, 0.02);
}

.abm-section-head {
  display: flex;
  align-items: baseline;
  gap: clamp(0.85rem, 2vw, 1.5rem);
  margin-bottom: clamp(2rem, 4vw, 3rem);
}

.abm-num {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.8125rem;
  color: var(--color-ember, #e8363c);
  letter-spacing: 0.08em;
}

.abm-section-title {
  margin: 0;
  font-family: var(--font-sans, system-ui, sans-serif);
  font-size: clamp(1.75rem, 3.2vw, 2.75rem);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.08;
  color: #fff;
}

.abm-section-sub {
  margin: 0.5rem 0 0;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.58);
}

.abm-placeholder-tag {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
}

/* 01 About Me */
.abm-about-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  gap: clamp(1.5rem, 4vw, 4rem);
  align-items: start;
}

.abm-portrait-frame {
  aspect-ratio: 4 / 5;
  border-radius: 1.25rem;
  border: 1px dashed rgba(255, 255, 255, 0.2);
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01));
  display: grid;
  place-items: center;
  padding: 1.5rem;
  text-align: center;
}

.abm-portrait-placeholder {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.abm-placeholder-caption {
  margin: 0;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.45);
}

.abm-lead-note {
  margin: 0 0 2rem;
  font-size: clamp(1.05rem, 1.7vw, 1.3rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.86);
}

.abm-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.abm-meta-card {
  padding: 1.1rem 1.25rem;
  border-radius: 0.9rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.025);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.abm-meta-label {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.5);
}

.abm-meta-value {
  font-size: 0.95rem;
  color: #f4f4f1;
}

/* 02 Bookshelf */
.abm-books-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

.abm-book-card {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.abm-book-cover {
  position: relative;
  aspect-ratio: 2 / 3;
  border-radius: 0.5rem 0.9rem 0.9rem 0.5rem;
  border: 1px dashed rgba(255, 255, 255, 0.22);
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.015));
  display: grid;
  place-items: center;
  overflow: hidden;
  transition: transform 0.3s ease, border-color 0.3s ease;
}

.abm-book-card:hover .abm-book-cover {
  transform: translateY(-4px);
  border-color: rgba(232, 54, 60, 0.5);
}

.abm-book-spine {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 0.55rem;
  background: rgba(255, 255, 255, 0.08);
  border-right: 1px solid rgba(255, 255, 255, 0.12);
}

.abm-card-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 500;
  color: #fff;
}

.abm-card-sub {
  margin: 0.2rem 0 0;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.52);
}

.abm-card-note {
  margin: 0.45rem 0 0;
  font-size: 0.85rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.65);
}

/* 03 Vinyl */
.abm-vinyl-panel {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: clamp(1.75rem, 5vw, 4rem);
  align-items: center;
  padding: clamp(1.5rem, 3.5vw, 2.75rem);
  border-radius: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.03);
}

.abm-vinyl-visual {
  position: relative;
  display: flex;
  align-items: center;
  padding-right: 4.5rem;
}

.abm-vinyl-sleeve {
  position: relative;
  z-index: 2;
  width: clamp(9.5rem, 18vw, 13.5rem);
  aspect-ratio: 1;
  border-radius: 0.75rem;
  border: 1px dashed rgba(255, 255, 255, 0.24);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02));
  display: grid;
  place-items: center;
}

.abm-vinyl-disc {
  position: absolute;
  right: 0;
  width: clamp(8.75rem, 16.5vw, 12.25rem);
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    repeating-radial-gradient(circle at center, rgba(255, 255, 255, 0.06) 0 1px, rgba(0, 0, 0, 0) 1px 6px),
    radial-gradient(circle at center, #111 0%, #09090b 68%, #1d1d21 100%);
  border: 1px solid rgba(255, 255, 255, 0.15);
  display: grid;
  place-items: center;
}

.abm-vinyl-label {
  width: 34%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--color-ember, #e8363c);
  display: grid;
  place-items: center;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.5625rem;
  letter-spacing: 0.08em;
  color: #fff;
}

.abm-vinyl-title {
  margin: 0.25rem 0 0;
  font-size: clamp(1.5rem, 2.8vw, 2.25rem);
  font-weight: 500;
  letter-spacing: -0.025em;
  color: #fff;
}

.abm-vinyl-artist {
  margin: 0.5rem 0 1.25rem;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.65);
}

.abm-vinyl-controls-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.abm-vinyl-chip {
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  color: rgba(255, 255, 255, 0.72);
}

/* 04 Photography */
.abm-photo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.abm-photo-tile {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.abm-photo-frame {
  aspect-ratio: 16 / 10;
  border-radius: 1rem;
  border: 1px dashed rgba(255, 255, 255, 0.2);
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.015));
  display: grid;
  place-items: center;
}

.abm-photo-caption {
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.52);
}

/* 05 Cinema */
.abm-cinema-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.abm-film-card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.abm-film-poster {
  aspect-ratio: 2 / 3;
  border-radius: 0.9rem;
  border: 1px dashed rgba(255, 255, 255, 0.22);
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.01));
  display: grid;
  place-items: center;
  margin-bottom: 0.4rem;
}

.abm-spidey-block {
  margin-top: clamp(2.5rem, 5vw, 4rem);
  padding: clamp(1.5rem, 3vw, 2.25rem);
  border-radius: 1.25rem;
  border: 1px solid rgba(232, 54, 60, 0.35);
  background: linear-gradient(135deg, rgba(232, 54, 60, 0.08), rgba(255, 255, 255, 0.02));
}

.abm-spidey-head {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.abm-spidey-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 500;
  color: #fff;
}

.abm-spidey-tag {
  margin-left: auto;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 0.6875rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-ember, #e8363c);
}

.abm-spidey-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.abm-spidey-poster {
  aspect-ratio: 2 / 3;
  border-radius: 0.75rem;
  border: 1px dashed rgba(232, 54, 60, 0.35);
  background: rgba(0, 0, 0, 0.25);
  display: grid;
  place-items: center;
  margin-bottom: 0.4rem;
}

/* Bottom Return */
.abm-bottom-return {
  padding-top: clamp(3rem, 6vw, 5rem);
}

.abm-bottom-return-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1.25rem;
}

.abm-bottom-note {
  margin: 0;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.65);
}

@media (max-width: 1023px) {
  .abm-books-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .abm-about-grid {
    grid-template-columns: 1fr;
  }
  .abm-portrait-frame {
    max-width: 22rem;
  }
}

@media (max-width: 767px) {
  [data-about-modes="entry-mount"] {
    /* On mobile keep the switch compact and top-right, at the same offset as
       the personal return button, above the profile card heading. The right
       edge aligns to the same centered .abm-wrap column as the personal button. */
    top: clamp(5.5rem, 8vw, 7rem);
    right: calc((100% - min(100% - clamp(2rem, 5vw, 5rem), 78rem)) / 2);
  }
  [data-about-modes="entry-mount"] .gab {
    /* Compact mobile switch: reduced height, padding, font-size, and arrow
       spacing, while preserving the blue glass surface and hover/press state. */
    width: auto;
    height: 2.5rem;
    padding: 0 1rem;
    font-size: 0.8125rem;
    gap: 0.4rem;
    justify-content: center;
    white-space: nowrap;
  }
  [data-about-modes="entry-mount"] .gab-arrow {
    margin-left: 0.3rem;
    font-size: 0.9em;
  }
  [data-about-modes="entry-mount"] .gab-label-full {
    display: none;
  }
  [data-about-modes="entry-mount"] .gab-label-short {
    display: inline;
  }
  .abm-vinyl-panel {
    grid-template-columns: 1fr;
    text-align: left;
  }
  .abm-photo-grid,
  .abm-cinema-grid,
  .abm-spidey-grid,
  .abm-meta-grid {
    grid-template-columns: 1fr;
  }
  .abm-books-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .abm-top-return-inner {
    /* Stack the return button at the top-right (same coordinates as the public
       switch) with the mode pill beneath it, rather than wrapping the button
       to a second line left-aligned. */
    flex-direction: column-reverse;
    align-items: flex-end;
    justify-content: flex-start;
    gap: 0.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .abm-btn,
  .abm-btn-icon,
  .abm-book-cover {
    transition: none;
  }
}
`

interface MountState {
  pageEl: HTMLElement
  entryContainer: HTMLDivElement
  personalContainer: HTMLDivElement
  entryRoot: Root
  personalRoot: Root
  publicSections: HTMLElement[]
  mode: 'public' | 'personal'
  transitioning: boolean
  savedScrollY: number
}

let active: MountState | null = null
let navObserver: MutationObserver | null = null
let syncScheduled = false

function isAboutPath(): boolean {
  const p = window.location.pathname
  return p === '/about' || p === '/about/' || p === '/about.html'
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function ensureStylesheet() {
  if (!document.head) return
  if (document.querySelector('style[data-about-modes-css="1"]')) return
  const style = document.createElement('style')
  style.setAttribute('data-about-modes-css', '1')
  style.textContent = STYLES
  document.head.appendChild(style)
}

function renderState(state: MountState) {
  const rm = prefersReducedMotion()
  state.entryRoot.render(
    <BeyondTheScreenEntry onEnter={enterPersonal} isTransitioning={state.transitioning} />
  )
  state.personalRoot.render(
    <PersonalModeExperience
      onExit={exitPersonal}
      isActive={state.mode === 'personal'}
      isTransitioning={state.transitioning}
      reducedMotion={rm}
    />
  )
}

function collectPublicTargets(pageEl: HTMLElement): HTMLElement[] {
  const targets = new Set<HTMLElement>()
  Array.from(pageEl.children).forEach(el => {
    if (el instanceof HTMLElement && el.tagName === 'SECTION') {
      targets.add(el)
    }
  })
  const mainEl = document.querySelector<HTMLElement>('main#main')
  if (mainEl) {
    for (const sel of ['#experience-timeline', '#contribution-skyline']) {
      const node = mainEl.querySelector<HTMLElement>(sel)
      if (node && !node.closest('[data-about-modes="personal-mount"]')) {
        targets.add(node)
      }
    }
  }
  return Array.from(targets)
}

function enterPersonal() {
  if (!active || active.mode === 'personal') return
  const state = active
  state.transitioning = true
  state.savedScrollY = window.scrollY
  // Re-collect targets at switch time so late-mounted timeline/skyline widgets are included
  state.publicSections = collectPublicTargets(state.pageEl)
  renderState(state)

  const rm = prefersReducedMotion()

  // Strip any residual inline styles from earlier cycles so nothing lingers.
  gsap.set(state.personalContainer, { clearProps: 'all' })

  if (rm) {
    // Reduced motion: instant synchronous swap, no animation.
    state.publicSections.forEach(sec => {
      gsap.set(sec, { clearProps: 'all' })
      sec.hidden = true
      sec.setAttribute('aria-hidden', 'true')
    })
    state.personalContainer.hidden = false
    state.personalContainer.setAttribute('aria-hidden', 'false')
    state.mode = 'personal'
    state.transitioning = false
    window.scrollTo({ top: 0, behavior: 'auto' })
    renderState(state)
    return
  }

  // Animated enter: fade the public view out while the personal view fades in
  // over it, so there is never a blank frame or a layout jump. The incoming
  // view is rendered as a fixed, full-viewport overlay on top of the still-
  // present public page, so the two content layers overlap instead of shifting.
  window.scrollTo({ top: 0, behavior: 'auto' })

  state.personalContainer.hidden = false
  state.personalContainer.setAttribute('aria-hidden', 'false')
  gsap.set(state.personalContainer, {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflowY: 'auto',
    opacity: 0,
    clearProps: 'transform,filter,visibility'
  })

  const tl = gsap.timeline({
    onComplete: () => {
      state.publicSections.forEach(sec => {
        sec.hidden = true
        sec.setAttribute('aria-hidden', 'true')
        gsap.set(sec, { clearProps: 'all' })
      })
      // Release the overlay so the personal view settles into normal flow at the
      // top of the page (public sections are now hidden).
      gsap.set(state.personalContainer, { clearProps: 'all' })
      state.mode = 'personal'
      state.transitioning = false
      window.scrollTo({ top: 0, behavior: 'auto' })
      renderState(state)
    }
  })

  tl.to(state.publicSections, { opacity: 0, duration: 0.32, ease: 'power2.inOut' }, 0)
    .to(state.personalContainer, { opacity: 1, duration: 0.42, ease: 'power2.inOut' }, 0.06)
}

function exitPersonal() {
  if (!active || active.mode === 'public') return
  const state = active
  state.transitioning = true
  renderState(state)

  const rm = prefersReducedMotion()

  // Strip residual inline styles from earlier cycles.
  gsap.set(state.personalContainer, { clearProps: 'all' })

  if (rm) {
    // Reduced motion: instant synchronous swap, no animation.
    state.personalContainer.hidden = true
    state.personalContainer.setAttribute('aria-hidden', 'true')
    state.publicSections.forEach(sec => {
      gsap.set(sec, { clearProps: 'all' })
      sec.hidden = false
      sec.removeAttribute('aria-hidden')
    })
    state.mode = 'public'
    state.transitioning = false
    window.scrollTo({ top: state.savedScrollY, behavior: 'auto' })
    renderState(state)
    return
  }

  // Animated exit: restore the public page as the base layer underneath, then
  // fade the personal overlay away to reveal it — no blank frame, no jump.
  window.scrollTo({ top: state.savedScrollY, behavior: 'auto' })

  state.publicSections.forEach(sec => {
    gsap.set(sec, { clearProps: 'all' })
    sec.hidden = false
    sec.removeAttribute('aria-hidden')
    gsap.set(sec, { opacity: 0 })
  })

  // Turn the personal view into a fixed overlay so it fades out cleanly over the
  // restored public page instead of collapsing the layout.
  gsap.set(state.personalContainer, {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflowY: 'auto',
    clearProps: 'transform,filter,visibility'
  })

  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(state.personalContainer, { clearProps: 'all' })
      state.personalContainer.hidden = true
      state.personalContainer.setAttribute('aria-hidden', 'true')
      state.publicSections.forEach(sec => {
        gsap.set(sec, { clearProps: 'all' })
      })
      state.mode = 'public'
      state.transitioning = false
      window.scrollTo({ top: state.savedScrollY, behavior: 'auto' })
      renderState(state)
    }
  })

  tl.to(state.personalContainer, { opacity: 0, duration: 0.32, ease: 'power2.inOut' }, 0)
    .to(state.publicSections, { opacity: 1, duration: 0.42, ease: 'power2.inOut' }, 0.06)
}

function unmountActive() {
  if (!active) return
  // Restore any hidden public sections cleanly before unmounting
  active.publicSections.forEach(sec => {
    sec.hidden = false
    sec.removeAttribute('aria-hidden')
    gsap.set(sec, { clearProps: 'opacity,transform' })
  })
  document.documentElement.classList.remove('abm-mode-stable')
  try {
    active.entryRoot.unmount()
  } catch {
    // Ignore
  }
  try {
    active.personalRoot.unmount()
  } catch {
    // Ignore
  }
  if (active.entryContainer.isConnected) active.entryContainer.remove()
  if (active.personalContainer.isConnected) active.personalContainer.remove()
  active = null
}

function syncMount() {
  if (!isAboutPath()) {
    unmountActive()
    return
  }

  const pageEl = document.querySelector<HTMLElement>('main#main > [data-page="true"]')
  if (!pageEl) {
    unmountActive()
    return
  }

  if (active && active.pageEl === pageEl && active.entryContainer.isConnected && active.personalContainer.isConnected) {
    return
  }

  unmountActive()
  ensureStylesheet()

  const heroSection = pageEl.querySelector<HTMLElement>('section[data-tone="ink"]')
  const heroWrap = heroSection?.querySelector<HTMLElement>('.wrap')
  if (!heroSection || !heroWrap) return

  // Collect all existing public sections + sibling timeline/skyline widgets WITHOUT modifying or unmounting them
  const publicSections = collectPublicTargets(pageEl)
  if (publicSections.length === 0) return

  // Place entry bar directly below the hero main introduction/content and before the next section
  const entryContainer = document.createElement('div')
  entryContainer.setAttribute('data-about-modes', 'entry-mount')
  heroWrap.appendChild(entryContainer)

  const personalContainer = document.createElement('div')
  personalContainer.setAttribute('data-about-modes', 'personal-mount')
  personalContainer.setAttribute('role', 'region')
  personalContainer.setAttribute('aria-label', 'Beyond the Screen personal mode')
  personalContainer.hidden = true
  personalContainer.setAttribute('aria-hidden', 'true')
  pageEl.appendChild(personalContainer)

  const entryRoot = createRoot(entryContainer)
  const personalRoot = createRoot(personalContainer)

  document.documentElement.classList.add('abm-mode-stable')

  active = {
    pageEl,
    entryContainer,
    personalContainer,
    entryRoot,
    personalRoot,
    publicSections,
    mode: 'public',
    transitioning: false,
    savedScrollY: 0
  }

  renderState(active)
}

function scheduleSync() {
  if (syncScheduled) return
  syncScheduled = true
  const run = () => {
    syncScheduled = false
    syncMount()
  }
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(run, { timeout: 350 })
  } else {
    globalThis.setTimeout(run, 120)
  }
}

function isNextHydrated(): boolean {
  const timeEl = document.querySelector<HTMLElement>('footer#contact span.tabular-nums')
  return Boolean(timeEl && timeEl.textContent && timeEl.textContent.trim().length > 1)
}

function initAfterHydration() {
  const startTime = performance.now()
  const start = () => {
    scheduleSync()
    if (!navObserver && document.body) {
      navObserver = new MutationObserver(() => {
        if (!isAboutPath()) {
          if (active) unmountActive()
          return
        }
        const currentPage = document.querySelector<HTMLElement>('main#main > [data-page="true"]')
        if (!currentPage || !active || active.pageEl !== currentPage || !active.entryContainer.isConnected) {
          scheduleSync()
        }
      })
      navObserver.observe(document.body, { childList: true, subtree: true })
    }
    window.addEventListener('popstate', scheduleSync, { passive: true })
  }

  const wait = () => {
    if (isNextHydrated() || performance.now() - startTime >= 1500) {
      window.requestAnimationFrame(start)
      return
    }
    globalThis.setTimeout(wait, 100)
  }

  globalThis.setTimeout(wait, 220)
}

if (document.readyState === 'complete') {
  initAfterHydration()
} else {
  window.addEventListener('load', initAfterHydration, { once: true })
}
