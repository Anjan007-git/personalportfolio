import React, { useEffect, useRef, useState } from 'react'
import type { ReelItem } from './filmReelItems'

export type { ReelItem }

export type FilmReelProps = {
  items: readonly ReelItem[]
  /** Printed along the film's edge on every third frame, like a film stock's name. */
  label?: string
  /** How fast the reel drifts on its own, in pixels a second; 0 keeps it still until dragged. */
  drift?: number
  /** How far the film arcs away, waves and twists, 0 (flat) to 1. */
  bend?: number
  /** Called with the item's index when a frame is clicked (or chosen from the keyboard). */
  onSelect?: (index: number) => void
  className?: string
}

const CELL = 0.98
const FRAME_H = 0.6
const FRAME_W = FRAME_H * 1.5
const HOLES = 8
const FOCAL = 1 / Math.tan((15 * Math.PI) / 180)

const vertex = `#version 300 es
in vec2 aPos;
uniform float uS;
uniform float uW;
uniform float uCanvasH;
uniform float uH;
uniform float uU;
uniform float uTime;
uniform float uVel;
uniform float uBend;
uniform float uHoverS;
uniform float uHover;
out vec2 vUv;
out float vShade;
out float vS;
void main() {
  vUv = vec2(aPos.x + 0.5, 0.5 - aPos.y);
  float S = uS + aPos.x * uU;
  float ly = aPos.y * uH;
  vS = S;
  float n = S / (uW * 0.5);
  float a = uBend * (0.2 * n * abs(n) + 0.07 * sin(uTime * 0.45 + S * 0.0032)) + uVel * 0.006 * n;
  float wave = uBend * (0.13 + abs(uVel) * 0.007) * sin(S * 0.0038 - uTime * 0.6) * uH;
  float g = exp(-pow((S - uHoverS) / (uU * 0.85), 2.0));
  vec3 p = vec3(S, ly * cos(a) + wave + uHover * 0.05 * uH * g, ly * sin(a) - uBend * 0.07 * n * n * uW + uHover * 46.0 * g);
  vShade = (0.8 + 0.2 * cos(a)) * clamp(1.0 + p.z / (uW * 0.75), 0.55, 1.0) * (1.0 + uHover * (0.05 * g - 0.16 * (1.0 - g)));
  float f = ${FOCAL.toFixed(6)};
  gl_Position = vec4(f * p.x * uCanvasH / uW, f * p.y, 0.0, uCanvasH * 0.5 * f - p.z);
}`

const fragment = `#version 300 es
precision highp float;
in vec2 vUv;
in float vShade;
in float vS;
uniform sampler2D uTex;
uniform float uHead;
out vec4 outColor;
void main() {
  if (vS < uHead) discard;
  vec4 c = texture(uTex, vUv);
  if (c.a < 0.5) discard;
  outColor = vec4(c.rgb * vShade, 1.0);
}`

const mod = (n: number, m: number) => ((n % m) + m) % m

type Engine = { goTo: (index: number) => void; focus: (index: number) => void; select: (index: number) => void }

/**
 * Interactive 35mm WebGL2 Film Reel (visual-only — no demo captions or headings).
 * Drag with mouse, swipe sideways on touch/trackpad, or leave to drift.
 */
export function FilmReel({ items, label = '', drift = 20, bend = 1, onSelect, className = '' }: FilmReelProps) {
  const band = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<Engine | null>(null)
  const [ready, setReady] = useState(false)
  const [plain, setPlain] = useState(false)
  const [restored, setRestored] = useState(0)
  const settings = useRef({ drift, bend, onSelect })

  useEffect(() => {
    settings.current = { drift, bend, onSelect }
  }, [drift, bend, onSelect])

  useEffect(() => {
    const host = band.current
    const el = canvas.current
    if (!host || !el || !items.length) return
    const gl = el.getContext('webgl2', {
      antialias: true,
      alpha: true,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    })
    if (!gl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPlain(true)
      return
    }

    const onLost = (e: Event) => e.preventDefault()
    const onRestored = () => setRestored((r) => r + 1)
    el.addEventListener('webglcontextlost', onLost)
    el.addEventListener('webglcontextrestored', onRestored)

    const compileShader = (type: number, source: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, source)
      gl.compileShader(s)
      return s
    }
    const program = gl.createProgram()!
    const vs = compileShader(gl.VERTEX_SHADER, vertex)
    const fs = compileShader(gl.FRAGMENT_SHADER, fragment)
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    const uniforms = new Map<string, WebGLUniformLocation | null>()
    const u = (name: string) => {
      if (!uniforms.has(name)) uniforms.set(name, gl.getUniformLocation(program, name))
      return uniforms.get(name)!
    }

    const columns = 40
    const verts: number[] = []
    for (let c = 0; c < columns; c++) {
      const [x0, x1] = [c / columns - 0.5, (c + 1) / columns - 0.5]
      verts.push(x0, -0.5, x1, -0.5, x0, 0.5, x0, 0.5, x1, -0.5, x1, 0.5)
    }
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(program, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
    gl.bindVertexArray(null)

    const aniso = gl.getExtension('EXT_texture_filter_anisotropic')
    const textures = items.map(() => {
      const tex = gl.createTexture()!
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([18, 18, 18, 255]))
      return tex
    })

    const n = items.length
    const slots = n * Math.ceil(24 / n)
    const along = new Float32Array(slots)
    let bumpS = 0
    let bump = 0
    let intro = -1
    let pull = 0
    let width = 1
    let height = 1
    let stripH = 1
    let unit = 1
    let time = 0
    let vel = 0
    let hover = -1
    let focus = -1
    let x = 0
    let v = 0
    let hovered = false
    let moved = false
    let drag: { start: number; startY: number; x: number; last: number; t: number; lockedAxis: 'x' | 'y' | null } | null = null

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = el.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      el.width = Math.round(width * dpr)
      el.height = Math.round(height * dpr)
      stripH = width < 810 ? Math.max(150, host.offsetHeight * 0.78) : Math.max(180, host.offsetHeight)
      const first = unit === 1
      unit = stripH * CELL
      if (first) x = -unit * 0.4
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    const centre = (k: number) => {
      const loop = unit * slots
      return mod(k * unit + x + pull + unit / 2 - width / 2 + loop / 2, loop) - loop / 2
    }

    const project = (S: number, ly: number) => {
      const b = settings.current.bend
      const nn = S / (width * 0.5)
      const a = b * (0.2 * nn * Math.abs(nn) + 0.07 * Math.sin(time * 0.45 + S * 0.0032)) + vel * 0.006 * nn
      const wave = b * (0.13 + Math.abs(vel) * 0.007) * Math.sin(S * 0.0038 - time * 0.6) * stripH
      const px = S
      const py = ly * Math.cos(a) + wave
      const pz = ly * Math.sin(a) - b * 0.07 * nn * nn * width
      const w = height * 0.5 * FOCAL - pz
      const sx = (FOCAL * px * height) / width / w
      const sy = (FOCAL * py) / w
      return { x: ((sx + 1) / 2) * width, y: ((1 - sy) / 2) * height }
    }

    const pick = (px: number, py: number) => {
      const fw = stripH * FRAME_W
      const fh = stripH * FRAME_H
      let best = -1
      for (let k = 0; k < slots; k++) {
        const s = along[k]
        if (Math.abs(s) > width * 0.75) continue
        const poly: { x: number; y: number }[] = []
        for (const side of [1, -1]) {
          for (let i = 0; i <= 6; i++) {
            const t = side === 1 ? i / 6 : 1 - i / 6
            poly.push(project(s - fw / 2 + fw * t, (side * fh) / 2))
          }
        }
        let inside = false
        for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
          const [pa, pb] = [poly[a], poly[b]]
          if (pa.y > py !== pb.y > py && px < ((pb.x - pa.x) * (py - pa.y)) / (pb.y - pa.y) + pa.x) inside = !inside
        }
        if (inside && (best < 0 || Math.abs(s) < Math.abs(along[best]))) best = k
      }
      return best
    }

    const draw = () => {
      gl.viewport(0, 0, el.width, el.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.useProgram(program)
      gl.bindVertexArray(vao)
      gl.uniform1f(u('uW'), width)
      gl.uniform1f(u('uCanvasH'), height)
      gl.uniform1f(u('uH'), stripH)
      gl.uniform1f(u('uU'), unit)
      gl.uniform1f(u('uTime'), time)
      gl.uniform1f(u('uVel'), vel)
      gl.uniform1f(u('uBend'), settings.current.bend)
      gl.uniform1f(u('uHoverS'), bumpS)
      gl.uniform1f(u('uHover'), bump)
      gl.uniform1f(u('uHead'), intro >= 0 ? pull - width * 1.2 : -1e9)
      gl.uniform1i(u('uTex'), 0)
      gl.activeTexture(gl.TEXTURE0)
      const order = Array.from({ length: slots }, (_, k) => k)
        .filter((k) => Math.abs(along[k]) < width * 1.6)
        .sort((a, b) => Math.abs(along[b]) - Math.abs(along[a]))
      for (const k of order) {
        gl.uniform1f(u('uS'), along[k])
        gl.bindTexture(gl.TEXTURE_2D, textures[k % n])
        gl.drawArrays(gl.TRIANGLES, 0, verts.length / 2)
      }
      gl.bindVertexArray(null)
    }

    let raf = 0
    let last = 0
    let onScreen = true
    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now
      const k = dt * 60
      if (!drag || drag.lockedAxis !== 'x') {
        x += v * k
        v *= 0.94 ** k
        if (Math.abs(v) < 0.02) v = 0
        if (!hovered && v === 0) x -= settings.current.drift * dt
      }
      time += dt
      let pulled = 0
      if (intro >= 0) {
        intro += dt
        const t = Math.min(1, intro / 1.8)
        const before = pull
        pull = width * 1.8 * (1 - t) ** 3
        pulled = (pull - before) / k
        if (t >= 1) {
          intro = -1
          pull = 0
        }
      }
      vel += (Math.max(-10, Math.min(10, v + pulled)) - vel) * (1 - 0.88 ** k)
      for (let s = 0; s < slots; s++) along[s] = centre(s)
      const target = hover >= 0 ? hover : focus
      if (target >= 0) {
        bumpS = bump < 0.02 ? along[target] : bumpS + (along[target] - bumpS) * (1 - 0.8 ** k)
        bump += (1 - bump) * (1 - 0.9 ** k)
      } else bump += (0 - bump) * (1 - 0.88 ** k)
      draw()
      raf = onScreen && !document.hidden ? requestAnimationFrame(tick) : 0
      if (!raf) last = 0
    }
    const run = () => {
      if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting
        run()
      },
      { rootMargin: '120px 0px' }
    )
    io.observe(host)
    document.addEventListener('visibilitychange', run)

    let stopped = false
    const build = async () => {
      const mono = getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim() || 'ui-monospace, monospace'
      await document.fonts?.ready.catch(() => {})
      const C = 512
      const w = Math.round(C * CELL)
      await Promise.all(
        items.map(async (item, i) => {
          const img = await new Promise<HTMLImageElement | null>((resolve) => {
            const im = new Image()
            im.crossOrigin = 'anonymous'
            im.decoding = 'async'
            im.onload = () => resolve(im)
            im.onerror = () => resolve(null)
            im.src = item.src
          })
          await img?.decode().catch(() => {})
          if (stopped || gl.isContextLost()) return
          const c = document.createElement('canvas')
          c.width = w
          c.height = C
          const ctx = c.getContext('2d')!
          ctx.fillStyle = '#121212'
          ctx.fillRect(0, 0, w, C)
          // Sprocket holes cut through
          const pitch = w / HOLES
          ctx.globalCompositeOperation = 'destination-out'
          for (let k = 0; k < HOLES; k++) {
            for (const y of [C * 0.025, C * (1 - 0.025 - 0.055)]) {
              ctx.beginPath()
              ctx.roundRect(k * pitch + pitch * 0.3, y, pitch * 0.4, C * 0.055, 3)
              ctx.fill()
            }
          }
          ctx.globalCompositeOperation = 'source-over'
          ctx.fillStyle = '#9d9d99'
          ctx.font = `500 ${Math.round(C * 0.04)}px ${mono}`
          ctx.textBaseline = 'middle'
          const fx = (w - C * FRAME_W) / 2
          ctx.fillText(`${i + 4}  ▸ ${i + 4}A`, fx + C * 0.02, C * 0.87)
          if (i % 3 === 0 && label) ctx.fillText(label, w * 0.45, C * 0.13)
          const fw = C * FRAME_W
          const fh = C * FRAME_H
          ctx.save()
          ctx.beginPath()
          ctx.roundRect(fx, (C - fh) / 2, fw, fh, 4)
          ctx.clip()
          if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
            const scale = Math.max(fw / img.naturalWidth, fh / img.naturalHeight)
            const [sw, sh] = [fw / scale, fh / scale]
            ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, fx, (C - fh) / 2, fw, fh)
          } else {
            ctx.fillStyle = '#242426'
            ctx.fillRect(fx, (C - fh) / 2, fw, fh)
          }
          ctx.restore()
          gl.bindTexture(gl.TEXTURE_2D, textures[i])
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c)
          gl.generateMipmap(gl.TEXTURE_2D)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
          if (aniso) {
            gl.texParameterf(
              gl.TEXTURE_2D,
              aniso.TEXTURE_MAX_ANISOTROPY_EXT,
              Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT))
            )
          }
        })
      )
      if (!stopped) {
        intro = 0
        setReady(true)
      }
    }
    void build()

    const local = (e: PointerEvent | MouseEvent) => {
      const r = el.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const select = (k: number) => {
      const i = k % n
      settings.current.onSelect?.(i)
      if (items[i].href) window.location.assign(items[i].href!)
    }
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return
      drag = { start: e.clientX, startY: e.clientY, x, last: e.clientX, t: performance.now(), lockedAxis: null }
      moved = false
    }
    const move = (e: PointerEvent) => {
      if (!drag) {
        if (hovered && e.pointerType === 'mouse') {
          const p = local(e)
          hover = pick(p.x, p.y)
          if (hover >= 0) host.dataset.over = ''
          else delete host.dataset.over
        }
        return
      }
      const dx = e.clientX - drag.start
      const dy = e.clientY - drag.startY
      if (!drag.lockedAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        drag.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y'
        if (drag.lockedAxis === 'x') {
          moved = true
          v = 0
          try {
            host.setPointerCapture(e.pointerId)
          } catch {}
          host.dataset.dragging = ''
          hover = -1
        }
      }
      if (drag.lockedAxis !== 'x') return
      const now = performance.now()
      v = ((e.clientX - drag.last) / Math.max(now - drag.t, 1)) * 16
      drag.last = e.clientX
      drag.t = now
      x = drag.x + dx
    }
    const up = () => {
      drag = null
      delete host.dataset.dragging
    }
    const click = (e: MouseEvent) => {
      if (moved) return
      const p = local(e)
      const k = pick(p.x, p.y)
      if (k >= 0) select(k)
    }
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      v -= e.deltaX * 0.08
    }
    const enter = () => {
      hovered = true
    }
    const leave = () => {
      hovered = false
      hover = -1
      delete host.dataset.over
    }

    engine.current = {
      goTo: (i) => {
        let best = -1
        for (let k = i; k < slots; k += n) if (best < 0 || Math.abs(centre(k)) < Math.abs(centre(best))) best = k
        x -= centre(best)
        v = 0
        focus = best
      },
      focus: (i) => {
        focus = i
      },
      select: (i) => {
        let best = i
        for (let k = i; k < slots; k += n) if (Math.abs(centre(k)) < Math.abs(centre(best))) best = k
        select(best)
      },
    }

    host.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    host.addEventListener('click', click)
    host.addEventListener('wheel', wheel, { passive: false })
    host.addEventListener('pointerenter', enter)
    host.addEventListener('pointerleave', leave)
    resize()
    run()

    return () => {
      stopped = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', run)
      engine.current = null
      el.removeEventListener('webglcontextlost', onLost)
      el.removeEventListener('webglcontextrestored', onRestored)
      host.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      host.removeEventListener('click', click)
      host.removeEventListener('wheel', wheel)
      host.removeEventListener('pointerenter', enter)
      host.removeEventListener('pointerleave', leave)
      textures.forEach((t) => gl.deleteTexture(t))
      gl.deleteBuffer(buffer)
      gl.deleteVertexArray(vao)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteProgram(program)
    }
  }, [items, label, restored])

  if (!items.length) return null

  if (plain) {
    return (
      <div className={`flr-plain ${className}`}>
        {items.map((it, i) => (
          <button
            key={it.src}
            type="button"
            className="flr-plain-item"
            onClick={() => {
              onSelect?.(i)
              if (it.href) window.location.assign(it.href)
            }}
          >
            <img src={it.src} alt={it.alt} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className={`flr-root ${className}`}>
      <div ref={band} className="flr-band" aria-label="Interactive 35mm film reel">
        <canvas
          ref={canvas}
          aria-hidden="true"
          className={`flr-canvas${ready ? ' is-ready' : ''}`}
        />
        <ul className="flr-sr">
          {items.map((it, i) => (
            <li key={it.src}>
              <button
                type="button"
                onFocus={() => engine.current?.goTo(i)}
                onBlur={() => engine.current?.focus(-1)}
                onClick={() => engine.current?.select(i)}
              >
                {it.alt}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default FilmReel
