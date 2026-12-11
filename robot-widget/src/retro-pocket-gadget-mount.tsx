import React, { Component, useCallback, useEffect, useRef, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import {
  Pager3DCanvas,
  type CableAnimPhase,
  type PagerHardwareAction,
} from '../components/ui/retro-pager/Pager3DCanvas'
import { PAGER_CONTACT_CONFIG, type ScreenPhase } from '../components/ui/retro-pager/pager-config'

const GADGET_CSS = `
#retro-pocket-gadget-mount {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  border: none;
  overflow: hidden;
  pointer-events: none;
  z-index: 10;
  display: block;
}
#retro-pocket-gadget-mount .retro-pocket-gadget-stage {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  border: none;
  pointer-events: none;
}
#retro-pocket-gadget-mount .retro-pocket-gadget-stage canvas,
#retro-pocket-gadget-mount .retro-pocket-gadget-stage .pager-3d-viewport {
  pointer-events: auto;
}
#retro-pocket-gadget-mount .unplug-cable-btn {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 28px;
  z-index: 20;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 20px;
  border-radius: 9999px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 13.5px;
  font-weight: 500;
  letter-spacing: -0.011em;
  color: #f4f4f6;
  background: rgba(24, 24, 28, 0.42);
  border: 1.5px solid rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 6px 22px -6px rgba(0, 0, 0, 0.45), 0 1px 0 0 rgba(255, 255, 255, 0.14) inset;
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.15s ease;
}
#retro-pocket-gadget-mount .unplug-cable-btn:hover {
  background: rgba(24, 24, 28, 0.62);
  border-color: rgba(255, 255, 255, 0.34);
}
#retro-pocket-gadget-mount .unplug-cable-btn:active {
  transform: translateX(-50%) scale(0.97);
}
#retro-pocket-gadget-mount .unplug-cable-btn .plug-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ff5a1f;
  box-shadow: 0 0 8px rgba(255, 90, 31, 0.8);
}
@media (max-width: 1023px) {
  #retro-pocket-gadget-mount .retro-pocket-gadget-stage {
    width: 100%;
    height: 100%;
  }
}
@media (max-width: 639px) {
  #retro-pocket-gadget-mount {
    padding: 0;
  }
  #retro-pocket-gadget-mount .retro-pocket-gadget-stage {
    width: 100%;
    height: 100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  #retro-pocket-gadget-mount .retro-pocket-gadget-stage {
    height: 100%;
  }
}
`

class GadgetErrorBoundary extends Component<{ children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    return this.state.hasError ? null : this.props.children
  }
}

const SCREEN_CYCLE: ScreenPhase[] = ['contact', 'logo']

const SOCIAL_BUTTON_URLS: Partial<Record<PagerHardwareAction, string>> = {
  'btn1-instagram': PAGER_CONTACT_CONFIG.socials.instagram,
  'btn2-linkedin': PAGER_CONTACT_CONFIG.socials.linkedin,
  'btn3-github': PAGER_CONTACT_CONFIG.socials.github,
}

/**
 * Just the original 3D pager gadget with its original interaction logic
 * (power-on boot sequence, plug/dial/jog interaction and social actions).
 * No external dock, heading or section chrome — only the 3D canvas.
 */
function RetroGadgetStage() {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const timersRef = useRef<number[]>([])
  const hasEnteredRef = useRef(false)
  const reducedMotionRef = useRef(false)

  const [screenPhase, setScreenPhase] = useState<ScreenPhase>('blank')
  const [cablePhase, setCablePhase] = useState<CableAnimPhase>('hidden')
  const [reducedMotion, setReducedMotion] = useState(false)
  const [inViewport, setInViewport] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      reducedMotionRef.current = mq.matches
      setReducedMotion(mq.matches)
    }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id)
    timersRef.current = []
  }, [])

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timersRef.current.push(id)
    return id
  }, [])

  const startFloatingStandby = useCallback(() => {
    clearAllTimers()
    setScreenPhase('blank')
    setCablePhase('hidden')
  }, [clearAllTimers])

  const runConnectAndBootSequence = useCallback(() => {
    clearAllTimers()

    if (reducedMotionRef.current) {
      setCablePhase('seated')
      setScreenPhase('contact')
      return
    }

    setCablePhase('approaching')
    setScreenPhase('blank')

    scheduleTimer(() => {
      setCablePhase('paused')
    }, 720)

    scheduleTimer(() => {
      setCablePhase('inserting')
    }, 1040)

    scheduleTimer(() => {
      setCablePhase('seated')
    }, 1340)

    scheduleTimer(() => {
      setScreenPhase('particles')
    }, 1420)

    scheduleTimer(() => {
      setScreenPhase('scanline')
    }, 1980)

    scheduleTimer(() => {
      setScreenPhase('orb')
    }, 2560)

    scheduleTimer(() => {
      setScreenPhase('logo')
    }, 3160)

    scheduleTimer(() => {
      setScreenPhase('contact')
    }, 4020)
  }, [clearAllTimers, scheduleTimer])

  const handleToggleCable = useCallback(() => {
    const isPluggedOrBusy =
      cablePhase === 'seated' ||
      cablePhase === 'inserting' ||
      cablePhase === 'approaching' ||
      cablePhase === 'paused'

    if (isPluggedOrBusy) {
      clearAllTimers()
      setCablePhase('detaching')
      scheduleTimer(() => {
        setCablePhase('hidden')
        setScreenPhase('blank')
      }, 440)
    } else {
      runConnectAndBootSequence()
    }
  }, [cablePhase, clearAllTimers, runConnectAndBootSequence, scheduleTimer])

  const mailtoHref = `mailto:${PAGER_CONTACT_CONFIG.email}?subject=${encodeURIComponent(
    PAGER_CONTACT_CONFIG.emailSubject
  )}&body=${encodeURIComponent(PAGER_CONTACT_CONFIG.emailBody)}`

  const handleHardwareAction = useCallback(
    (action: PagerHardwareAction) => {
      const socialUrl = SOCIAL_BUTTON_URLS[action]
      if (socialUrl) {
        window.open(socialUrl, '_blank', 'noopener,noreferrer')
        return
      }
      if (action === 'side1-plug') {
        handleToggleCable()
        return
      }
      if (action === 'dial-click' || action === 'side2-replay') {
        runConnectAndBootSequence()
        return
      }
      if (action === 'screen-email') {
        window.location.href = mailtoHref
        return
      }
      if (action === 'screen-call') {
        if (PAGER_CONTACT_CONFIG.phone) {
          window.location.href = `tel:${PAGER_CONTACT_CONFIG.phone}`
        }
        return
      }
      if (cablePhase !== 'seated') return
      if (action === 'jog-spin') {
        clearAllTimers()
        setScreenPhase((curr) => {
          const idx = SCREEN_CYCLE.indexOf(curr)
          return SCREEN_CYCLE[(idx + 1) % SCREEN_CYCLE.length]
        })
      }
    },
    [cablePhase, clearAllTimers, handleToggleCable, mailtoHref, runConnectAndBootSequence]
  )

  useEffect(() => {
    const el = hostRef.current
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInViewport(entry.isIntersecting)
          if (entry.isIntersecting && !hasEnteredRef.current) {
            hasEnteredRef.current = true
            startFloatingStandby()
          }
        }
      },
      { threshold: [0, 0.2] }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clearAllTimers()
    }
  }, [clearAllTimers, startFloatingStandby])

  return (
    <div
      ref={hostRef}
      className="retro-pocket-gadget-stage"
      aria-label="Interactive 3D retro pocket gadget"
    >
      <Pager3DCanvas
        screenPhase={screenPhase}
        cablePhase={cablePhase}
        reducedMotion={reducedMotion}
        inViewport={inViewport}
        onHardwareAction={handleHardwareAction}
      />
      <button
        type="button"
        className="unplug-cable-btn"
        onClick={handleToggleCable}
        aria-label={
          cablePhase === 'seated'
            ? 'Unplug cable'
            : cablePhase === 'hidden' || cablePhase === 'detaching'
              ? 'Plug in cable'
              : 'Connecting…'
        }
      >
        <span className="plug-dot" />
        <span>
          {cablePhase === 'seated'
            ? 'Unplug cable'
            : cablePhase === 'hidden' || cablePhase === 'detaching'
              ? 'Plug in'
              : 'Connecting…'}
        </span>
      </button>
    </div>
  )
}

interface ActiveGadgetMount {
  footer: HTMLElement
  container: HTMLDivElement
  root: Root
}

let activeGadget: ActiveGadgetMount | null = null
let navObserver: MutationObserver | null = null
let syncScheduled = false

function isHomePath(): boolean {
  const p = window.location.pathname
  return p === '/' || p === '/index.html'
}

function ensureGadgetStylesheet() {
  if (!document.head) return
  if (document.querySelector('style[data-gadget-css="1"]')) return
  const style = document.createElement('style')
  style.setAttribute('data-gadget-css', '1')
  style.textContent = GADGET_CSS
  document.head.appendChild(style)
}

function unmountGadget() {
  if (!activeGadget) return
  try {
    activeGadget.root.unmount()
  } catch {
    // Ignore if already detached
  }
  if (activeGadget.container.isConnected) {
    activeGadget.container.remove()
  }
  activeGadget = null
}

function syncGadgetMount() {
  if (!isHomePath()) {
    unmountGadget()
    return
  }

  const footer = document.querySelector<HTMLElement>('footer#contact')
  if (!footer) {
    unmountGadget()
    return
  }

  // Ensure the gadget is the actual last visual element of the footer.
  if (
    activeGadget &&
    activeGadget.footer === footer &&
    activeGadget.container.isConnected &&
    activeGadget.container.nextElementSibling === null &&
    activeGadget.container.parentElement === footer
  ) {
    return
  }

  unmountGadget()
  ensureGadgetStylesheet()

  const existing = document.getElementById('retro-pocket-gadget-mount')
  if (existing) existing.remove()

  const container = document.createElement('div')
  container.id = 'retro-pocket-gadget-mount'
  footer.appendChild(container)

  try {
    const root = createRoot(container)
    activeGadget = { footer, container, root }
    root.render(
      <GadgetErrorBoundary>
        <RetroGadgetStage />
      </GadgetErrorBoundary>
    )
  } catch {
    container.remove()
    activeGadget = null
  }
}

function scheduleSync() {
  if (syncScheduled) return
  syncScheduled = true
  const run = () => {
    syncScheduled = false
    syncGadgetMount()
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
        scheduleSync()
      })
      navObserver.observe(document.body, { childList: true, subtree: true })
    }
    window.addEventListener('popstate', scheduleSync, { passive: true })
  }

  const waitForHydration = () => {
    if (isNextHydrated() || performance.now() - startTime >= 1500) {
      window.requestAnimationFrame(start)
      return
    }
    globalThis.setTimeout(waitForHydration, 100)
  }

  globalThis.setTimeout(waitForHydration, 220)
}

if (document.readyState === 'complete') {
  initAfterHydration()
} else {
  window.addEventListener('load', initAfterHydration, { once: true })
}
