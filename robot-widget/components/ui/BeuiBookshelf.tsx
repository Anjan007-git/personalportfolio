import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from 'react'

export type BookshelfBook = {
  id: string
  title: string
  author?: string
  group: string
  color: string
  textColor?: string
  thickness?: number
  accent?: string
}

export interface BookshelfProps {
  books: readonly BookshelfBook[]
  defaultValue?: string | null
  height?: number
  coverRatio?: number
  gap?: number
  openGap?: number
  tilt?: boolean
}

const DEFAULT_THICKNESS = 40
const PERSPECTIVE = 1600
const PULL_DEPTH = 40
const MAX_TILT = 6
const DRAG_SLOP = 6
const FLING = 0.22
const RUBBER = 0.3

function readableText(color: string) {
  const hex = color.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1]
  if (!hex) return '#ffffff'
  const full = hex.length === 3 ? hex.split('').map(c => c + c).join('') : hex
  const [r, g, b] = [0, 2, 4].map(i => Number.parseInt(full.slice(i, i + 2), 16) / 255)
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return luminance > 0.55 ? '#1c1917' : '#fafaf9'
}

function isLightColor(color: string) {
  const hex = color.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i)?.[1]
  if (!hex) return false
  const full = hex.length === 3 ? hex.split('').map(c => c + c).join('') : hex
  const [r, g, b] = [0, 2, 4].map(i => Number.parseInt(full.slice(i, i + 2), 16) / 255)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.85
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function layoutShelf(
  books: readonly BookshelfBook[],
  openIndex: number,
  cover: number,
  gap: number,
  openGap: number,
) {
  const slots: number[] = []
  let x = 0
  books.forEach((book, i) => {
    const open = i === openIndex
    if (i > 0) x += open || i - 1 === openIndex ? openGap : gap
    slots.push(x)
    x += open ? cover : (book.thickness ?? DEFAULT_THICKNESS)
  })
  return { slots, width: x }
}

function useReducedMotionPref() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduce(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [])
  return reduce
}

function useHoverCapable() {
  const [canHover, setCanHover] = useState(false)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setCanHover(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [])
  return canHover
}

export function BeuiBookshelf({
  books,
  defaultValue = null,
  height = 300,
  coverRatio = 0.68,
  gap = 4,
  openGap = 18,
  tilt = true,
}: BookshelfProps) {
  const reduce = useReducedMotionPref()
  const canHover = useHoverCapable()

  const [openId, setOpenId] = useState<string | null>(defaultValue)
  const [closingId, setClosingId] = useState<string | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [panVal, setPanVal] = useState(0)

  const openIndex = books.findIndex(b => b.id === openId)
  const cover = Math.round(height * coverRatio)
  const closed = layoutShelf(books, -1, cover, gap, openGap)
  const shelf = layoutShelf(books, openIndex, cover, gap, openGap)

  const frameRef = useRef<HTMLDivElement>(null)
  const [frameWidth, setFrameWidth] = useState(0)
  useLayoutEffect(() => {
    const el = frameRef.current
    if (!el) return
    setFrameWidth(el.clientWidth)
    const ro = new ResizeObserver(([entry]) => setFrameWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const fit = frameWidth ? Math.min(1, frameWidth / closed.width) : 1
  const visible = frameWidth ? frameWidth / fit : shelf.width
  const canOverflow = frameWidth > 0 && closed.width + cover + 2 * openGap > visible
  const overflowing = openIndex >= 0 && shelf.width > visible

  let rowX = -shelf.width / 2
  if (overflowing) {
    const center = shelf.slots[openIndex] + cover / 2
    rowX = clamp(-center, visible / 2 - shelf.width, -visible / 2)
  }

  const panMin = overflowing ? visible / 2 - shelf.width - rowX : 0
  const panMax = overflowing ? -visible / 2 - rowX : 0
  const panRef = useRef(0)
  panRef.current = panVal
  const panRangeRef = useRef({ min: panMin, max: panMax, fit })
  panRangeRef.current = { min: panMin, max: panMax, fit }

  const setOpen = useCallback(
    (id: string | null) => {
      if (id === openId) return
      setClosingId(openId)
      setOpenId(id)
      setPanVal(0)
    },
    [openId],
  )

  const drag = useRef<{
    id: number
    x: number
    y: number
    pan: number
    dragging: boolean
    lastX: number
    lastT: number
    vx: number
  } | null>(null)
  const swallowClick = useRef(false)

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    swallowClick.current = false
    if (!overflowing) return
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      pan: panRef.current,
      dragging: false,
      lastX: e.clientX,
      lastT: performance.now(),
      vx: 0,
    }
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    if (!d.dragging) {
      if (Math.abs(dx) < DRAG_SLOP || Math.abs(dx) < Math.abs(e.clientY - d.y)) return
      d.dragging = true
      try { e.currentTarget.setPointerCapture(e.pointerId) } catch {}
    }
    const { min, max, fit: scale } = panRangeRef.current
    const raw = d.pan + dx / scale
    const over = raw > max ? raw - max : raw < min ? raw - min : 0
    setPanVal(raw - over + over * RUBBER)
    const now = performance.now()
    const dt = now - d.lastT
    if (dt > 0) d.vx = ((e.clientX - d.lastX) / dt) * 1000
    d.lastX = e.clientX
    d.lastT = now
  }

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (!d.dragging) return
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId)
      }
    } catch {}
    swallowClick.current = true
    const { min, max, fit: scale } = panRangeRef.current
    setPanVal(clamp(panRef.current + (d.vx * FLING) / scale, min, max))
  }

  const onWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    if (!overflowing || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
    const { min, max, fit: scale } = panRangeRef.current
    setPanVal(clamp(panRef.current - e.deltaX / scale, min, max))
  }

  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([])
  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const index = buttonsRef.current.indexOf(e.target as HTMLButtonElement)
    if (index < 0) return
    let next = index
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = index + 1
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = index - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = books.length - 1
    else if (e.key === 'Escape' && openId !== null) {
      e.preventDefault()
      setOpen(null)
      return
    } else return
    e.preventDefault()
    next = clamp(next, 0, books.length - 1)
    buttonsRef.current[next]?.focus()
    if (openId !== null) setOpen(books[next].id)
  }

  useEffect(() => {
    if (!closingId) return
    const t = window.setTimeout(() => setClosingId(null), reduce ? 0 : 580)
    return () => window.clearTimeout(t)
  }, [closingId, reduce])

  return (
    <div className="bsh-root">
      <div
        ref={frameRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
        onClickCapture={e => {
          if (!swallowClick.current) return
          swallowClick.current = false
          e.preventDefault()
          e.stopPropagation()
        }}
        className={`bsh-frame${canOverflow ? ' bsh-fade' : ''}`}
        style={{ height: Math.round((height + 64) * fit) }}
      >
        <div
          className="bsh-scale"
          style={{
            height,
            marginTop: -height / 2,
            transform: `scale(${fit})`,
          }}
        >
          <ul
            aria-label="Bookshelf"
            onKeyDown={onKeyDown}
            className="bsh-list"
            style={{ height, perspective: PERSPECTIVE, perspectiveOrigin: '0 50%' }}
          >
            {books.map((book, i) => (
              <BookItem
                key={book.id}
                book={book}
                index={i}
                x={rowX + shelf.slots[i]}
                pan={panVal}
                open={i === openIndex}
                closing={book.id === closingId}
                hovered={canHover && hoverId === book.id}
                tilt={tilt && canHover}
                reduce={reduce}
                height={height}
                cover={cover}
                isDragging={Boolean(drag.current?.dragging)}
                buttonRef={el => { buttonsRef.current[i] = el }}
                onToggle={() => setOpen(i === openIndex ? null : book.id)}
                onHover={over => setHoverId(id => (over ? book.id : id === book.id ? null : id))}
              />
            ))}
          </ul>
        </div>
      </div>

      <p className="bsh-hint">Click a book to pull it out. Arrow keys browse the shelf.</p>
    </div>
  )
}

function BookItem({
  book,
  index,
  x,
  pan,
  open,
  closing,
  hovered,
  tilt,
  reduce,
  height,
  cover,
  isDragging,
  buttonRef,
  onToggle,
  onHover,
}: {
  book: BookshelfBook
  index: number
  x: number
  pan: number
  open: boolean
  closing: boolean
  hovered: boolean
  tilt: boolean
  reduce: boolean
  height: number
  cover: number
  isDragging: boolean
  buttonRef: (el: HTMLButtonElement | null) => void
  onToggle: () => void
  onHover: (over: boolean) => void
}) {
  const thickness = book.thickness ?? DEFAULT_THICKNESS
  const text = book.textColor ?? readableText(book.color)
  const lightCover = isLightColor(book.color)
  const turned = open && !reduce
  const lifted = hovered && !open && !reduce
  const turn = (cover - thickness) / 2
  const [tiltState, setTiltState] = useState({ rx: 0, ry: 0 })

  const canTilt = tilt && turned
  useEffect(() => {
    if (!canTilt) setTiltState({ rx: 0, ry: 0 })
  }, [canTilt])

  const onPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!canTilt || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width) return
    const px = clamp((e.clientX - rect.left) / rect.width, 0, 1)
    const py = clamp((e.clientY - rect.top) / rect.height, 0, 1)
    setTiltState({ rx: (0.5 - py) * 2 * MAX_TILT, ry: (px - 0.5) * 2 * MAX_TILT })
  }

  const label = book.author ? `${book.title} by ${book.author}` : book.title
  const zIndex = open ? 3 : closing ? 2 : 1
  const slideDelay = reduce ? '0ms' : open ? '80ms' : '0ms'

  return (
    <li
      className="bsh-book"
      data-open={open ? 'true' : 'false'}
      data-hovered={lifted ? 'true' : 'false'}
      style={{
        width: thickness,
        height,
        zIndex,
        transform: `translate3d(${x}px, 0, 0)`,
        transitionDuration: reduce ? '0ms' : '500ms',
        transitionDelay: slideDelay,
      }}
    >
      <span
        className="bsh-pan"
        style={{
          transform: `translate3d(${pan}px, 0, 0)`,
          transitionDuration: isDragging || reduce ? '0ms' : '480ms',
        }}
      >
        <span aria-hidden className="bsh-visual">
          <span
            className="bsh-pull"
            style={{
              width: thickness,
              height,
              transform: `translate3d(0, ${lifted ? -8 : 0}px, ${turned ? PULL_DEPTH : lifted ? 10 : 0}px) rotateX(${lifted ? -5 : 0}deg)`,
              transitionDuration: reduce ? '0ms' : '420ms',
              transitionDelay: reduce ? '0ms' : closing && !open ? '80ms' : '0ms',
            }}
          >
            <span
              className="bsh-shadow"
              style={{
                top: height - 12,
                width: cover,
                height: 28,
                opacity: open ? 1 : 0,
                transform: `translateZ(-2px) scaleX(${open || reduce ? 1 : 0.6})`,
              }}
            />
            <span
              className="bsh-tilt"
              style={{
                width: thickness,
                height,
                transformOrigin: `${cover / 2}px 50% 0`,
                transform: `rotateX(${tiltState.rx}deg) rotateY(${tiltState.ry}deg)`,
              }}
            >
              <span
                className="bsh-turn"
                style={{
                  width: thickness,
                  height,
                  transformOrigin: `${thickness / 2}px 50% ${-cover / 2}px`,
                  transform: `translate3d(${turned ? turn : 0}px, 0, ${turned ? turn : 0}px) rotateY(${turned ? -90 : 0}deg)`,
                  transitionDuration: reduce ? '0ms' : '500ms',
                  transitionDelay: reduce ? '0ms' : open ? '80ms' : '0ms',
                }}
              >
                {/* Spine */}
                <span
                  className={`bsh-spine${lightCover ? ' bsh-face-light' : ''}`}
                  style={{
                    width: thickness,
                    height,
                    backgroundColor: book.color,
                    color: text,
                    opacity: open && reduce ? 0 : 1,
                  }}
                >
                  <span className="bsh-spine-gloss" />
                  <span className="bsh-spine-rule bsh-spine-rule-top" />
                  <span className="bsh-spine-rule bsh-spine-rule-bot" />
                  {book.author ? <span className="bsh-spine-author">{book.author}</span> : null}
                  <span className="bsh-spine-title">{book.title}</span>
                  <span className="bsh-shade" style={{ opacity: turned ? 0.45 : 0 }} />
                </span>

                {/* Editorial Front Cover */}
                <span
                  className={`bsh-cover${lightCover ? ' bsh-face-light' : ''}`}
                  style={{
                    width: cover,
                    height,
                    backgroundColor: book.color,
                    color: text,
                    transform: reduce ? 'none' : `translateX(${thickness}px) rotateY(90deg)`,
                    opacity: reduce && !open ? 0 : 1,
                  }}
                >
                  <span className="bsh-cover-hinge" />
                  <span className="bsh-cover-inner">
                    <span className="bsh-cover-top">
                      <span className="bsh-cover-num">{String(index + 1).padStart(2, '0')}</span>
                      <span className="bsh-cover-group">{book.group}</span>
                    </span>
                    <span className="bsh-cover-main">
                      <span
                        className="bsh-cover-bar"
                        style={{ backgroundColor: book.accent ?? text }}
                      />
                      <span className="bsh-cover-title">{book.title}</span>
                    </span>
                    <span className="bsh-cover-bottom">
                      <span className="bsh-cover-author">{book.author ?? 'Personal Library'}</span>
                      <span className="bsh-cover-mark" aria-hidden>✦</span>
                    </span>
                  </span>
                  <span className="bsh-shade" style={{ opacity: turned ? 0 : 0.45 }} />
                </span>
              </span>
            </span>
          </span>
        </span>

        <button
          ref={buttonRef}
          type="button"
          aria-label={label}
          aria-pressed={open}
          onClick={onToggle}
          onPointerEnter={e => { if (e.pointerType === 'mouse') onHover(true) }}
          onPointerLeave={() => { onHover(false); setTiltState({ rx: 0, ry: 0 }) }}
          onPointerMove={onPointerMove}
          className="bsh-hit"
          style={{ width: open ? cover : thickness, height }}
        />
      </span>
    </li>
  )
}
