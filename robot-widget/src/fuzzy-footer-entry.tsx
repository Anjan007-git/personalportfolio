import React from 'react'
import { createRoot, type Root } from 'react-dom/client'
import FuzzyCritterFooter, {
  type Critter,
  type FooterColumn,
  type FooterLink,
} from '../../cloned_site/fuzzy-critter-footer'

/**
 * Fuzzy Critter Footer — portfolio integration entry.
 *
 * Strategy: the existing site ships a static <footer id="contact"> shell that
 * the protected widgets anchor on:
 *   - robot  appends #footer-robot-layer           inside footer#contact
 *   - gadget appends #retro-pocket-gadget-mount   inside footer#contact
 *
 * So we never replace the <footer id="contact"> element itself. We only clear
 * its non-protected inner content and mount the Fuzzy Critter Footer inside it.
 * The fuzzy root is rendered as a <div class="fcf-root"> (not a <footer>) to
 * avoid invalid nesting.
 */

const THEME_CSS = `
footer#contact {
  --color-background: var(--color-paper);
  --color-foreground: var(--color-ink);
  --color-border: color-mix(in srgb, var(--color-ink) 14%, transparent);
  --color-muted-foreground: color-mix(in srgb, var(--color-ink) 62%, transparent);
  --color-primary: var(--color-ember);
}
footer#contact .fcf-host {
  position: relative;
  z-index: 2;
  width: 100%;
}
`

const CRITTERS: Critter[] = [
  { shape: 'cloud', colors: ['#f0bc14', '#ffdc64'], eyes: 'dashes', size: 1.08 },
  { shape: 'flower', colors: ['#e26a9d', '#ffbdd9'], eyes: 'short', size: 0.86 },
  { shape: 'cube', colors: ['#2e7ed6', '#b3e0ff'], eyes: 'pills', size: 1.22 },
  { shape: 'triangle', colors: ['#fc3b2f', '#ffa89c'], eyes: 'short', size: 1.05 },
  { shape: 'bean', colors: ['#32b763', '#baf3ca'], eyes: 'big', size: 0.96 },
  { shape: 'puff', colors: ['#a88cf0', '#e6dcff'], eyes: 'pills', size: 0.95 },
]

const COLUMNS: FooterColumn[] = [
  {
    title: 'Explore',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Experience', href: '/about#experience' },
      { label: 'Projects', href: '/work' },
      { label: 'Skills', href: '/about#capabilities' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Contact', href: '/contact' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/anjanprajapati' },
      { label: 'GitHub', href: 'https://github.com/Anjan007-git' },
      { label: 'X', href: 'https://x.com/AnjanXPrajapati' },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'Resume', href: '/anjan_prajapatiCV.pdf' },
      { label: 'Portfolio', href: '/work' },
    ],
  },
]

const LEGAL: FooterLink[] = [{ label: 'Code by Anjan', href: '/' }]
const COPYRIGHT = 'Anjan Prajapati ©'
const TAGLINE = 'AI engineer & builder crafting thoughtful products with a craft-first mindset.'
const NAME = 'Anjan Prajapati'
const WORDMARK = 'Anjan Prajapati'

let mountRoot: Root | null = null
let mountedFooter: HTMLElement | null = null
let observer: ResizeObserver | null = null

function ensureThemeStyles() {
  if (document.getElementById('fcf-theme') || document.head.querySelector('#fcf-theme')) return
  const style = document.createElement('style')
  style.id = 'fcf-theme'
  style.textContent = THEME_CSS
  document.head.appendChild(style)
}

function getProtected() {
  const footer = document.querySelector<HTMLElement>('footer#contact')
  if (!footer || footer.dataset.fuzzy === 'true') return null
  return footer
}

function mountFuzzy() {
  const footer = getProtected()
  if (!footer) return

  ensureThemeStyles()

  // Preserve the protected widget mounts and decorative layers (wave/shade).
  const protectedNodes: ChildNode[] = []
  Array.from(footer.childNodes).forEach((node) => {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement
      if (el.id === 'footer-robot-layer' || el.id === 'retro-pocket-gadget-mount') {
        protectedNodes.push(node)
        return
      }
      if (el.classList.contains('footer-wave') || el.classList.contains('footer-shade')) {
        protectedNodes.push(node)
        return
      }
    }
    node.remove()
  })

  footer.dataset.fuzzy = 'true'
  footer.classList.add('tone-paper')

  const host = document.createElement('div')
  host.className = 'fcf-host'
  footer.appendChild(host)

  const root = createRoot(host)
  mountRoot = root
  mountedFooter = footer

  root.render(
    <FuzzyCritterFooter
      wordmark={WORDMARK}
      name={NAME}
      tagline={TAGLINE}
      columns={COLUMNS}
      legal={LEGAL}
      copyright={COPYRIGHT}
      critters={CRITTERS}
      gravity={1800}
      bounce={0.46}
      wind={0.9}
      density={1}
      sound={false}
      curve={true}
      idleHops={true}
      dropLabel=""
      className="fcf-embedded"
    />,
  )

  // Re-attach protected nodes above the fuzzy content (they are absolute overlays).
  protectedNodes.forEach((node) => footer.appendChild(node))
}

let gateObserver: MutationObserver | null = null
let booted = false

function isHomePath(): boolean {
  const p = window.location.pathname
  return p === '/' || p === '/index.html'
}

function isHomeCommitted(): boolean {
  const st = document.getElementById('statement')
  return Boolean(st && st.hasAttribute('data-portal'))
}

function disconnectGate() {
  if (gateObserver) {
    gateObserver.disconnect()
    gateObserver = null
  }
}

function startFuzzyOnce() {
  if (booted) return
  booted = true
  disconnectGate()
  mountFuzzy()
}

function waitForFooter() {
  const footer = document.querySelector<HTMLElement>('footer#contact')
  if (footer && !footer.dataset.fuzzy) {
    startFuzzyOnce()
    return
  }
  if (!booted) setTimeout(waitForFooter, 120)
}

function boot() {
  if (booted) return
  if (isHomePath()) {
    // Wait strictly for #statement[data-portal] (no timeout bypass) so React
    // finishes hydrating footer#contact before we modify its child nodes.
    if (isHomeCommitted()) {
      window.setTimeout(startFuzzyOnce, 0)
      return
    }
    if (window.MutationObserver && !gateObserver) {
      const st = document.getElementById('statement')
      gateObserver = new MutationObserver(() => {
        if (isHomeCommitted()) {
          window.setTimeout(startFuzzyOnce, 0)
        }
      })
      gateObserver.observe(st || document.documentElement, {
        attributes: true,
        attributeFilter: ['data-portal'],
        subtree: !st,
      })
    }
    return
  }
  // Non-homepage routes preserve the existing deferred behavior.
  setTimeout(waitForFooter, 350)
}

if (typeof window !== 'undefined') {
  if (document.readyState === 'complete') {
    boot()
  } else {
    window.addEventListener('load', boot, { once: true })
  }
}
