import React, { Component, useCallback, useEffect, useRef, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import CompanionRobot from '../components/ui/companion-robot'

const MESSAGES = [
  "Hey there! Welcome to Anjan's portfolio!",
  'Having a look around? Nice!',
  'Thanks for stopping by!',
  'Want to build something together?',
  "You've reached the contact section!"
] as const

interface ViewportConfig {
  robotSize: number
  speed: number
  minX: number
  maxX: number
  roamEnabled: boolean
}

function getViewportConfig(containerWidth: number): ViewportConfig {
  if (containerWidth >= 1024) {
    // Comparable in presence to the 300px-wide macro keypad above the footer
    const robotSize = 330
    const pad = 24
    const maxX = Math.max(pad, containerWidth - robotSize - pad)
    return { robotSize, speed: 34, minX: pad, maxX, roamEnabled: maxX > pad + 24 }
  }

  if (containerWidth >= 640) {
    const robotSize = 240
    const pad = 20
    const maxX = Math.max(pad, containerWidth - robotSize - pad)
    return { robotSize, speed: 24, minX: pad, maxX, roamEnabled: maxX > pad + 20 }
  }

  // Mobile: proportional size, gentle travel across available width without overlapping edges
  const robotSize = Math.min(168, Math.max(132, Math.round(containerWidth * 0.42)))
  const pad = 12
  const maxX = Math.max(pad, containerWidth - robotSize - pad)
  return { robotSize, speed: 15, minX: pad, maxX, roamEnabled: maxX > pad + 16 }
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

class WidgetErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

function FooterRobotApp({ container }: { container: HTMLElement }) {
  const [activated, setActivated] = useState(false)
  const [inView, setInView] = useState(false)
  const [tabVisible, setTabVisible] = useState(() => !document.hidden)
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [webglOk] = useState(hasWebGLSupport)

  const [config, setConfig] = useState<ViewportConfig>(() =>
    getViewportConfig(container.clientWidth || window.innerWidth)
  )
  const [x, setX] = useState<number>(() => {
    const initial = getViewportConfig(container.clientWidth || window.innerWidth)
    return Math.round((initial.minX + initial.maxX) * 0.65)
  })
  const [turn, setTurn] = useState<number>(-18)
  const [pinnedOpen, setPinnedOpen] = useState<boolean>(false)
  const [hovered, setHovered] = useState<boolean>(false)

  const [bubbleText, setBubbleText] = useState<string>('')
  const [bubbleVisible, setBubbleVisible] = useState<boolean>(false)

  const lastMessageIdx = useRef<number>(-1)
  const greetedRef = useRef<boolean>(false)
  const bubbleTimerRef = useRef<number | null>(null)
  const posRef = useRef<number>(x)
  const dirRef = useRef<1 | -1>(-1)
  const turnRef = useRef<number>(-18)
  const pauseUntilRef = useRef<number>(0)
  const nextPauseAtRef = useRef<number>(performance.now() + 8500)
  const pointerClientXRef = useRef<number | null>(null)
  const pointerActiveRef = useRef<boolean>(false)

  const showMessage = useCallback((forcedIndex?: number) => {
    if (bubbleTimerRef.current !== null) {
      window.clearTimeout(bubbleTimerRef.current)
    }

    let idx = forcedIndex
    if (idx === undefined) {
      do {
        idx = Math.floor(Math.random() * MESSAGES.length)
      } while (idx === lastMessageIdx.current && MESSAGES.length > 1)
    }

    lastMessageIdx.current = idx
    setBubbleText(MESSAGES[idx])
    setBubbleVisible(true)

    bubbleTimerRef.current = window.setTimeout(() => {
      setBubbleVisible(false)
      bubbleTimerRef.current = null
    }, 4200)
  }, [])

  // Track reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Track page visibility
  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  // Track fine-pointer horizontal position for gentle coordinated body following
  useEffect(() => {
    if (reducedMotion || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      pointerClientXRef.current = e.clientX
      pointerActiveRef.current = true
    }

    const onLeave = () => {
      pointerActiveRef.current = false
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [reducedMotion])

  // Lazy load when footer approaches viewport + pause when outside viewport
  useEffect(() => {
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActivated(true)
          nearObserver.disconnect()
        }
      },
      { rootMargin: '260px 0px' }
    )
    nearObserver.observe(container)

    const viewObserver = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
    })
    viewObserver.observe(container)

    return () => {
      nearObserver.disconnect()
      viewObserver.disconnect()
    }
  }, [container])

  // Initial greeting when footer first becomes visible
  useEffect(() => {
    if (!inView || greetedRef.current) return
    greetedRef.current = true
    const timer = window.setTimeout(() => showMessage(0), 850)
    return () => window.clearTimeout(timer)
  }, [inView, showMessage])

  // Occasional ambient message while visible
  useEffect(() => {
    if (!inView || reducedMotion) return
    const interval = window.setInterval(() => {
      if (!bubbleVisible && !pinnedOpen && !hovered) {
        showMessage()
      }
    }, 22000)
    return () => window.clearInterval(interval)
  }, [inView, reducedMotion, bubbleVisible, pinnedOpen, hovered, showMessage])

  // Measure actual footer dimensions for responsive bounds
  useEffect(() => {
    const updateBounds = () => {
      const next = getViewportConfig(container.clientWidth || window.innerWidth)
      setConfig(next)
      const clamped = Math.min(next.maxX, Math.max(next.minX, posRef.current))
      posRef.current = clamped
      setX(clamped)
    }

    updateBounds()
    const ro = new ResizeObserver(updateBounds)
    ro.observe(container)
    return () => ro.disconnect()
  }, [container])

  // Single coordinated movement loop: autonomous footer roaming + gentle cursor bias + hover/open pause
  useEffect(() => {
    if (!activated || !inView || !tabVisible || reducedMotion || !config.roamEnabled) {
      return
    }

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      let targetTurn = turnRef.current

      if (hovered || pinnedOpen) {
        // Face forward cleanly while the visitor inspects the open visor
        targetTurn = 0
      } else if (now < pauseUntilRef.current) {
        targetTurn = 0
      } else if (now >= nextPauseAtRef.current) {
        pauseUntilRef.current = now + 2400 + Math.random() * 1800
        nextPauseAtRef.current = pauseUntilRef.current + 8000 + Math.random() * 4500
        targetTurn = 0
      } else {
        // Subtle cursor bias when pointer is active and far enough from robot center
        let effectiveDir: 1 | -1 = dirRef.current
        let speedScale = 1

        if (pointerActiveRef.current && pointerClientXRef.current !== null) {
          const rect = container.getBoundingClientRect()
          const targetCenter = pointerClientXRef.current - rect.left - config.robotSize / 2
          const diff = targetCenter - posRef.current
          if (Math.abs(diff) > 48) {
            effectiveDir = diff > 0 ? 1 : -1
            dirRef.current = effectiveDir
            speedScale = Math.min(1.15, 0.65 + Math.abs(diff) / 400)
          } else {
            // Near cursor: slow down gently and face visitor
            speedScale = 0.25
          }
        }

        let nextX = posRef.current + effectiveDir * config.speed * speedScale * dt
        if (nextX >= config.maxX) {
          nextX = config.maxX
          dirRef.current = -1
          pauseUntilRef.current = now + 1100
        } else if (nextX <= config.minX) {
          nextX = config.minX
          dirRef.current = 1
          pauseUntilRef.current = now + 1100
        }

        posRef.current = nextX
        setX(nextX)
        targetTurn = speedScale < 0.4 ? 0 : effectiveDir > 0 ? 18 : -18
      }

      // Smoothly interpolate body turn angle so boundary reversals never snap
      const alpha = 1 - Math.exp(-dt * 4.5)
      const nextTurn = turnRef.current + (targetTurn - turnRef.current) * alpha
      if (Math.abs(nextTurn - turnRef.current) > 0.05) {
        turnRef.current = nextTurn
        setTurn(Math.round(nextTurn * 10) / 10)
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [activated, inView, tabVisible, reducedMotion, config, hovered, pinnedOpen, container])

  // Cleanup bubble timer on unmount
  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current !== null) {
        window.clearTimeout(bubbleTimerRef.current)
      }
    }
  }, [])

  const handleOpenChange = useCallback(
    (nextOpen: boolean) => {
      setPinnedOpen(nextOpen)
      if (nextOpen) {
        showMessage()
      }
    },
    [showMessage]
  )

  const handlePointerEnter = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return
    setHovered(true)
  }, [])

  const handlePointerLeave = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return
    setHovered(false)
  }, [])

  if (!activated) return null

  return (
    <div
      className="footer-robot-carrier"
      style={{
        width: `${config.robotSize}px`,
        transform: `translate3d(${Math.round(x)}px, 0, 0)`
      }}
    >
      <div
        className="footer-robot-bubble"
        data-visible={bubbleVisible ? 'true' : 'false'}
        role="status"
        aria-live="polite"
      >
        {bubbleText}
      </div>

      <div
        className="footer-robot-hit"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        {webglOk ? (
          <WidgetErrorBoundary>
            <CompanionRobot
              screenTitle="ANJAN'S ROBOT"
              screenTagline="PORTFOLIO COMPANION"
              size={config.robotSize}
              turn={turn}
              openOn="hover"
              defaultOpen={false}
              onOpenChange={handleOpenChange}
              followPointer={!reducedMotion}
              headFollow={24}
              waveEvery={9}
              blinkEvery={5.2}
              reducedMotion={reducedMotion}
              label="Anjan's companion robot"
            />
          </WidgetErrorBoundary>
        ) : (
          <div className="footer-robot-fallback" aria-label="Anjan's Robot">
            <span>ANJAN&apos;S ROBOT</span>
          </div>
        )}
      </div>
    </div>
  )
}

interface ActiveMount {
  footer: HTMLElement
  layer: HTMLDivElement
  root: Root
}

let activeMount: ActiveMount | null = null
let navObserver: MutationObserver | null = null
let mountScheduled = false

function unmountActive() {
  if (!activeMount) return
  try {
    activeMount.root.unmount()
  } catch {
    // Ignore unmount errors if DOM already detached
  }
  if (activeMount.layer.isConnected) {
    activeMount.layer.remove()
  }
  activeMount = null
}

function ensureRobotStylesheet() {
  if (!document.head) return
  if (document.querySelector('link[data-robot-css="1"]')) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = '/robot/footer-robot.css'
  link.setAttribute('data-robot-css', '1')
  document.head.appendChild(link)
}

function tryMount() {
  ensureRobotStylesheet()
  const footer = document.querySelector<HTMLElement>('footer#contact')
  if (!footer) {
    unmountActive()
    return
  }

  if (activeMount && activeMount.footer === footer && activeMount.layer.isConnected) {
    return
  }

  unmountActive()

  const host = footer.querySelector<HTMLElement>('.footer-field') || footer
  const existing = host.querySelector<HTMLDivElement>('#footer-robot-layer')
  if (existing) existing.remove()

  const layer = document.createElement('div')
  layer.id = 'footer-robot-layer'
  host.appendChild(layer)

  try {
    const root = createRoot(layer)
    activeMount = { footer, layer, root }
    root.render(<FooterRobotApp container={host} />)
  } catch {
    layer.remove()
    activeMount = null
  }
}

function scheduleMount() {
  if (mountScheduled) return
  mountScheduled = true
  const run = () => {
    mountScheduled = false
    tryMount()
  }
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(run, { timeout: 400 })
  } else {
    globalThis.setTimeout(run, 150)
  }
}

function initAfterHydration() {
  // Wait an extra frame + idle tick after window.load so async Next.js hydration chunks finish first
  window.requestAnimationFrame(() => {
    globalThis.setTimeout(() => {
      scheduleMount()
      if (!navObserver && document.body) {
        navObserver = new MutationObserver(() => {
          const currentFooter = document.querySelector<HTMLElement>('footer#contact')
          if (!currentFooter || !activeMount || activeMount.footer !== currentFooter || !activeMount.layer.isConnected) {
            scheduleMount()
          }
        })
        navObserver.observe(document.body, { childList: true, subtree: true })
      }
    }, 250)
  })
}

if (document.readyState === 'complete') {
  initAfterHydration()
} else {
  window.addEventListener('load', initAfterHydration, { once: true })
}
