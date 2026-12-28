import React, { useEffect, useId, useRef, useState } from 'react'
import * as T from 'three'
import { gsap } from 'gsap'

const lensMedia: Record<string, string> = {
  'assembly.webp':
    'https://cdn.21st.dev/assets/mirror/a4/a446924099bc62d0bdf3e31e2405ab8fbc42049fd0a9ee7de64269ab3353ab13.webp',
  'lens.webp':
    'https://cdn.21st.dev/assets/mirror/24/24c47a3997beb4a1a343dc32f73700c30c6c114fe978611d4a531df17f0f92b7.webp',
  'focus.jpg':
    'https://cdn.21st.dev/assets/mirror/07/075fe5060f9e0f06b2bdd7fd8e5480dcc94e80048c67e18412bdba7dce73377b.jpg',
}

// Original framing from the supplied Aperture component
const photoWidth = 1800
const photoHeight = 1192
const photoAlt = 'A hiker in a yellow rain jacket overlooks a deep blue lake between rocky mountains.'
const photoCredit = 'Sergey Nikolaev / Unsplash'
const photoUrl =
  'https://unsplash.com/photos/a-person-in-a-yellow-jacket-standing-on-top-of-a-mountain-VKjxhBaKmpQ'

// Full hiker silhouette normalized to 1000 x 1000 viewBox
const photoPath = [
  'M512.8 295.3',
  'C526.1 295.3 532.8 312.1 536.7 333.9',
  'C538.9 347.3 538.3 362.4 535 375',
  'L535 380.9 536.1 385.9 533.9 385.9 531.1 401.8',
  'L537.8 401.8 545 405.2 545.6 403.5',
  'C553.9 404.4 559.4 413.6 563.9 423.7',
  'L566.7 439.6 572.2 458.1 575.6 470.6 573.3 487.4 574.4 492.4',
  'Q573.9 508.4 569.4 534.4',
  'C573.9 559.6 572.2 583.9 568.9 602.3',
  'L570.6 614.9 568.3 647.7 565 664.4 564.4 676.2 562.8 686.2',
  'C562.2 707.2 555 734.9 552.8 750.8',
  'L550.6 773.5 550 798.7 547.8 825.5 549.4 845.6',
  'Q546.1 851.5 533.9 847.3',
  'L532.2 856.5 535 858.2',
  'Q541.1 870 536.1 880.9',
  'L532.8 890.9 530.6 906.9',
  'Q527.8 913.6 512.2 905.2',
  'L510 901.8 513.3 885.9',
  'Q501.7 861.6 513.9 848.2',
  'L517.8 845.6 518.3 837.2',
  'L510.6 835.6 512.2 825.5 514.4 820.5',
  'Q513.3 802.9 516.1 784.4',
  'L518.3 764.3 517.2 749.2 518.9 724 515.6 706.4 513.9 687.1 507.8 687.9',
  'L503.3 716.4 496.7 763.4 494.4 807 492.2 845.6',
  'L495 849 493.3 860.7 482.8 864.9 483.3 886.7 481.1 902.7',
  'Q480 917.8 466.7 916.1',
  'L462.8 911.9 460 896 454.4 880.9',
  'Q451.1 865.8 458.3 855.7',
  'L461.7 854 461.1 812.9 464.4 761.7 461.7 719.8',
  'L462.8 686.2 461.1 667.8 461.7 656 463.3 651 465.6 632.6',
  'Q463.9 614.9 459.4 602.3',
  'L458.3 581.4 454.4 579.7 447.2 568',
  'Q433.9 568.8 425.6 547.8',
  'L422.8 521 422.8 505 426.7 493.3',
  'Q433.9 459.7 442.8 448.8',
  'L441.1 447.1 451.7 424.5 458.9 416.1 461.7 411.9 476.1 403.5 476.7 399.3 487.2 394.3',
  'L486.1 380.9 486.7 372.5',
  'Q482.8 341.4 487.8 320.5',
  'Q498.9 295.3 512.8 295.3 Z',
  'M463.3 495.8',
  'L462.2 505 458.9 505.9 458.3 510.1 452.2 521 453.9 534.4 456.7 541.9 464.4 550.3 465.6 558.7',
  'L469.4 542.8 470 524.3 463.3 519.3 465.6 496.6 Z',
].join(' ')

const count = 9
const step = (Math.PI * 2) / count
const pivot = 0.758
const curvature = 1.4
const pivotToCenter = 1.54
const leafLimit = 0.813
const tau = Math.PI * 2
const enamel = '#f1e8d7'
const stripWidth = 4096
const division = 174
const stops = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16]
const lastStop = stops.length - 1
const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x))
const { lerp, smoothstep } = T.MathUtils

const inspection = 1.18
const depthStart = 2.36
const depthSpan = 1.24
const scrollEnd = depthStart + depthSpan
const stageTargets = [0, inspection, depthStart, scrollEnd]

function apertureAt(index: number) {
  const i = Math.min(lastStop - 1, Math.floor(index))
  return stops[i] * Math.pow(stops[i + 1] / stops[i], index - i)
}

function stages(t: number) {
  const u = clamp(t / inspection, 0, 1)
  return [lerp(u, smoothstep(u, 0, 1), 0.36), smoothstep(t, inspection, depthStart)]
}

/** A turned profile, with the optical axis along Z. */
function turned(profile: number[][], segments: number) {
  const points = profile.map(([r, z]) => new T.Vector2(r, z))
  const shape = new T.LatheGeometry(points, segments)
  shape.rotateX(Math.PI / 2)
  const shades = profile.map(([, , hex]) => new T.Color(hex))
  const colors = new Float32Array(shape.attributes.position.count * 3)
  for (let i = 0; i < colors.length / 3; ++i) {
    shades[i % shades.length].toArray(colors, i * 3)
  }
  shape.setAttribute('color', new T.BufferAttribute(colors, 3))
  return shape
}

function carrier() {
  const body = 0x383b3e
  const black = 0x151719
  const edge = 0x919596
  const face = [
    [0.898, 0.028, body], [0.898, 0.036, body], [0.890, 0.044, edge],
    [0.881, 0.044, body], [0.858, 0.044, body], [0.854, 0.039, black],
    [0.849, 0.039, black], [0.844, 0.044, edge], [0.839, 0.044, body],
    [0.695, 0.044, body], [0.690, 0.044, body], [0.683, 0.038, black],
    [0.671, 0.038, black], [0.662, 0.048, edge], [0.655, 0.048, body],
    [0.636, 0.031, black], [0.635, 0.025, black],
  ]
  const profile = [...face, ...face.slice().reverse().map(([r, z, c]) => [r, -z, c]), face[0]]
  const steel = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.82, roughness: 0.33 })
  const ring = new T.Mesh(turned(profile, 144), steel)
  ring.name = 'Diaphragm carrier'

  const stud = turned(
    [
      [0.044, 0.043, black], [0.042, 0.046, black], [0.033, 0.046, black],
      [0.030, 0.050, edge], [0.025, 0.055, 0xd6d3cd], [0.012, 0.055, edge],
      [0.009, 0.053, body], [0.006, 0.049, black], [0, 0.049, black],
    ],
    24
  )
  const pins = new T.InstancedMesh(stud, steel, count * 2)
  pins.name = 'Leaf pivots'
  const matrix = new T.Matrix4()
  for (let i = 0; i < count; i++) {
    const a = step * i
    const x = pivot * Math.cos(a)
    const y = pivot * Math.sin(a)
    pins.setMatrixAt(i, matrix.makeTranslation(x, y, 0))
    pins.setMatrixAt(i + count, matrix.makeRotationX(Math.PI).setPosition(x, y, 0))
  }
  ring.add(pins)
  return ring
}

function makeIris() {
  const group = new T.Group()
  group.name = 'Nine-blade iris'
  group.add(carrier())

  const section = [
    [0, 0, 0, -1.2, 1.35], [0, 0.002, 0.002, -0.42, 2.1],
    [0, 0.004, 0.0025, 0, 1.14], [0.28, 0.003, 0.0025, 0, 1],
    [0.68, 0.002, 0.0025, 0, 0.92], [0.88, 0.001, 0.0025, 0, 0.80],
    [0.97, 0, 0.0025, 0, 0.49], [1, 0, 0.0025, 0, 0.22],
    [1, 0.034, 0.0025, 0, 0.18],
  ]
  const rows = 48
  const cols = section.length * 2 - 1
  const leaf = new T.BufferGeometry()
  function attribute(name: string) {
    const attr = new T.BufferAttribute(new Float32Array((rows + 1) * cols * 3), 3)
    attr.setUsage(T.DynamicDrawUsage)
    leaf.setAttribute(name, attr)
    return attr
  }
  const position = attribute('position')
  const normal = attribute('normal')
  const color = attribute('color')
  const indices: number[] = []
  for (let i = 0; i < rows * cols; ++i) {
    const j = i % cols === cols - 1 ? i - cols + 1 : i + 1
    indices.push(i, j, i + cols, j, j + cols, i + cols)
  }
  leaf.setIndex(indices)
  leaf.boundingSphere = new T.Sphere(new T.Vector3(), leafLimit + 0.001)
  const graphite = new T.Color(0x42494f)
  const blades = new T.InstancedMesh(
    leaf,
    new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.57, roughness: 0.42 }),
    count
  )
  const transform = new T.Matrix4()
  for (let i = 0; i < count; ++i) blades.setMatrixAt(i, transform.makeRotationZ(step * i))
  blades.name = 'Graphite leaves'
  group.add(blades)

  let last = 0
  function setStop(f: number) {
    const stop = T.MathUtils.clamp(f, 1.4, 16)
    if (last === stop) return
    last = stop
    const opening = (0.53 * 1.4) / stop
    const h = curvature - opening
    blades.rotation.z = -Math.acos((pivotToCenter ** 2 - pivot ** 2 - h ** 2) / (2 * pivot * h))
    const start = Math.asin((h / curvature) * Math.sin(step / 2)) - step / 2
    const end = Math.acos((curvature ** 2 + h ** 2 - leafLimit ** 2) / (2 * curvature * h))
    const cx = -h * (1 - Math.cos(step))
    const cy = -h * Math.sin(step)
    for (let i = 0; i <= rows; i++) {
      const t = start + ((end - start) * i) / rows
      const u = Math.cos(t)
      const v = Math.sin(t)
      const along = cx * u + cy * v
      const span = Math.max(0, Math.sqrt(along ** 2 + curvature ** 2 - cx ** 2 - cy ** 2) - along - curvature)
      const bevel = Math.min(1, span / 0.016)
      const limit = Math.max(0, h * u + Math.sqrt(leafLimit ** 2 - (h * v) ** 2) - curvature)
      for (let j = 0; j < cols; j++) {
        const sign = j < section.length ? 1 : -1
        const [fraction, bias, height, tilt, value] = section[sign === 1 ? j : cols - j]
        const d = Math.min(fraction * span + bias * bevel, limit)
        const x = (curvature + d) * u - h
        const y = (curvature + d) * v
        const thickness = height * bevel * Math.min(1, 1.95 * Math.hypot(x, y))
        const z = 0.017 * y - 0.032 * d + sign * thickness
        const gain = value * (1 - 0.73 * T.MathUtils.smoothstep(x * x + y * y, 0.295, 0.416))
        const index = i * cols + j
        position.setXYZ(index, x, y, z)
        const slope = tilt + sign * (0.055 - fraction * 0.042)
        normal.setXYZ(index, u * slope, v * slope - 0.028 * sign, j === 0 ? 0 : sign)
        color.setXYZ(index, gain * graphite.r, gain * graphite.g, gain * graphite.b)
      }
    }
    leaf.normalizeNormals()
    position.needsUpdate = normal.needsUpdate = color.needsUpdate = true
  }
  setStop(1.4)
  return { group, setStop }
}

function finishMap(isTurned: boolean) {
  const side = 256
  const data = new Uint8Array(side * side * 4)
  let seed = 64173
  const noise = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296 - 0.5
  }
  for (let y = 0; y < side; y++) {
    const groove = isTurned ? noise() * 32 : 0
    for (let x = 0; x < side; x++) {
      const grain = isTurned ? noise() * 19 : noise() * 48
      const value = Math.round(228 + grain + groove)
      const i = 4 * (y * side + x)
      data[i] = data[i + 1] = data[i + 2] = value
      data[i + 3] = 255
    }
  }
  const map = new T.DataTexture(data, side, side)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.repeat.set(9, 1.4)
  map.generateMipmaps = true
  map.minFilter = T.LinearMipmapLinearFilter
  map.magFilter = T.LinearFilter
  map.anisotropy = 4
  map.needsUpdate = true
  return map
}

function plate(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const sheet = document.createElement('canvas')
  sheet.width = w
  sheet.height = h
  const ctx = sheet.getContext('2d')!
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = enamel
  ctx.shadowColor = 'rgba(2,3,4,.82)'
  ctx.shadowOffsetY = w > 3000 ? -2 : -3
  ctx.shadowBlur = w > 3000 ? 1.2 : 2
  draw(ctx)
  const map = new T.CanvasTexture(sheet)
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 8
  return new T.MeshStandardMaterial({
    color: 0xd4cec3, map, metalness: 0.035, roughness: 0.78, transparent: true, alphaTest: 0.05, depthWrite: false,
  })
}

function bezel() {
  const ring = new T.RingGeometry(0.801, 1.042, 224)
  const mat = plate(2048, 2048, (c) => {
    c.translate(1024, 1024)
    const arc = (str: string, y: number, spacing: number, angle: number, size: number) => {
      c.save()
      c.rotate(angle)
      c.font = '400 ' + size + 'px Arial'
      const m = Array.from(str).map((char) => (c.measureText(char).width + spacing) / -y)
      c.rotate(-m.reduce((a, b) => a + b) * 0.5)
      Array.from(str).forEach((char, i) => {
        c.rotate(m[i] * 0.5)
        c.fillText(char, 0, y)
        c.rotate(m[i] * 0.5)
      })
      c.restore()
    }
    arc('APERTURE', -920, 24, 0.145, 88)
    arc('50mm', 916, 8, 0.635, 98)
    arc('1:1.4', 916, 12, -0.285, 98)
  })
  return new T.Mesh(ring, mat)
}

function dialRotation(f: number) {
  const upper = stops.findIndex((s) => s >= f)
  if (upper === 0) return (-2 * division * tau) / stripWidth
  if (upper < 0) return ((stops.length - 3) * division * tau) / stripWidth
  const lower = stops[upper - 1]
  const fraction = Math.log(f / lower) / Math.log(stops[upper] / lower)
  return ((upper - 3 + fraction) * division * tau) / stripWidth
}

function scale(r: number, z: number, h: number, type: 'aperture' | 'focus' | 'index') {
  const w = stripWidth
  const height = Math.round((h * w) / (tau * r))
  const mat = plate(w, height, (c) => {
    c.translate(w * 0.25, 0)
    if (type === 'index') {
      c.translate(1.5 * division - 38, 0)
      c.strokeStyle = enamel
      c.lineWidth = 4
      c.lineJoin = 'round'
      c.font = '400 43px Arial'
      for (const sign of [-1, 1]) {
        for (const [number, dx] of [[4, 91], [8, 193], [11, 278], [16, 373]]) {
          const x = sign * dx
          c.beginPath()
          c.moveTo(x * 0.45, 1)
          c.lineTo(x * 0.45, height * 0.27)
          c.lineTo(x, height * 0.52)
          c.lineTo(x, height * 0.62)
          c.stroke()
          c.fillText(String(number), x, height * 0.8)
        }
      }
      c.fillRect(-3, 0, 6, height * 0.78)
      c.beginPath()
      c.moveTo(-13, height * 0.72)
      c.lineTo(13, height * 0.72)
      c.lineTo(0, height)
      c.fill()
    } else if (type === 'focus') {
      const marks: [number, string][] = [
        [-948, 'm'], [-804, '0.4'], [-603, '0.5'], [-402, '0.7'], [-199, '1'],
        [-37, '1.5'], [105, '2'], [223, '3'], [383, '5'], [509, '8'], [648, '∞'],
      ]
      marks.forEach(([x, m]) => {
        c.font = '400 ' + Math.min(m === '∞' ? 91 : 60, height * 0.73) + 'px Arial'
        c.fillText(m, x, height * 0.49)
      })
    } else {
      c.font = '400 ' + Math.min(62, height * 0.42) + 'px Arial'
      stops.forEach((s, i) => {
        const x = (3.5 - i) * division - 38
        c.fillRect(x - 2, 0, 4, height * 0.31)
        c.fillText(String(s), x, height * 0.61)
      })
    }
  })
  const geo = new T.LatheGeometry([new T.Vector2(r, z), new T.Vector2(r, z + h)], 224)
  geo.rotateX(Math.PI / 2)
  return new T.Mesh(geo, mat)
}

function milled(r: number, z0: number, z1: number, n: number, cut: number, material: T.MeshStandardMaterial) {
  const pos: number[] = []
  const indices: number[] = []
  const uv: number[] = []
  const colors: number[] = []
  const normals: number[] = []
  const round = Math.min(cut, (z1 - z0) * 0.2)
  const edge = [0, 0.4, 0.82, 1.22, Math.PI / 2]
  const rows = [...edge, ...edge.slice().reverse()]
  const stride = rows.length
  const samples = n * 16
  for (let i = 0; i <= samples; i++) {
    const a = (i * tau) / samples
    const s = Math.sin(a)
    const c = Math.cos(a)
    const wave = 0.5 + 0.5 * Math.cos(a * n)
    const channel = 0.15 * wave + 0.85 * wave ** 3.3
    const slope = cut * 0.5 * n * Math.sin(a * n) * (0.15 + 2.805 * wave ** 2.3)
    rows.forEach((angle, k) => {
      const front = k >= edge.length
      const radial = Math.sin(angle)
      const axial = Math.cos(angle)
      const z = front ? z1 - round * (1 - axial) : z0 + round * (1 - axial)
      const radius = r - cut * channel - round * (1 - radial)
      const index = pos.length / 3
      pos.push(s * radius, -c * radius, z)
      normals.push((s - (c * slope) / radius) * radial, (-c - (s * slope) / radius) * radial, front ? axial : -axial)
      uv.push(i / samples, z)
      const occlusion = (1 - 0.34 * channel) * (0.65 + 0.35 * radial)
      colors.push(occlusion, occlusion, occlusion)
      if (k && i) indices.push(index - stride - 1, index - 1, index, index - stride - 1, index, index - stride)
    })
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setIndex(indices)
  g.normalizeNormals()
  const finish = material.clone()
  finish.vertexColors = true
  return new T.Mesh(g, finish)
}

function lightStudio(scene: T.Scene) {
  const w = 512
  const h = 256
  const data = new Uint16Array(w * h * 4)
  const panels = [
    [-0.50, 0.97, 0.69, 0.25, 4.1], [1.25, 0.5, 0.20, 0.77, 2.25], [-1.42, 0.14, 0.26, 0.9, 3],
    [2.35, 0.55, 0.37, 0.77, 3.1], [-2.43, 0.52, 0.58, 0.045, 10], [0.44, -0.96, 0.76, 0.13, 0.82],
    [-0.23, 0.22, 0.3, 0.55, 0.72], [2.82, -0.4, 0.23, 0.3, 0.52],
  ]
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const a = (i / w - 0.5) * tau
      const e = (j / h - 0.5) * Math.PI
      const col = [0.043, 0.046, 0.05]
      panels.forEach(([az, el, ww, hh, intensity], k) => {
        const s = Math.max(Math.abs(a - az) / ww, Math.abs(e - el) / hh)
        const v = intensity / (1 + Math.pow(s, 18))
        col[0] += v * (k === 3 ? 0.88 : 1)
        col[1] += v
        col[2] += v * (k === 3 ? 1.16 : 1.025)
      })
      const o = 4 * (j * w + i)
      for (let c = 0; c < 3; c++) data[o + c] = T.DataUtils.toHalfFloat(col[c])
      data[o + 3] = T.DataUtils.toHalfFloat(1)
    }
  const env = new T.DataTexture(data, w, h, T.RGBAFormat, T.HalfFloatType)
  env.mapping = T.EquirectangularReflectionMapping
  env.needsUpdate = true
  scene.environment = env
  const key = (color: number, power: number, x: number, y: number, z: number) => {
    const light = new T.DirectionalLight(color, power)
    light.position.set(x, y, z)
    scene.add(light)
  }
  key(0xfff5e8, 1.70, -3, 5, 2.2)
  key(0xeee6f0, 0.53, 1, 3, -4)
  key(0xd7e0ff, 0.18, -1, -1, 1)
  key(0xf5f3ff, 0.36, -1, 2, 1.2)
  return env
}

function coating(radius: number, bendVal: number, front = false) {
  return new T.ShaderMaterial({
    uniforms: {
      radius: { value: radius }, bend: { value: bendVal }, hero: { value: front ? 1 : 0 },
      light: { value: 0 }, apart: { value: 0 }, lab: { value: 0 }, fNumber: { value: 2.8 },
    },
    transparent: true, depthWrite: false, side: T.FrontSide,
    vertexShader: `
      varying vec3 point,incident,normalWorld,worldView;
      void main(){
        point=position;
        vec4 wp=modelMatrix*vec4(position,1.);
        worldView=cameraPosition-wp.xyz;
        incident=worldView*mat3(modelMatrix);
        normalWorld=mat3(modelMatrix)*normal;
        gl_Position=projectionMatrix*viewMatrix*wp;
      }`,
    fragmentShader: `
      varying vec3 point,incident,normalWorld,worldView;
      uniform float radius,bend,hero,light,apart,lab,fNumber;
      float g(float d,float w){return exp(-d*d/(w*w));}
      float arc(vec2 p, float radius, float decay, float edge) {
        float d=radius-length(p);
        return smoothstep(-edge,edge,d)*exp(-max(d,0.)/decay);
      }
      vec3 diaphragm(vec2 p, float opening){
        float r=length(p);
        float angle=atan(p.y,p.x)+.27+.43*opening;
        const float stepAngle=.6981317;
        float sector=mod(angle+.5*stepAngle,stepAngle)-.5*stepAngle;
        float pupil=1.-smoothstep(-.004,.004,r*cos(sector)-opening);
        float h=1.69-opening;
        float cs=(1.69*1.69-h*h-r*r)/(2.*h*max(.001,r));
        float offset=max(.5*stepAngle,acos(clamp(cs,-1.,1.)));
        float t=fract((angle-offset)/stepAngle);
        float edge=min(t,1.-t)*stepAngle*r;
        float leaf=.79+.2*t-.56*g(edge,.005)-.17*g(edge,.033);
        float vignette=1.-smoothstep(.40,.74,r);
        vec3 steel=vec3(.026,.026,.0263)*leaf*(1.04-.46*p.y+.1*p.x);
        steel+=vec3(.002,.0019,.002)*g(edge-.007,.004)*step(.6,t);
        return mix(mix(vec3(.0046,.0049,.005),steel,vignette),vec3(.0063,.0067,.0068),pupil);
      }
      vec3 frontCoat(vec2 p, vec3 V, vec3 R){
        vec2 tilt=V.xy-vec2(.654,.141);
        vec2 pupil=(p-V.xy*vec2(.702,.27))*vec2(1.+.33*V.x*V.x,1.+.32*V.y*V.y);
        vec3 c=diaphragm(pupil,.326*pow(1.4/fNumber,.9));
        vec2 q=p+.48*tilt;
        vec2 back=p-.55*tilt;
        float rad=length(p);
        float top=smoothstep(-.018,.02,q.y-.265+.204*q.x+.42*q.x*q.x+.05*R.y);
        vec2 card=q-vec2(.26,-.064);
        float key=arc(card,.966,.149,.008)*top;
        float mask=g(q.x+.402,.41)*g(q.y-.614,.49);
        vec3 tint=mix(vec3(.42,.64,.72),vec3(.65,.48,.88),smoothstep(.43,.91,q.y));
        c+=tint*key*mask;
        c+=vec3(.123,.128,.167)*top*g(q.x+.43,.19)*g(q.y-.63,.327);
        c+=vec3(.146,.052,.094)*top*arc(back-vec2(.275,-.094),.89,.06,.004)*g(back.x+.22,.293);
        c+=vec3(.14,.165,.22)*top*arc(q-vec2(.34,-.06),.902,.063,.004)*g(q.x+.42,.226);
        c+=vec3(.048,.245,.105)*arc(q-vec2(.084,.003),.957,.095,.012)*g(q.y-.41,.31)*smoothstep(.26,.82,-q.x);
        c+=vec3(.005,.081,.066)*g(length(q-vec2(.08,0.))-.936,.013)*g(q.y-.31,.31)*smoothstep(.26,.82,-q.x);
        c+=vec3(.043,.013,.097)*arc(back-vec2(.37,.013),.673,.09,.006)*g(back.x-.021,.26)*g(back.y-.58,.217);
        c+=vec3(.035,.03,.096)*arc(back-vec2(.42,.03),.666,.062,.009)*g(back.x-.026,.258)*g(back.y-.691,.166);
        c+=vec3(.025,.009,.12)*arc(back-vec2(.362,.018),.623,.049,.008)*g(back.x+.033,.19)*g(back.y-.48,.2);
        c+=vec3(.007,.037,.047)*arc(back-vec2(.403,.0),.52,.027,.011)*g(back.x-.241,.167);
        vec2 v=p-.265*tilt;
        float lower=1.-smoothstep(-.52,-.14,v.y);
        float left=g(v.x+.25,.42);
        float right=g(v.x-.51,.355);
        c+=arc(v-vec2(.306,.163),.811,.13,.006)*vec3(.052,.064,.073)*lower*right;
        c+=arc(back-vec2(.068,.036),.828,.075,.006)*vec3(.089,.034,.097)*lower*right;
        c+=arc(back-vec2(.042,.05),.86,.049,.007)*vec3(.026,.061,.081)*lower*(.58*left+right);
        c+=arc(q-vec2(.061,.02),.914,.103,.007)*vec3(.043,.112,.04)*lower*g(q.x-.07,.225);
        vec2 bounce=v+.19*tilt;
        float crescent=arc(bounce-vec2(-.32,.041),.874,.141,.01);
        c+=crescent*vec3(.088,.084,.078)*g(bounce.y+.474,.265);
        c+=vec3(.032,.026,.045)*arc(bounce-vec2(-.33,.004),.846,.121,.009)*g(bounce.y+.57,.211);
        c+=vec3(.053,.086,.075)*arc(v-vec2(-.21,-.126),.711,.18,.009)*lower*g(v.x-.14,.294);
        c+=vec3(.011,.051,.033)*arc(back-vec2(-.071,.092),.983,.022,.003)*g(back.y+.447,.41);
        c+=arc(back-vec2(.496,.194),.812,.044,.006)*vec3(.105,.119,.072)*lower*g(v.x-.692,.121);
        c+=arc(v-vec2(.164,.084),.916,.029,.007)*vec3(.058,.079,.071)*lower*right;
        c+=arc(q-vec2(.02,-.246),.499,.063,.007)*vec3(.048,.079,.074)*lower*left;
        c+=arc(back-vec2(.046,-.126),.61,.049,.01)*vec3(.043,.025,.013)*lower*g(v.x+.126,.235);
        c+=arc(v-vec2(.342,.087),.652,.053,.01)*vec3(.026,.049,.037)*lower*g(v.x-.655,.189);
        c+=arc(q-vec2(.027,.04),.97,.026,.011)*vec3(.012,.035,.027)*lower;
        c+=vec3(.021,.023,.008)*g(v.x+.47,.148)*g(v.y+.08,.34);
        c+=vec3(.008,.058,.041)*g(length((back-vec2(-.128,-.17))*vec2(.73,1.)),.023);
        c+=vec3(.005,.018,.013)*g(length(back-vec2(-.194,.026)),.03);
        c+=vec3(.016,.026,.03)*g(R.x+.56,.13)*g(R.y-.36,.41);
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        return c*(1.-.75*smoothstep(.92,1.,rad))*(1.+.14*(grain-.5));
      }
      void main(){
        vec2 p=point.xy/radius;
        vec3 V=normalize(incident), N=normalize(normalWorld);
        vec3 view=normalize(worldView);
        vec3 R=reflect(-view,N);
        float facing=clamp(dot(N,view),0.,1.);
        float fresnel=.034+.966*pow(1.-facing,5.);
        float r=length(p);
        float face=hero*(1.-smoothstep(.015,.44,apart))*smoothstep(.02,.44,V.z);
        float rim=smoothstep(.976,1.,r);
        float side=1.-abs(V.z);
        vec3 film=.52+.48*cos(vec3(4.4,2.25,0.)+facing*6.4+bend*.73);
        vec3 c=vec3(.003,.008,.011)+film*(.008+.038*fresnel);
        c+=vec3(.026,.032,.05)*arc(p+.14*V.xy,.95,.18,.022);
        c+=vec3(.062,.098,.09)*arc(p-.49*V.xy,.88,.25,.012)*smoothstep(.23,.67,p.y);
        c+=vec3(.19,.226,.241)*g(R.x-.55,.27)*g(R.y-.62,.092);
        c+=vec3(.116,.151,.159)*g(R.z+.72,.076)*g(R.y-.03,.56);
        c+=vec3(.097,.153,.177)*g(r-.989,.007);
        c+=vec3(.06,.075,.09)*fresnel;
        if(face>0.)c=mix(c,frontCoat(p,V,R),face);
        c+=light*vec3(.36,.132,.033)*(.21+rim);
        float brightness=max(max(c.r,c.g),c.b);
        float opacity=min(.998,.185+face*.807+.32*side*side+.43*rim+brightness*2.1+.15*fresnel);
        gl_FragColor=vec4(c,opacity*(1.-lab*.7));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
}

const LENS_PARTS = [
  { name: 'Filter ring', info: 'A threaded lip holds a 72 mm filter in front of the glass.', z: 1.29, travel: 3.68 },
  { name: 'Front element', info: 'A curved, coated surface gathers light and limits reflections.', z: 1.05, travel: 2.76 },
  { name: 'Focus barrel', info: 'The ridged grip gives you fine control over the focus distance.', z: 0.48, travel: 1.739 },
  { name: 'Correction group', info: 'Two different glass elements bring colors closer to the same focal plane.', z: 0.16, travel: 0.164 },
  { name: 'Nine-blade iris', info: 'Overlapping blades control how much light enters and how much stays in focus.', z: -0.127, travel: -0.643 },
  { name: 'Rear element', info: 'This final curve bends light toward the image sensor.', z: -0.36, travel: -1.46 },
  { name: 'Aperture ring', info: 'Turning this calibrated ring sets the size of the iris opening.', z: -0.79, travel: -2.63 },
  { name: 'Bayonet mount', info: 'Three machined tabs lock the lens to the camera. Gold contacts carry lens data.', z: -1.26, travel: -3.74 },
]

function makeLens() {
  const group = new T.Group()
  const units = LENS_PARTS.map(({ name }, i) => {
    const part = new T.Group()
    part.name = name
    part.userData.index = i
    group.add(part)
    return part
  })
  const [rim, front, grip, corrector, diaphragm, rear, band, mount] = units
  const steel = (color: number, metalness = 0.7, roughness = 0.31) =>
    new T.MeshStandardMaterial({ color, metalness, roughness })
  const metal = steel(0x211f20, 0.73, 0.7)
  const edge = steel(0x5b5858, 0.85, 0.26)
  const flat = steel(0x171719, 0.54, 0.56)
  const black = steel(0x0c0d0e, 0.12, 0.66)
  const rubber = steel(0x343336, 0.048, 0.93)
  const faceplate = steel(0x282729, 0.79, 0.467)
  const satin = finishMap(true)
  metal.map = metal.roughnessMap = faceplate.map = faceplate.roughnessMap = satin
  rubber.map = rubber.roughnessMap = finishMap(false)
  metal.envMapIntensity = 0.135
  edge.envMapIntensity = 0.75
  rubber.envMapIntensity = 0.29
  faceplate.envMapIntensity = 0.43
  flat.envMapIntensity = 0.46
  const silver = steel(0xb2adae, 0.94, 0.258)
  const gold = steel(0xd39535, 0.81, 0.24)
  const accent = steel(0xf86b12, 0.52, 0.36)
  accent.emissive.setHex(0x481700)

  function turn(unit: T.Group, material: T.Material, profile: number[][], arc = Math.PI * 2, offset = 0, resolution = 112) {
    const sections = Math.max(8, Math.round((resolution * arc) / (Math.PI * 2)))
    const geo = new T.LatheGeometry(profile.map(([r, z]) => new T.Vector2(r, z)), sections, offset, arc)
    geo.rotateX(Math.PI / 2)
    if (material === metal || material === rubber || material === faceplate) {
      const uv = geo.attributes.uv
      for (let i = 0; i < uv.count; i++) {
        const [r, z] = profile[i % profile.length]
        uv.setY(i, z + r)
      }
    }
    const mesh = new T.Mesh(geo, material)
    unit.add(mesh)
    return mesh
  }
  function ring(unit: T.Group, m: T.Material, r: number, inside: number, z: number, end: number, b = 0.007) {
    b = Math.min((end - z) * 0.32, (r - inside) * 0.4, b)
    return turn(unit, m, [
      [r, z + b], [r, z + b * 1.6], [r, end - b * 1.6], [r, end - b], [r - b, end], [r - b * 1.5, end], [inside + b * 1.5, end],
      [inside + b, end], [inside, end - b], [inside, end - b * 1.5], [inside, z + b * 1.5], [inside, z + b],
      [inside + b, z], [inside + b * 1.5, z], [r - b * 1.5, z], [r - b, z], [r, z + b],
    ])
  }
  function thread(unit: T.Group, r: number, z: number, pitch: number, cnt: number, stp = 0) {
    const path: number[][] = []
    for (let i = 0; i < cnt; i++) {
      const d = z + i * pitch
      const u = r + stp * i
      path.push([u, d], [u - 0.009, d + pitch * 0.32], [u - 0.009, d + pitch * 0.65], [u, d + pitch])
    }
    turn(unit, flat, path.reverse(), Math.PI * 2, 0, 72)
  }
  function screws(unit: T.Group, r: number, z: number, cnt: number, size: number) {
    const head = new T.CylinderGeometry(size, size, size * 0.22, 24)
    head.rotateX(Math.PI / 2)
    const slot = new T.BoxGeometry(size * 1.36, size * 0.25, size * 0.05)
    const scr = new T.InstancedMesh(head, edge, cnt)
    const slots = new T.InstancedMesh(slot, black, cnt)
    const mx = new T.Matrix4()
    for (let i = 0; i < cnt; i++) {
      const a = ((i + 0.5) * Math.PI * 2) / cnt
      const x = r * Math.cos(a)
      const y = r * Math.sin(a)
      scr.setMatrixAt(i, mx.makeRotationZ(a * 2.25).setPosition(x, y, z))
      slots.setMatrixAt(i, mx.setPosition(x, y, z + 0.118 * size))
    }
    unit.add(scr, slots)
  }
  const glasses: T.ShaderMaterial[] = []
  function glass(unit: T.Group, r: number, z: number, sag: number, curve: number, hero = false) {
    const mat = coating(r, curve, hero)
    const profile: number[][] = []
    const samples = hero ? 20 : 14
    for (let i = 0; i <= samples; i++) {
      const t = i / samples
      profile.push([r * t, z - 0.024 - sag * 0.33 * (1 - t * t)])
    }
    profile.push([r + 0.004, z - 0.02], [r + 0.004, z - 0.004])
    for (let i = samples; i >= 0; i--) {
      const t = i / samples
      profile.push([r * t, z + sag * (1 - t * t) * (1 + 0.09 * t * t)])
    }
    const lens = turn(unit, mat, profile)
    lens.geometry.translate(0, 0, -z)
    lens.position.z = z
    glasses.push(mat)
    ring(unit, steel(0x526974, 0.86, 0.125), r + 0.006, r - 0.006, z - 0.026, z + 0.002, 0.002)
  }

  ring(rim, metal, 1.071, 0.801, 0.954, 1.17, 0.012)
  ring(rim, metal, 1.075, 1.034, 0.956, 1.223, 0.006)
  ring(rim, flat, 1.076, 1.044, 1.211, 1.237, 0.006)
  ring(rim, edge, 1.068, 1.039, 1.23, 1.244, 0.006)
  thread(rim, 1.038, 1.17, 0.015, 4)
  ring(rim, faceplate, 1.041, 0.8, 1.164, 1.18, 0.004)
  ring(rim, edge, 1.016, 1.01, 1.178, 1.186, 0.002)
  ring(rim, edge, 0.829, 0.818, 1.178, 1.185, 0.003)
  ring(rim, metal, 0.817, 0.794, 1.17, 1.189, 0.004)
  const letters = bezel()
  letters.position.z = 1.181
  rim.add(letters)
  thread(rim, 0.765, 0.971, 0.021, 10, 0.003)
  ring(rim, flat, 0.818, 0.785, 1.153, 1.166, 0.003)

  glass(front, 0.776, 0.872, 0.153, 0.89, true)
  ring(front, metal, 0.841, 0.765, 0.82, 0.895)
  ring(front, edge, 0.828, 0.759, 0.894, 0.908)
  thread(front, 0.766, 0.909, 0.01, 6)
  ring(front, flat, 0.8, 0.706, 0.744, 0.822)
  glass(front, 0.707, 0.736, 0.081, 1.51)

  const extension = 0.17
  for (const cell of [rim, front]) for (const obj of cell.children) obj.position.z += extension
  ring(grip, metal, 1.075, 0.86, 1.001, 1.123, 0.01)
  ring(grip, black, 1.066, 0.86, 0.96, 1.001)
  ring(grip, rubber, 1.059, 0.863, 0.075, 0.994, 0.008)
  grip.add(milled(1.092, 0.073, 0.996, 60, 0.024, rubber))
  ring(grip, metal, 1.072, 0.867, 0.024, 0.078)
  ring(grip, accent, 1.077, 1.018, 0.03, 0.051, 0.003)
  ring(grip, metal, 1.068, 0.941, -0.217, 0.027)
  grip.add(scale(1.069, -0.214, 0.235, 'focus'))
  ring(grip, black, 1.058, 0.941, -0.239, -0.214)
  thread(grip, 0.855, 0.081, 0.035, 22)
  screws(grip, 0.929, 1.122, 6, 0.026)

  ring(corrector, metal, 0.843, 0.675, 0.063, 0.431)
  ring(corrector, edge, 0.855, 0.704, 0.304, 0.37)
  ring(corrector, flat, 0.813, 0.663, 0.43, 0.45)
  screws(corrector, 0.745, 0.451, 5, 0.022)
  glass(corrector, 0.669, 0.433, 0.13, 1.36)
  thread(corrector, 0.669, 0.101, 0.021, 13)
  glass(corrector, 0.656, 0.048, 0.08, 1.85)

  const iris = makeIris()
  iris.group.position.z = LENS_PARTS[4].z
  diaphragm.add(iris.group)
  const chamber = new T.Mesh(
    new T.CircleGeometry(0.626, 96),
    new T.MeshBasicMaterial({ color: 0x0a0b0e, transparent: true })
  )
  chamber.position.z = -0.188
  diaphragm.add(chamber)
  ring(diaphragm, edge, 0.921, 0.882, -0.198, -0.058)
  ring(diaphragm, metal, 0.937, 0.88, -0.161, -0.087)
  ring(diaphragm, gold, 0.922, 0.893, -0.067, -0.058, 0.002)

  glass(rear, 0.64, -0.356, 0.141, 1.12)
  ring(rear, edge, 0.693, 0.634, -0.41, -0.337)
  ring(rear, metal, 0.744, 0.632, -0.476, -0.372)
  ring(rear, flat, 0.709, 0.58, -0.517, -0.472)

  ring(band, metal, 1.063, 0.894, -0.525, -0.232)
  band.add(scale(1.065, -0.519, 0.282, 'index'))
  ring(band, black, 1.047, 0.875, -0.554, -0.523)
  ring(band, metal, 1.073, 0.854, -0.837, -0.543, 0.012)
  const dial = scale(1.075, -0.821, 0.269, 'aperture')
  band.add(dial)
  ring(band, flat, 1.049, 0.82, -0.899, -0.834)
  const dialEdge = milled(1.067, -0.894, -0.84, 117, 0.016, flat)
  band.add(dialEdge)
  ring(band, metal, 1.04, 0.595, -1.124, -0.89, 0.022)
  thread(band, 0.817, -1.051, 0.029, 17)
  screws(band, 0.977, -0.231, 6, 0.031)

  ring(mount, flat, 1.01, 0.578, -1.017, -0.952)
  ring(mount, silver, 0.998, 0.545, -1.165, -1.01, 0.019)
  const cap = new T.CylinderGeometry(0.033, 0.035, 0.012, 24)
  const slit = new T.BoxGeometry(0.045, 0.003, 0.007)
  const caps = new T.InstancedMesh(cap, edge, 5)
  const slits = new T.InstancedMesh(slit, black, 5)
  const transform = new T.Matrix4()
  for (let i = 0; i < 5; i++) {
    const angle = (i * 2 * Math.PI) / 5 + 0.71
    const radial = new T.Vector3(Math.cos(angle), Math.sin(angle), 0)
    transform.makeRotationZ(angle - Math.PI / 2).multiply(new T.Matrix4().makeRotationY(i * 0.47 + 0.24))
    caps.setMatrixAt(i, transform.setPosition(radial.x * 0.998, radial.y * 0.998, -1.075))
    slits.setMatrixAt(i, transform.setPosition(radial.x * 1.004, radial.y * 1.004, -1.075))
  }
  mount.add(caps, slits)
  ring(mount, edge, 0.996, 0.979, -1.143, -1.133, 0.003)
  ring(mount, edge, 1.005, 0.927, -1.179, -1.173, 0.002)
  ring(mount, edge, 1.009, 0.911, -1.041, -1.03, 0.003)
  ring(mount, metal, 0.803, 0.5, -1.22, -1.086)
  ring(mount, flat, 0.651, 0.489, -1.23, -1.15)
  ring(mount, silver, 0.83, 0.652, -1.26, -1.195)
  for (let i = 0; i < 3; i++) turn(mount, silver, [[0.82, -1.253], [0.9, -1.253], [0.91, -1.24], [0.91, -1.18], [0.82, -1.18]], 1.33, i * 2.095)
  screws(mount, 0.886, -1.01, 6, 0.024)
  for (let i = 0; i < 10; i++) turn(mount, gold, [[0.538, -1.22], [0.543, -1.238], [0.642, -1.238], [0.645, -1.22]], 0.07, i * 0.103 + 2.53)
  glass(mount, 0.483, -1.197, 0.067, 1.07)
  for (const obj of mount.children) obj.position.z -= extension

  const proximity = { value: 1 }
  function shaded(base: T.MeshStandardMaterial) {
    const m = base.clone()
    m.onBeforeCompile = (shader) => {
      shader.uniforms.floorShade = proximity
      shader.uniforms.machining = { value: base === faceplate ? 1 : base === edge ? 0.77 : base === flat ? 0.22 : 0 }
      shader.vertexShader =
        'varying vec3 localPoint, tangentView;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `
          #include <begin_vertex>
          localPoint=position;
          tangentView=normalMatrix*vec3(position.y,-position.x,0.);`
        )
      shader.fragmentShader =
        'varying vec3 localPoint, tangentView; uniform float floorShade,machining;\n' +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
          float h=-vViewPosition.y;
          float contact=smoothstep(-1.23,.47,h);
          float lift=1.-.91*smoothstep(.63,1.16,h);
          float shade=(.28+.72*contact)*lift;
          vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
          float face=smoothstep(.53,.81,nWorld.z);
          float ivory=smoothstep(.12,.44,diffuseColor.r);
          float liftFace=face*.51+ivory*.49;
          shade=mix(shade,1.,clamp(liftFace,0.,1.));
          float textureGrain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          outgoingLight *= mix(1.,shade,floorShade)*(1.+.285*(textureGrain-.5));
          if(machining>0.) {
            float r=length(localPoint.xy);
            vec3 axis=normalize(tangentView+vec3(0.,.0001,0.));
            float sine=dot(axis,normalize(vec3(-.084,-.75,.65)));
            float stripe=sin(r*704.)*.33+sin(r*1292.)*.35+sin(r*425.)*.32;
            float broad=exp(-sine*sine*6.5);
            float fine=exp(-sine*sine*19.);
            float brushed=.18+.44*broad+.42*fine;
            float bevel=1.-smoothstep(.8,.99,machining);
            float catchLight=.022*brushed+.54*fine*bevel;
            float amount=machining*abs(normal.z)*(.65+.35*floorShade);
            float grooves=1.+.44*stripe+.36*(textureGrain-.5);
            outgoingLight+=amount*grooves*vec3(1.,.95,.9)*catchLight;
          }
          #include <opaque_fragment>`
        )
    }
    return m
  }

  const surfaces = units.map((unit) => {
    const shared = new Map<T.MeshStandardMaterial, T.MeshStandardMaterial>()
    unit.traverse((obj) => {
      if (!(obj instanceof T.Mesh)) return
      const mat = obj.material
      if (mat instanceof T.MeshStandardMaterial) {
        if (!shared.has(mat)) shared.set(mat, shaded(mat))
        obj.material = shared.get(mat)
      }
    })
    return Array.from(shared.values()).map((mat) => ({ mat, base: mat.emissive.clone() }))
  })

  const glow = new T.Color(0xff550b)
  let prev = 0
  function pose(progress: number, lab: number, f: number, emphasis: number[]) {
    if (Math.abs(prev - f) > 0.0001) {
      prev = f
      iris.setStop(f)
      dial.rotation.z = dialRotation(f)
      dialEdge.rotation.z = dial.rotation.z
    }
    const split = smoothstep(progress, 0, 0.45)
    const spread = smoothstep(progress, 0.46, 1)
    proximity.value = 1 - smoothstep(progress, 0, 0.52)
    chamber.material.opacity = lab
    chamber.visible = lab > 0.005
    units.forEach((unit, i) => {
      const frontCell = i < 4
      const cellOffset = (frontCell ? 1.29 : -1.42) * split
      unit.position.z = lerp(cellOffset, LENS_PARTS[i].travel, spread)
      const unlock = frontCell ? 0 : 0.16 * split * (1 - spread)
      unit.rotation.z = unlock + (i === 0 ? -0.52 : i === 7 ? 0.56 : 0) * spread + (i === 4 ? -1.12 : 0) * lab
      unit.visible = lab < 0.97 || i === 4
      surfaces[i].forEach(({ mat, base }) => mat.emissive.copy(glow).multiplyScalar(0.083 * emphasis[i]).add(base))
    })
    glasses.forEach((glassMat, i) => {
      glassMat.uniforms.fNumber.value = f
      glassMat.uniforms.apart.value = spread
      glassMat.uniforms.lab.value = lab
      glassMat.uniforms.light.value = emphasis[[1, 1, 3, 3, 5, 7][i]]
    })
  }

  return { group, units, pose }
}

function createLensScene(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, canvas, powerPreference: 'high-performance' })
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.02
  renderer.outputColorSpace = T.SRGBColorSpace
  const scene = new T.Scene()
  const env = lightStudio(scene)
  const camera = new T.PerspectiveCamera(23, 1, 0.1, 400)
  const lens = makeLens()
  const floor = canvas.parentElement?.querySelector<HTMLElement>('.apl-shadow')
  const rearFloor = canvas.parentElement?.querySelector<HTMLElement>('.apl-rear-shadow')
  const orbit = new T.Group()
  const departure = new T.Vector3()
  const inverse = new T.Quaternion()
  orbit.add(lens.group)
  scene.add(orbit)

  const ray = new T.Raycaster()
  const ndc = new T.Vector2()
  let width = 0
  let height = 0
  let ratio = 0
  let lastP = -1
  let lastQ = -1
  let lastYaw = 0
  let lastPitch = 0
  let lastF = 0
  const lastEmphasis = LENS_PARTS.map(() => 0)
  const point = new T.Vector3()
  const foot = new T.Vector3()

  function bottom(z: number, r: number) {
    let x = 0
    let y = -Infinity
    for (let i = 0; i < 48; i++) {
      const angle = (i * Math.PI) / 24
      foot.set(r * Math.cos(angle), r * Math.sin(angle), z)
      foot.applyMatrix4(lens.group.matrixWorld).project(camera)
      if (-foot.y > y) {
        x = foot.x
        y = -foot.y
      }
    }
    return [(1 + x) * width * 0.5, (1 + y) * height * 0.5]
  }

  function castShadow(el: HTMLElement, frontZ: number, rearZ: number, projected: number, lift: number) {
    const front = bottom(frontZ, 1.075)
    const rear = bottom(rearZ, 1.04)
    const dx = rear[0] - front[0]
    const dy = rear[1] - front[1]
    const slope = clamp((dx * dy) / (dx * dx + 0.34 * projected * projected), -0.24, 0.24)
    const x = (front[0] + rear[0]) * 0.5
    const floorY = Math.max(front[1] + dx * slope * 0.5, rear[1] - dx * slope * 0.5) + (lift - 0.034) * projected
    const sc = (0.79 * projected + 0.48 * Math.abs(dx)) / 300
    el.style.transform = `translate3d(${x}px,${floorY}px,0) skewY(${Math.atan(slope)}rad) scale(${sc}) translate(-50%,-50%)`
  }

  function render(w: number, h: number, t: number, yaw: number, pitch: number, f: number, emphasis: number[], portrait: boolean) {
    const pixelRatio = Math.min(Math.max(1.4, window.devicePixelRatio || 1), 2, Math.sqrt(1800000 / (w * h)))
    const [p, q] = stages(t)
    if (width !== w || height !== h || pixelRatio !== ratio) {
      renderer.setDrawingBufferSize(w, h, pixelRatio)
      width = w
      height = h
      ratio = pixelRatio
    } else if (
      p === lastP && q === lastQ && yaw === lastYaw && pitch === lastPitch && f === lastF &&
      emphasis.every((v, i) => v === lastEmphasis[i])
    ) {
      return
    }
    lastP = p
    lastQ = q
    lastYaw = yaw
    lastPitch = pitch
    lastF = f
    emphasis.forEach((v, i) => {
      lastEmphasis[i] = v
    })

    const exit = q
    const turn = smoothstep(q, 0.27, 1)
    const aspect = w / h
    const a = lerp(lerp(-0.682, -1.205, p) + yaw * (1 - exit), -0.08, turn)
    const b = lerp(lerp(0.175, 0.16, p) + pitch * (1 - exit), 0.047, turn)
    orbit.rotation.z = lerp(portrait ? 1.04 * p : 0, 0, turn)
    lens.group.rotation.set(b, a, 0, 'YXZ')
    lens.pose(p, q, f, emphasis)

    // Keep departing cells on the original optical axis in camera space
    departure.set(-0.93, -0.16, 0.35).applyQuaternion(inverse.copy(lens.group.quaternion).invert())
    lens.units.forEach((unit, i) => {
      const travel = Math.sign(4 - i) * 10 * exit
      unit.position.x = departure.x * travel
      unit.position.y = departure.y * travel
      unit.position.z += departure.z * travel
      unit.visible = i === 4 || exit < 1
    })
    lens.group.position.set(0, 0, -(LENS_PARTS[4].z + lens.units[4].position.z) * exit).applyQuaternion(lens.group.quaternion)

    const short = portrait && h <= 620
    const spread = portrait
      ? Math.max(short ? 22.8 : h < 760 ? 19.2 : 18.4, 5.8 / aspect)
      : Math.max(5.8, 11.77 / aspect)
    const home = portrait ? Math.max(6.62, 3.93 / aspect) : Math.max(3.78, 6.19 / aspect)
    const close = portrait ? Math.max(short ? 12.6 : 8.65, 3.7 / aspect) : Math.max(4.9, 6.12 / aspect)
    const size = lerp(lerp(home, spread, p), close, exit)
    const centerShift = 1 - (1 - p) ** 2.4
    const cx = portrait ? lerp(0.511, short ? 0.34 : 0.5, exit) : lerp(lerp(0.681, 0.507, centerShift), 0.267, exit)
    const cy = portrait
      ? lerp(lerp(0.555, short ? 0.44 : 0.46, p), short ? 0.27 : 0.265, exit)
      : lerp(lerp(0.50, 0.48, p), h < 379 ? 0.42 : 0.45, exit)

    camera.fov = 12.6 - 2.6 * p * (1 - exit)
    camera.position.z = size / (2 * Math.tan((camera.fov * Math.PI) / 360))
    camera.setViewOffset(w, h, (0.5 - cx) * w, (0.5 - cy) * h, w, h)
    renderer.render(scene, camera)

    if (floor && rearFloor) {
      const separated = smoothstep(p, 0, 0.31)
      const strength = 1 - smoothstep(p, 0, 0.77)
      floor.style.opacity = String(strength * 0.28)
      rearFloor.style.opacity = String(strength * separated * 0.28)
      if (strength > 0) {
        const frontZ = lens.units[2].position.z
        const backZ = lens.units[6].position.z
        castShadow(floor, 1.39 + frontZ, lerp(-1.12, -0.21 + frontZ, separated), h / size, 0.14 * separated)
        if (separated > 0) castShadow(rearFloor, -0.26 + backZ, -1.12 + backZ, h / size, 0.21 * separated)
      }
    }
  }

  function hit(x: number, y: number) {
    ndc.set((x * 2) / width - 1, 1 - (y * 2) / height)
    ray.setFromCamera(ndc, camera)
    const hits = ray.intersectObjects(lens.units, true)
    for (const { object } of hits) {
      let node: T.Object3D | null = object
      while (node && node.userData.index === undefined) node = node.parent
      if (node?.visible) return node.userData.index as number
    }
    let active = -1
    let distance = Math.max(23, Math.min(width, height) * 0.091)
    lens.units.forEach((item, i) => {
      if (!item.visible) return
      const [cx, cy] = center(i)
      const d = Math.hypot(cx - x, cy - y)
      if (d < distance) {
        active = i
        distance = d
      }
    })
    return active
  }

  function center(i: number) {
    const item = lens.units[i]
    point.set(0, 0, LENS_PARTS[i].z)
    item.localToWorld(point)
    point.project(camera)
    return [(point.x + 1) * width * 0.5, (1 - point.y) * height * 0.5]
  }

  function dispose() {
    const geometries = new Set<T.BufferGeometry>()
    const materials = new Set<T.Material>()
    const textures = new Set<T.Texture>()
    scene.traverse((obj) => {
      if (!(obj instanceof T.Mesh)) return
      geometries.add(obj.geometry)
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
      for (const m of mats) {
        materials.add(m)
        if ('map' in m && m.map instanceof T.Texture) textures.add(m.map)
        if ('roughnessMap' in m && m.roughnessMap instanceof T.Texture) textures.add(m.roughnessMap)
      }
      if (obj instanceof T.InstancedMesh) obj.dispose()
    })
    geometries.forEach((g) => g.dispose())
    textures.forEach((t) => t.dispose())
    materials.forEach((m) => m.dispose())
    env.dispose()
    renderer.dispose()
  }

  return { render, hit, center, dispose }
}

// Progressive offscreen blur cache for the original Depth of Field demo
const radii = [0.07, 0.16, 0.32, 0.56, 0.96, 1.596875]

function FocusLayers({ source, foreground = false }: { source: string; foreground?: boolean }) {
  const layers = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const stack = layers.current!
    const image = stack.parentElement!.querySelector('img')!
    const sky = foreground ? null : new Path2D('M0 0h1000v1000H0Z ' + photoPath)
    const scratch = document.createElement('canvas')
    let frame = 0
    let cancelled = false
    let i = radii.length - 1
    function bake() {
      if (cancelled) return
      const layer = stack.children[i] as HTMLCanvasElement
      const radius = (radii[i] / 100) * (foreground ? 0.89 : 1)
      const w = (layer.width = scratch.width = Math.min(1152, Math.ceil(2 / radius)))
      const h = (layer.height = scratch.height = Math.round((w * photoHeight) / photoWidth))
      const input = scratch.getContext('2d', { willReadFrequently: true })
      const output = layer.getContext('2d', { willReadFrequently: true })
      if (!input || !output) return
      if (sky) {
        input.scale(w / 1000, h / 1000)
        input.clip(sky, 'evenodd')
        input.resetTransform()
      }
      input.imageSmoothingQuality = 'high'
      input.drawImage(image, 0, 0, w, h)
      output.fillStyle = '#252527'
      output.fillRect(0, 0, w, h)
      if ('filter' in output) output.filter = 'blur(' + w * radius + 'px)'
      else layer.style.filter = 'blur(' + radius * 100 + 'cqw)'
      output.drawImage(scratch, 0, 0)
      if (--i >= 0) frame = requestAnimationFrame(bake)
      else scratch.width = 0
    }
    image
      .decode()
      .then(() => {
        if (!cancelled) frame = requestAnimationFrame(bake)
      })
      .catch(() => {})
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
    }
  }, [source, foreground])

  return (
    <div ref={layers} className={foreground ? 'apl-defocus' : 'apl-background'} aria-hidden="true">
      {radii.map((r, i) => {
        const previous = radii[i - 1] ?? 0
        return (
          <canvas
            key={r}
            style={{ opacity: `clamp(0, (var(--blur, 1.596875) - ${previous}) / ${r - previous}, 1)` }}
          />
        )
      })}
    </div>
  )
}

function DepthPhoto({
  value,
  far,
  onFocusChange,
  frameRef,
}: {
  value: number
  far: boolean
  onFocusChange: (far: boolean) => void
  frameRef: React.RefObject<HTMLDivElement | null>
}) {
  const id = 'apl-hiker-' + useId().replace(/[^a-z0-9]/gi, '')
  const [failed, setFailed] = useState(false)
  const [attempt, retry] = useState(0)
  const source = lensMedia['focus.jpg'] + (attempt ? '?reload=' + attempt : '')
  const label = far ? 'Lake' : 'Hiker'

  return (
    <figure className="apl-photo">
      <div
        ref={frameRef}
        className="apl-frame"
        data-far={far}
        style={{ aspectRatio: `${photoWidth}/${photoHeight}` }}
      >
        {failed ? (
          <button
            className="apl-retry"
            type="button"
            onClick={() => {
              retry(attempt + 1)
              setFailed(false)
            }}
          >
            Reload photo
          </button>
        ) : (
          <>
            <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
              <defs>
                <clipPath id={id} clipPathUnits="objectBoundingBox">
                  <path transform="scale(.001)" d={photoPath} />
                </clipPath>
              </defs>
            </svg>
            <img src={source} alt={photoAlt} crossOrigin="anonymous" onError={() => setFailed(true)} />
            <FocusLayers source={source} />
            <img src={source} alt="" crossOrigin="anonymous" className="apl-ground" />
            <img src={source} alt="" crossOrigin="anonymous" style={{ clipPath: `url(#${id})` }} />
            <div className="apl-distant">
              <img src={source} alt="" crossOrigin="anonymous" />
              <FocusLayers source={source} foreground />
            </div>
            <button
              className="apl-refocus"
              type="button"
              aria-label={far ? 'Focus on the hiker' : 'Focus on the lake'}
              onClick={() => onFocusChange(!far)}
            >
              <span className="apl-sight" aria-hidden="true">
                <i /><i /><i /><i />
              </span>
              <span className="apl-focus-caption">
                <span />
                Focus on {far ? 'hiker' : 'lake'}
              </span>
            </button>
          </>
        )}
      </div>
      <figcaption className="apl-figcaption">
        <span>f/{stops[value]} · {label}</span>
        <a href={photoUrl} target="_blank" rel="noreferrer">
          {photoCredit} ↗
        </a>
      </figcaption>
    </figure>
  )
}

const STAGE_LABELS = ['Overview', 'Inside the lens', 'Depth of field'] as const

export function ApertureLensStage() {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const stickyRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const overviewRef = useRef<HTMLDivElement | null>(null)
  const breakdownRef = useRef<HTMLDivElement | null>(null)
  const labRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<HTMLDivElement | null>(null)
  const tickRef = useRef<HTMLElement | null>(null)

  const apiRef = useRef<{
    go: (stageIndex: number) => void
    setStop: (i: number) => void
    choose: (i: number) => void
    reset: () => void
  } | null>(null)

  const [chapter, setChapter] = useState(0)
  const [selected, setSelected] = useState(-1)
  const [stopIdx, setStopIdx] = useState(2)
  const [far, setFar] = useState(false)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    const sticky = stickyRef.current
    const canvas = canvasRef.current
    if (!track || !sticky || !canvas) return

    const abort = new AbortController()
    const { signal } = abort
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')

    let scene: ReturnType<typeof createLensScene> | undefined
    try {
      const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'high-performance' })
      if (gl) scene = createLensScene(canvas)
    } catch {
      scene = undefined
    }
    if (!scene) setFallback(true)

    let drawing = false
    let inViewport = true
    let progress = 0
    let targetProgress = 0
    let width = 0
    let height = 0
    let portrait = false
    let yaw = 0
    let pitch = 0
    let goalX = 0
    let goalY = 0
    let activePart = -1
    let activeChapter = -1
    let shownStop = 2
    let previousIndex = -1
    let over = false
    let pointer: { id: number; x: number; y: number; ax: number; ay: number; moved: boolean } | null = null
    let pendingHover: PointerEvent | undefined
    const highlight = LENS_PARTS.map(() => 0)

    canvas.addEventListener(
      'webglcontextlost',
      (e) => {
        e.preventDefault()
        gsap.ticker.remove(draw)
        drawing = false
        pointer = null
        pendingHover = undefined
        scene?.dispose()
        scene = undefined
        setFallback(true)
      },
      { signal }
    )

    function invalidate() {
      if (!drawing) {
        drawing = true
        gsap.ticker.add(draw)
      }
    }

    function choose(i: number) {
      if (i === activePart) return
      activePart = i
      setSelected(i)
      invalidate()
    }

    function computeScrollProgress() {
      const rect = track!.getBoundingClientRect()
      const maxScroll = Math.max(1, rect.height - sticky!.clientHeight)
      const scrolled = -rect.top
      const next = clamp(scrolled / maxScroll, 0, 1) * scrollEnd
      if (next !== targetProgress) {
        if (!pointer) {
          const decay = Math.exp(-Math.abs(next - targetProgress) * 8)
          goalX *= decay
          goalY *= decay
        }
        if (over) {
          choose(-1)
          over = false
        }
        targetProgress = next
        invalidate()
      }
    }

    function updateAperture(lab: number) {
      const u = clamp((progress - depthStart) / depthSpan)
      const opening = clamp(lab / 0.42)
      const index = progress < depthStart ? 2 * (1 - opening * opening * (3 - 2 * opening)) : lastStop * u
      const nearest = Math.round(index)
      const f = apertureAt(index)
      if (index !== previousIndex) {
        if (tickRef.current) {
          tickRef.current.style.transform = `translate3d(${(index / lastStop) * 100}%,0,0)`
        }
        const blur = progress <= depthStart ? 1.596875 : 1.75 * (1.4 / f - 1.4 / 16)
        frameRef.current?.style.setProperty('--blur', Math.max(0, blur).toFixed(6))
        previousIndex = index
      }
      if (shownStop !== nearest) {
        shownStop = nearest
        setStopIdx(nearest)
      }
      return f
    }

    function draw(_time: number, delta: number) {
      const dt = clamp(delta / 1000, 0.001, 0.06)
      let moving = false
      const approach = (x: number, y: number, rate: number, tol = 0.00045) => {
        if (media.matches || Math.abs(y - x) < tol) return y
        moving = true
        return x + (y - x) * (1 - Math.exp(-rate * dt))
      }

      progress = approach(progress, targetProgress, 13, 0.00015)
      yaw = approach(yaw, goalX, pointer ? 27 : 14)
      pitch = approach(pitch, goalY, pointer ? 27 : 14)

      const [opened, lab] = stages(progress)
      const stopF = updateAperture(lab)
      const nextChapter = lab > 0.43 ? 2 : opened > 0.62 ? 1 : 0
      if (activeChapter !== nextChapter) {
        activeChapter = nextChapter
        if (nextChapter !== 1) choose(-1)
        setChapter(nextChapter)
      }

      const fadeSpan = portrait ? 0.31 : 0.15 + 0.16 * clamp((width / Math.max(1, height) - 1.65) / 0.5)
      const home = clamp(1 - opened / fadeSpan)
      const inside = clamp((opened - 0.66) * 4) * (1 - clamp(lab * 4))
      const sample = clamp((lab - 0.4) * 1.78)

      sticky!.style.setProperty('--apl-home', String(home))
      if (overviewRef.current) overviewRef.current.style.setProperty('--apl-home', String(home))
      if (breakdownRef.current) breakdownRef.current.style.setProperty('--apl-inspect', String(inside))
      if (labRef.current) labRef.current.style.setProperty('--apl-sample', String(sample))

      sticky!.dataset.view = String(nextChapter)
      sticky!.dataset.interactive = inside > 0.5 ? 'parts' : home > 0.4 ? 'home' : sample > 0.6 ? 'lab' : 'moving'

      if (pendingHover) {
        const idx = hit(pendingHover)
        pendingHover = undefined
        if (idx >= 0 || over) {
          choose(idx)
          over = idx >= 0
        }
      }

      for (let i = 0; i < LENS_PARTS.length; i++) {
        highlight[i] = approach(highlight[i], i === activePart ? inside : 0, 18)
      }

      if (width && height && scene && inViewport) {
        scene.render(width, height, progress, yaw, pitch, stopF, highlight, portrait)
        if (activePart >= 0) {
          const [px, py] = scene.center(activePart)
          sticky!.style.setProperty('--apl-pin-x', `${px}px`)
          sticky!.style.setProperty('--apl-pin-y', `${py}px`)
        }
        sticky!.dataset.ready = 'true'
      }

      if (!moving && !pendingHover) {
        gsap.ticker.remove(draw)
        drawing = false
      }
    }

    function hit(e: PointerEvent) {
      if (!scene || sticky!.dataset.interactive !== 'parts') return -1
      const rect = canvas!.getBoundingClientRect()
      return scene.hit(e.clientX - rect.left, e.clientY - rect.top)
    }

    function measure() {
      width = sticky!.clientWidth
      height = sticky!.clientHeight
      portrait = width <= height
      sticky!.dataset.portrait = String(portrait)
      computeScrollProgress()
      invalidate()
    }

    function scrollYFor(t: number) {
      const rect = track!.getBoundingClientRect()
      const trackTopDoc = rect.top + window.scrollY
      const maxScroll = Math.max(1, rect.height - sticky!.clientHeight)
      return Math.max(0, trackTopDoc + (maxScroll * t) / scrollEnd)
    }

    canvas.addEventListener(
      'pointerdown',
      (e) => {
        if (!scene || !e.isPrimary || e.button !== 0 || activeChapter === 2) return
        pendingHover = undefined
        pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, ax: yaw, ay: pitch, moved: false }
        canvas.setPointerCapture(e.pointerId)
      },
      { signal }
    )

    canvas.addEventListener(
      'pointermove',
      (e) => {
        if (!pointer) {
          if (e.pointerType === 'mouse' && activeChapter === 1) {
            pendingHover = e
            invalidate()
          }
          return
        }
        if (e.pointerId !== pointer.id) return
        const dx = e.clientX - pointer.x
        const dy = e.clientY - pointer.y
        if (!pointer.moved && Math.hypot(dx, dy) < 4) return
        pointer.moved = true
        over = false
        choose(-1)
        const k = 4.2 / Math.min(width, height)
        goalX = pointer.ax + dx * k
        goalY = clamp(pointer.ay + dy * k, -1.56, 1.2)
        invalidate()
      },
      { signal }
    )

    canvas.addEventListener(
      'pointerleave',
      () => {
        pendingHover = undefined
        if (!pointer && over) {
          choose(-1)
          over = false
        }
      },
      { signal }
    )

    canvas.addEventListener(
      'pointerup',
      (e) => {
        if (!pointer || e.pointerId !== pointer.id) return
        if (!pointer.moved && activeChapter === 1) {
          const i = hit(e)
          choose(i === activePart && !over ? -1 : i)
          over = false
        }
        pointer = null
      },
      { signal }
    )

    canvas.addEventListener('lostpointercapture', () => {
      pointer = null
    }, { signal })

    canvas.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Home') {
          e.preventDefault()
          goalX = 0
          goalY = 0
          choose(-1)
          invalidate()
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          const dir = e.key === 'ArrowLeft' ? -1 : 1
          if (activeChapter === 1) {
            choose((activePart < 0 ? (dir > 0 ? 0 : LENS_PARTS.length - 1) : activePart + dir + LENS_PARTS.length) % LENS_PARTS.length)
          } else {
            goalX += dir * 0.27
            invalidate()
          }
        }
      },
      { signal }
    )

    const ro = new ResizeObserver(measure)
    ro.observe(sticky)
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        inViewport = entry.isIntersecting
        if (inViewport) {
          computeScrollProgress()
          invalidate()
        }
      },
      { rootMargin: '200px 0px' }
    )
    io.observe(track)
    window.addEventListener('scroll', computeScrollProgress, { passive: true, signal })
    window.addEventListener('resize', measure, { passive: true, signal })

    apiRef.current = {
      go: (stageIndex: number) => {
        const t = stageTargets[clamp(stageIndex, 0, stageTargets.length - 1)]
        window.scrollTo({ top: Math.round(scrollYFor(t)), behavior: media.matches ? 'auto' : 'smooth' })
      },
      setStop: (i: number) => {
        const t = depthStart + (depthSpan * clamp(i, 0, lastStop)) / lastStop
        window.scrollTo({ top: Math.round(scrollYFor(t)), behavior: 'auto' })
        computeScrollProgress()
      },
      choose: (i: number) => {
        over = false
        choose(i)
      },
      reset: () => {
        goalX = 0
        goalY = 0
        choose(-1)
        if (activeChapter === 2) {
          const t = depthStart + (depthSpan * 2) / lastStop
          window.scrollTo({ top: Math.round(scrollYFor(t)), behavior: 'auto' })
          computeScrollProgress()
        }
        invalidate()
      },
    }

    measure()
    progress = targetProgress
    invalidate()

    return () => {
      abort.abort()
      ro.disconnect()
      io.disconnect()
      gsap.ticker.remove(draw)
      drawing = false
      scene?.dispose()
      apiRef.current = null
    }
  }, [])

  const current = selected >= 0 ? LENS_PARTS[selected] : null
  const cycle = (dir: number) => {
    const next = selected < 0 ? (dir > 0 ? 0 : LENS_PARTS.length - 1) : (selected + dir + LENS_PARTS.length) % LENS_PARTS.length
    apiRef.current?.choose(next)
  }

  return (
    <div ref={trackRef} className="apl-track" aria-label="Aperture 50mm F1.4 scroll-driven 3D lens experience">
      <div
        ref={stickyRef}
        className="apl-sticky"
        data-view={chapter}
        data-fallback={fallback}
      >
        <div className="apl-shadow" aria-hidden="true" />
        <div className="apl-shadow apl-rear-shadow" aria-hidden="true" />

        {fallback && (
          <img
            className="apl-fallback-img"
            src={chapter === 1 ? lensMedia['assembly.webp'] : lensMedia['lens.webp']}
            alt="50mm F1.4 camera lens"
          />
        )}

        <canvas
          ref={canvasRef}
          className="apl-canvas"
          tabIndex={chapter === 2 || fallback ? -1 : 0}
          role="img"
          aria-label={
            chapter === 0
              ? '50mm F1.4 prime lens. Drag to rotate or scroll to disassemble.'
              : chapter === 1
                ? 'Exploded 50mm F1.4 lens. Hover or tap a part to inspect.'
                : `Nine-blade iris at f/${stops[stopIdx]}`
          }
        />

        {/* Refined Editorial Stage Navigation */}
        <nav className="apl-stage-nav" aria-label="Lens experience stages">
          {STAGE_LABELS.map((label, i) => (
            <button
              key={label}
              type="button"
              className="apl-stage-btn"
              aria-current={i === chapter ? 'step' : undefined}
              onClick={() => apiRef.current?.go(i)}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* STAGE 01 — OVERVIEW */}
        <div ref={overviewRef} className="apl-overview" inert={chapter !== 0 ? ('' as unknown as boolean) : undefined}>
          <p className="apl-overline">OVERVIEW · PRECISION OPTICS</p>
          <h3 className="apl-hero-spec">
            50mm
            <span>F1.4</span>
          </h3>
          <p className="apl-overview-note">
            Six coated optical elements and a nine-blade curved diaphragm in a full-frame prime barrel.
          </p>
          <button
            type="button"
            className="apl-action"
            onClick={() => apiRef.current?.go(1)}
          >
            <span>Exploded view</span>
            <span aria-hidden="true">↓</span>
          </button>
        </div>

        {/* STAGE 02 — INSIDE THE LENS */}
        <div ref={breakdownRef} className="apl-breakdown" inert={chapter !== 1 ? ('' as unknown as boolean) : undefined}>
          <div className="apl-stage-head">
            <p className="apl-overline apl-overline-center">INSIDE THE LENS · EXPLODED VIEW</p>
          </div>
          {current && !fallback && <i className="apl-pin" aria-hidden="true" />}
          <div className="apl-inspect">
            <button
              type="button"
              className="apl-nav-btn"
              onClick={() => cycle(-1)}
              aria-label="Previous lens part"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <div className="apl-part-copy" aria-live="polite" aria-atomic="true">
              <span className="apl-part-meta">
                {selected >= 0 ? `Element ${String(selected + 1).padStart(2, '0')} / ${String(LENS_PARTS.length).padStart(2, '0')}` : '8 optical elements'}
              </span>
              <strong>{current ? current.name : 'Inside the lens'}</strong>
              <span className="apl-part-desc">{current ? current.info : 'Hover, tap, or use the arrows to inspect each optical element.'}</span>
            </div>
            <button
              type="button"
              className="apl-nav-btn"
              onClick={() => cycle(1)}
              aria-label="Next lens part"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* STAGE 03 — DEPTH OF FIELD */}
        <div ref={labRef} className="apl-lab" inert={chapter !== 2 ? ('' as unknown as boolean) : undefined}>
          <div className="apl-setting">
            <p className="apl-overline apl-overline-center">DEPTH OF FIELD · APERTURE</p>
            <output className="apl-fstop" aria-live="polite">f/{stops[stopIdx]}</output>
            <div className="apl-dial">
              <div className="apl-ticks" aria-hidden="true">
                {Array.from({ length: 43 }, (_, i) => (
                  <i key={i} className={i % 6 === 0 ? 'apl-major' : i % 3 === 0 ? 'apl-minor' : ''} />
                ))}
                <b ref={tickRef} />
              </div>
              <div className="apl-numbers">
                {stops.map((f, i) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={stopIdx === i}
                    aria-label={`Set f/${f}`}
                    onClick={() => apiRef.current?.setStop(i)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <input
                type="range"
                min="0"
                max="7"
                step="1"
                value={stopIdx}
                onChange={(e) => apiRef.current?.setStop(Number(e.currentTarget.value))}
                aria-label="Aperture"
                aria-valuetext={`f/${stops[stopIdx]}`}
              />
            </div>
            <p className="apl-dial-note">Scroll or drag the dial to change the depth of field.</p>
          </div>

          <DepthPhoto
            value={stopIdx}
            far={far}
            onFocusChange={setFar}
            frameRef={frameRef}
          />
        </div>

        {/* Bottom Hint & Reset (scroll progress UI removed) */}
        <div className="apl-footer-bar">
          <span className="apl-footer-hint">
            {chapter === 0 ? 'Scroll to explore · Drag to rotate' : chapter === 1 ? 'Scroll for depth of field' : 'Continue scrolling for gallery'}
          </span>
          <div className="apl-footer-right">
            <button
              type="button"
              className="apl-nav-btn apl-reset-btn"
              onClick={() => {
                apiRef.current?.reset()
                setFar(false)
              }}
              aria-label="Reset lens view"
              title="Reset view"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
