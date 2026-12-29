import React, { Component, useCallback, useEffect, useRef, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import CompanionRobot from '../components/ui/companion-robot'

const GREETING_MESSAGE = 'Hey there'

interface MovementBounds {
  hostLeft: number
  robotSize: number
  robotHeight: number
  speed: number
  minX: number
  maxX: number
  minY: number
  maxY: number
  defaultY: number
  roamEnabled: boolean
}

function measureFooterBounds(host: HTMLElement): MovementBounds {
  const hostRect = host.getBoundingClientRect()
  const width = hostRect.width || window.innerWidth
  const height = hostRect.height || 700

  // Proportional sizing referenced to the 15em macro keypad above Contact:
  // Desktop ~300px, Tablet ~248px, Mobile ~200-214px (keypad is 210px on mobile)
  let robotSize: number
  let speed: number
  let sidePad: number

  if (width >= 1024) {
    robotSize = 300
    speed = 34
    sidePad = 28
  } else if (width >= 640) {
    robotSize = 248
    speed = 24
    sidePad = 20
  } else {
    robotSize = Math.min(216, Math.max(196, Math.round(width * 0.55)))
    speed = 16
    sidePad = 12
  }

  let robotHeight = Math.round(robotSize * 1.25)

  // Measure actual footer navigation/local-time row and lower copyright/mark boundaries
  const navRow = host.querySelector<HTMLElement>('nav[aria-label="Footer"]')?.parentElement
  const bottomBar = host.querySelector<HTMLElement>('.order-4')
  const footerMark = host.querySelector<HTMLElement>('.footer-mark')

  const navBottom = navRow
    ? navRow.getBoundingClientRect().bottom - hostRect.top
    : Math.min(200, height * 0.28)

  const bottomBarTop = bottomBar
    ? bottomBar.getBoundingClientRect().top - hostRect.top
    : height - 56

  const markTop = footerMark
    ? footerMark.getBoundingClientRect().top - hostRect.top
    : bottomBarTop

  // Empty middle band: starts cleanly below nav/local-time, ends above the bottom copyright bar
  const safeTop = Math.max(16, Math.round(navBottom + 12))
  const safeBottomEdge = Math.max(safeTop + 120, Math.round(bottomBarTop - 10))
  const availableBandHeight = safeBottomEdge - safeTop

  // Ensure the robot never exceeds the available empty vertical band
  if (robotHeight > availableBandHeight) {
    robotHeight = Math.max(140, availableBandHeight)
    robotSize = Math.round(robotHeight * 0.8)
  }

  const minX = sidePad
  const maxX = Math.max(minX, Math.round(width - robotSize - sidePad))
  const minY = safeTop
  const maxY = Math.max(minY, Math.round(safeBottomEdge - robotHeight))

  // Default resting Y: vertically centered in the open space between navRow and lower mark/bar
  const visualLowerTop = Math.max(safeTop + robotHeight, Math.min(safeBottomEdge, markTop + 40))
  const centeredY = Math.round((safeTop + visualLowerTop - robotHeight) / 2)
  const defaultY = Math.min(maxY, Math.max(minY, centeredY))

  return {
    hostLeft: hostRect.left,
    robotSize,
    robotHeight,
    speed,
    minX,
    maxX,
    minY,
    maxY,
    defaultY,
    roamEnabled: maxX > minX + 20
  }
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

  const [bounds, setBounds] = useState<MovementBounds>(() => measureFooterBounds(container))
  const [turn, setTurn] = useState<number>(-18)
  const [pinnedOpen, setPinnedOpen] = useState<boolean>(false)
  const [hovered, setHovered] = useState<boolean>(false)
  const [dragging, setDragging] = useState<boolean>(false)
  const [bubbleVisible, setBubbleVisible] = useState<boolean>(false)

  const carrierRef = useRef<HTMLDivElement>(null)
  const boundsRef = useRef<MovementBounds>(bounds)
  const posRef = useRef<{ x: number; y: number }>({
    x: Math.round((bounds.minX + bounds.maxX) * 0.62),
    y: bounds.defaultY
  })
  const dirRef = useRef<1 | -1>(-1)
  const discreteTurnRef = useRef<number>(-18)
  const pauseUntilRef = useRef<number>(0)
  const nextPauseAtRef = useRef<number>(performance.now() + 8500)
  const pointerClientXRef = useRef<number | null>(null)
  const pointerActiveRef = useRef<boolean>(false)

  const greetedRef = useRef<boolean>(false)
  const bubbleTimerRef = useRef<number | null>(null)

  // Dragging state stored in refs to avoid any per-frame React re-renders
  const dragRef = useRef<{
    active: boolean
    pointerId: number | null
    startClientX: number
    startClientY: number
    startPosX: number
    startPosY: number
    moved: boolean
    suppressNextClick: boolean
  }>({
    active: false,
    pointerId: null,
    startClientX: 0,
    startClientY: 0,
    startPosX: 0,
    startPosY: 0,
    moved: false,
    suppressNextClick: false
  })

  const applyTransform = useCallback((x: number, y: number) => {
    if (carrierRef.current) {
      carrierRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
    }
  }, [])

  const setDiscreteTurn = useCallback((nextTurn: number) => {
    if (discreteTurnRef.current !== nextTurn) {
      discreteTurnRef.current = nextTurn
      setTurn(nextTurn)
    }
  }, [])

  const showGreeting = useCallback(() => {
    if (bubbleTimerRef.current !== null) {
      window.clearTimeout(bubbleTimerRef.current)
    }
    setBubbleVisible(true)
    bubbleTimerRef.current = window.setTimeout(() => {
      setBubbleVisible(false)
      bubbleTimerRef.current = null
    }, 3800)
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
    const timer = window.setTimeout(showGreeting, 850)
    return () => window.clearTimeout(timer)
  }, [inView, showGreeting])

  // Recalculate movement boundaries dynamically on footer resize / orientation change
  useEffect(() => {
    const updateBounds = () => {
      const next = measureFooterBounds(container)
      const prev = boundsRef.current
      boundsRef.current = next
      setBounds(next)

      const clampedX = Math.min(next.maxX, Math.max(next.minX, posRef.current.x))
      // Keep user's relative vertical placement if dragged, or recenter if bounds shifted significantly
      const clampedY =
        Math.abs(prev.defaultY - posRef.current.y) < 4
          ? next.defaultY
          : Math.min(next.maxY, Math.max(next.minY, posRef.current.y))

      posRef.current = { x: clampedX, y: clampedY }
      applyTransform(clampedX, clampedY)
    }

    updateBounds()
    const ro = new ResizeObserver(updateBounds)
    ro.observe(container)
    window.addEventListener('orientationchange', updateBounds, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('orientationchange', updateBounds)
    }
  }, [container, applyTransform])

  // Apply initial transform once activated and carrierRef mounts
  useEffect(() => {
    if (activated) {
      applyTransform(posRef.current.x, posRef.current.y)
    }
  }, [activated, applyTransform])

  // Single coordinated, zero-re-render movement loop (delta-time based)
  useEffect(() => {
    if (!activated || !inView || !tabVisible || reducedMotion || !bounds.roamEnabled || dragging) {
      return
    }

    let rafId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const b = boundsRef.current

      if (hovered || pinnedOpen) {
        setDiscreteTurn(0)
      } else if (now < pauseUntilRef.current) {
        setDiscreteTurn(0)
      } else if (now >= nextPauseAtRef.current) {
        pauseUntilRef.current = now + 2400 + Math.random() * 1600
        nextPauseAtRef.current = pauseUntilRef.current + 8000 + Math.random() * 4500
        setDiscreteTurn(0)
      } else {
        let effectiveDir: 1 | -1 = dirRef.current
        let speedScale = 1

        if (pointerActiveRef.current && pointerClientXRef.current !== null) {
          const targetX = pointerClientXRef.current - b.hostLeft - b.robotSize / 2
          const diff = targetX - posRef.current.x
          if (Math.abs(diff) > 56) {
            effectiveDir = diff > 0 ? 1 : -1
            dirRef.current = effectiveDir
            speedScale = Math.min(1.15, 0.65 + Math.abs(diff) / 420)
          } else {
            speedScale = 0.22
          }
        }

        let nextX = posRef.current.x + effectiveDir * b.speed * speedScale * dt
        if (nextX >= b.maxX) {
          nextX = b.maxX
          dirRef.current = -1
          pauseUntilRef.current = now + 1000
        } else if (nextX <= b.minX) {
          nextX = b.minX
          dirRef.current = 1
          pauseUntilRef.current = now + 1000
        }

        posRef.current.x = nextX
        applyTransform(nextX, posRef.current.y)
        setDiscreteTurn(speedScale < 0.35 ? 0 : effectiveDir > 0 ? 18 : -18)
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [activated, inView, tabVisible, reducedMotion, bounds.roamEnabled, dragging, hovered, pinnedOpen, container, applyTransform, setDiscreteTurn])

  // Cleanup bubble timer & window blur drag safety
  useEffect(() => {
    const cancelDrag = () => {
      if (dragRafRef.current) {
        window.cancelAnimationFrame(dragRafRef.current)
        dragRafRef.current = 0
      }
      if (!dragRef.current.active) return
      dragRef.current.active = false
      dragRef.current.pointerId = null
      setDragging(false)
    }
    window.addEventListener('blur', cancelDrag)
    return () => {
      window.removeEventListener('blur', cancelDrag)
      if (dragRafRef.current) {
        window.cancelAnimationFrame(dragRafRef.current)
        dragRafRef.current = 0
      }
      if (bubbleTimerRef.current !== null) {
        window.clearTimeout(bubbleTimerRef.current)
      }
    }
  }, [])

  // Unified Pointer Events dragging (mouse, touch, pen)
  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    const d = dragRef.current
    d.active = true
    d.pointerId = e.pointerId
    d.startClientX = e.clientX
    d.startClientY = e.clientY
    d.startPosX = posRef.current.x
    d.startPosY = posRef.current.y
    d.moved = false
    d.suppressNextClick = false
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Ignore if pointer capture is unsupported
    }
    setDragging(true)
    setDiscreteTurn(0)
  }, [setDiscreteTurn])

  const dragRafRef = useRef<number>(0)

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current
      if (!d.active || d.pointerId !== e.pointerId) return
      const dx = e.clientX - d.startClientX
      const dy = e.clientY - d.startClientY

      if (!d.moved && Math.hypot(dx, dy) >= 6) {
        d.moved = true
        d.suppressNextClick = true
      }

      if (d.moved) {
        const b = boundsRef.current
        const nextX = Math.min(b.maxX, Math.max(b.minX, d.startPosX + dx))
        const nextY = Math.min(b.maxY, Math.max(b.minY, d.startPosY + dy))
        posRef.current = { x: nextX, y: nextY }
        if (!dragRafRef.current) {
          dragRafRef.current = window.requestAnimationFrame(() => {
            dragRafRef.current = 0
            applyTransform(posRef.current.x, posRef.current.y)
          })
        }
      }
    },
    [applyTransform]
  )

  const endDrag = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current
    if (!d.active || d.pointerId !== e.pointerId) return
    d.active = false
    d.pointerId = null
    if (dragRafRef.current) {
      window.cancelAnimationFrame(dragRafRef.current)
      dragRafRef.current = 0
      applyTransform(posRef.current.x, posRef.current.y)
    }
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId)
      }
    } catch {
      // Ignore release errors
    }
    setDragging(false)
    // Pause briefly at the dropped position before resuming autonomous roaming
    pauseUntilRef.current = performance.now() + 900
  }, [])

  const handleRobotClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (dragRef.current.suppressNextClick) {
      dragRef.current.suppressNextClick = false
      e.preventDefault()
      e.stopPropagation()
    }
  }, [])

  const handleOpenChange = useCallback(
    (nextOpen: boolean) => {
      if (dragRef.current.suppressNextClick) return
      setPinnedOpen(nextOpen)
      if (nextOpen) {
        showGreeting()
      }
    },
    [showGreeting]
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
      ref={carrierRef}
      className="footer-robot-carrier"
      style={{
        top: 0,
        left: 0,
        width: `${bounds.robotSize}px`
      }}
    >
      <div
        className="footer-robot-bubble"
        data-visible={bubbleVisible ? 'true' : 'false'}
        role="status"
        aria-live="polite"
      >
        {GREETING_MESSAGE}
      </div>

      <div
        className="footer-robot-hit"
        data-dragging={dragging ? 'true' : 'false'}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {webglOk ? (
          <WidgetErrorBoundary>
            <CompanionRobot
              screenTitle="ANJAN'S ROBOT"
              screenTagline="PORTFOLIO COMPANION"
              size={bounds.robotSize}
              turn={turn}
              openOn="hover"
              defaultOpen={false}
              onClick={handleRobotClick}
              onOpenChange={handleOpenChange}
              followPointer={!reducedMotion && !dragging}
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
  link.href = '/robot/footer-robot.css?v=5'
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

let homeGateObserver: MutationObserver | null = null
let robotLifecycleStarted = false

function isHomePath(): boolean {
  const p = window.location.pathname
  return p === '/' || p === '/index.html'
}

function isHomeCommitted(): boolean {
  const st = document.getElementById('statement')
  return Boolean(st && st.hasAttribute('data-portal'))
}

function isNextHydrated(): boolean {
  if (isHomePath()) {
    return isHomeCommitted()
  }
  const timeEl = document.querySelector<HTMLElement>('footer#contact span.tabular-nums')
  if (timeEl && timeEl.textContent && timeEl.textContent.trim().length > 1) {
    return true
  }
  return false
}

function disconnectHomeGate() {
  if (homeGateObserver) {
    homeGateObserver.disconnect()
    homeGateObserver = null
  }
}

function initAfterHydration() {
  const startObserver = () => {
    if (robotLifecycleStarted) return
    robotLifecycleStarted = true
    disconnectHomeGate()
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
  }

  if (isHomePath()) {
    // Wait strictly for #statement[data-portal] (no timeout bypass) on homepage.
    if (isHomeCommitted()) {
      window.requestAnimationFrame(startObserver)
      return
    }
    if (window.MutationObserver && !homeGateObserver) {
      const st = document.getElementById('statement')
      homeGateObserver = new MutationObserver(() => {
        if (isHomeCommitted()) {
          window.requestAnimationFrame(startObserver)
        }
      })
      homeGateObserver.observe(st || document.documentElement, {
        attributes: true,
        attributeFilter: ['data-portal'],
        subtree: !st
      })
    }
    return
  }

  // Non-homepage routes preserve the existing hydration poll behavior.
  const startTime = performance.now()
  const waitForHydration = () => {
    if (isNextHydrated() || performance.now() - startTime >= 1500) {
      window.requestAnimationFrame(startObserver)
      return
    }
    globalThis.setTimeout(waitForHydration, 100)
  }

  globalThis.setTimeout(waitForHydration, 200)
}

if (document.readyState === 'complete') {
  initAfterHydration()
} else {
  window.addEventListener('load', initAfterHydration, { once: true })
}
