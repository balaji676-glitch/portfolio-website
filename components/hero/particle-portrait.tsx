'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { ThemePalette } from '@/lib/themes'

export type IntroClock = { start: number }

type ParticlePortraitProps = {
  src: string
  aspect: number
  count: number
  clock: React.RefObject<IntroClock>
  revealed: boolean
  palette: ThemePalette
  photoRef: React.RefObject<HTMLImageElement | null>
  onReady?: () => void
}

/** Intro timing in ms, shared with the hero overlay. */
export const FORMATION_START = 600
export const FORMATION_DURATION = 1900

// Head-and-shoulders silhouette traced on the 840x1000 portrait crop.
const SILHOUETTE: [number, number][] = [
  [300, 95], [360, 58], [420, 46], [490, 53], [550, 88], [582, 143], [590, 210], [572, 268],
  [562, 340], [550, 420], [532, 470], [562, 520], [642, 560], [716, 596], [752, 662], [772, 760],
  [786, 1000], [40, 1000], [46, 780], [66, 650], [110, 598], [200, 558], [276, 514], [330, 466],
  [338, 410], [306, 366], [287, 330], [289, 285], [308, 262], [274, 214], [270, 150],
]

const vertexShader = /* glsl */ `
  attribute vec3 aTarget;
  attribute vec3 aDir;
  attribute float aRand;
  attribute float aLum;

  uniform float uProgress;
  uniform float uDissolve;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseStrength;
  uniform float uSize;
  uniform vec3 uColorDeep;
  uniform vec3 uColorAccent;
  uniform vec3 uColorLight;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float burstOut = smoothstep(0.0, 0.32, uProgress);
    vec3 burst = aDir * (0.35 + aRand * 1.25) * burstOut;

    float delay = 0.22 + aRand * 0.38;
    float t = clamp((uProgress - delay) / 0.4, 0.0, 1.0);
    float e = 1.0 - pow(1.0 - t, 3.0);
    vec3 pos = mix(burst, aTarget, e);

    pos.x += sin(uTime * 0.6 + aRand * 40.0) * 0.004;
    pos.y += cos(uTime * 0.5 + aRand * 30.0) * 0.004;

    float dis = clamp(uDissolve * 1.5 - aRand * 0.5, 0.0, 1.0);
    float disE = dis * dis;
    pos += aDir * disE * (0.25 + aRand * 0.9);
    pos.y += disE * 0.25 * aRand;

    vec2 diff = pos.xy - uMouse;
    float dist = length(diff);
    float push = smoothstep(0.32, 0.0, dist) * uMouseStrength;
    pos.xy += (diff / max(dist, 0.0001)) * push * (0.08 + aRand * 0.1);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.7 + aLum * 0.7) * (1.0 + push * 0.6);

    vec3 c = mix(uColorDeep, uColorAccent, smoothstep(0.0, 0.45, aLum));
    c = mix(c, uColorLight, smoothstep(0.55, 1.0, aLum));
    vColor = c;
    float appear = smoothstep(0.0, 0.06, uProgress);
    vAlpha = (0.28 + aLum * 0.62) * appear * (1.0 - dis);
  }
`

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, vAlpha * soft);
  }
`

function samplePortrait(img: HTMLImageElement, aspect: number, count: number) {
  const w = 210
  const h = Math.round(w / aspect)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!

  ctx.drawImage(img, 0, 0, w, h)
  const pixels = ctx.getImageData(0, 0, w, h).data

  ctx.clearRect(0, 0, w, h)
  ctx.filter = 'blur(2px)'
  ctx.fillStyle = '#fff'
  const sx = w / 840
  const sy = h / 1000
  ctx.beginPath()
  SILHOUETTE.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x * sx, y * sy) : ctx.lineTo(x * sx, y * sy)))
  ctx.closePath()
  ctx.fill()
  const mask = ctx.getImageData(0, 0, w, h).data

  const lum = new Float32Array(w * h)
  for (let i = 0; i < w * h; i++) {
    lum[i] = (pixels[i * 4] * 0.299 + pixels[i * 4 + 1] * 0.587 + pixels[i * 4 + 2] * 0.114) / 255
  }

  const weights = new Float32Array(w * h)
  const features = new Float32Array(w * h)
  let total = 0
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x
      const m = mask[i * 4 + 3] / 255
      if (m < 0.02) continue
      const gx = lum[i + 1] - lum[i - 1]
      const gy = lum[i + w] - lum[i - w]
      const edge = Math.min(1, Math.sqrt(gx * gx + gy * gy) * 4)
      const l = lum[i]
      features[i] = Math.min(1, l * 1.15 + edge * 0.55)
      const weight = m * (0.3 + l * 0.9 + edge * 1.1)
      weights[i] = weight
      total += weight
    }
  }

  const cdf = new Float32Array(w * h)
  let acc = 0
  for (let i = 0; i < w * h; i++) {
    acc += weights[i] / total
    cdf[i] = acc
  }

  const targets = new Float32Array(count * 3)
  const dirs = new Float32Array(count * 3)
  const rands = new Float32Array(count)
  const lums = new Float32Array(count)

  for (let p = 0; p < count; p++) {
    const r = Math.random()
    let lo = 0
    let hi = cdf.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (cdf[mid] < r) lo = mid + 1
      else hi = mid
    }
    const px = (lo % w) + Math.random()
    const py = Math.floor(lo / w) + Math.random()

    targets[p * 3] = (px / w - 0.5) * 2 * aspect
    targets[p * 3 + 1] = -(py / h - 0.5) * 2
    targets[p * 3 + 2] = 0

    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    dirs[p * 3] = Math.sin(phi) * Math.cos(theta)
    dirs[p * 3 + 1] = Math.sin(phi) * Math.sin(theta)
    dirs[p * 3 + 2] = Math.cos(phi)

    rands[p] = Math.random()
    lums[p] = features[lo]
  }

  return { targets, dirs, rands, lums }
}

export function ParticlePortrait({
  src,
  aspect,
  count,
  clock,
  revealed,
  palette,
  photoRef,
  onReady,
}: ParticlePortraitProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const revealedRef = useRef(revealed)
  const paletteRef = useRef(palette)
  const onReadyRef = useRef(onReady)

  revealedRef.current = revealed
  paletteRef.current = palette
  onReadyRef.current = onReady

  useEffect(() => {
    const wrapper = wrapperRef.current
    const box = wrapper?.parentElement
    if (!wrapper || !box) return

    let disposed = false
    let raf = 0
    let visible = true
    const cleanups: (() => void)[] = []

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    const canvas = renderer.domElement
    canvas.setAttribute('aria-hidden', 'true')
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.display = 'block'
    wrapper.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10)

    const uniforms = {
      uProgress: { value: 0 },
      uDissolve: { value: revealedRef.current ? 1 : 0 },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(99, 99) },
      uMouseStrength: { value: 0 },
      uSize: { value: 2 },
      uColorDeep: { value: new THREE.Color(paletteRef.current.mid) },
      uColorAccent: { value: new THREE.Color(paletteRef.current.accent) },
      uColorLight: { value: new THREE.Color(paletteRef.current.light) },
    }

    const geometry = new THREE.BufferGeometry()
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const points = new THREE.Points(geometry, material)
    points.frustumCulled = false
    scene.add(points)

    let boxRect = box.getBoundingClientRect()
    const resize = () => {
      const canvasRect = wrapper.getBoundingClientRect()
      boxRect = box.getBoundingClientRect()
      if (!canvasRect.width || !boxRect.height) return
      renderer.setSize(canvasRect.width, canvasRect.height, false)
      const k = 2 / boxRect.height
      const cx = boxRect.left + boxRect.width / 2
      const cy = boxRect.top + boxRect.height / 2
      camera.left = (canvasRect.left - cx) * k
      camera.right = (canvasRect.right - cx) * k
      camera.top = (cy - canvasRect.top) * k
      camera.bottom = (cy - canvasRect.bottom) * k
      camera.updateProjectionMatrix()
      uniforms.uSize.value = Math.max(1.4, boxRect.height / 330) * renderer.getPixelRatio()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrapper)
    cleanups.push(() => ro.disconnect())

    const pointer = { x: 0, y: 0, active: false }
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0]
      if (!t) return
      pointer.x = t.clientX
      pointer.y = t.clientY
      pointer.active = true
    }
    const onLeave = () => {
      pointer.active = false
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('touchstart', onTouch, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    window.addEventListener('touchend', onLeave, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    cleanups.push(() => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('touchend', onLeave)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    })

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(tick)
    })
    io.observe(wrapper)
    cleanups.push(() => io.disconnect())

    const target = { deep: new THREE.Color(), accent: new THREE.Color(), light: new THREE.Color() }
    const started = performance.now()

    function tick(now: number) {
      raf = 0
      if (disposed) return
      if (!visible || document.hidden) return

      const elapsed = now - clock.current.start
      uniforms.uProgress.value = Math.min(1, Math.max(0, (elapsed - FORMATION_START) / FORMATION_DURATION))
      uniforms.uTime.value = (now - started) / 1000

      const dissolveTarget = revealedRef.current ? 1 : 0
      uniforms.uDissolve.value += (dissolveTarget - uniforms.uDissolve.value) * 0.06
      if (Math.abs(dissolveTarget - uniforms.uDissolve.value) < 0.001) uniforms.uDissolve.value = dissolveTarget
      if (photoRef.current) {
        const d = uniforms.uDissolve.value
        photoRef.current.style.opacity = String(Math.min(1, Math.max(0, (d - 0.15) / 0.75)))
      }

      boxRect = box!.getBoundingClientRect()
      const k = 2 / boxRect.height
      const mx = (pointer.x - (boxRect.left + boxRect.width / 2)) * k
      const my = ((boxRect.top + boxRect.height / 2) - pointer.y) * k
      uniforms.uMouse.value.set(mx, my)
      const strengthTarget = pointer.active ? 1 : 0
      uniforms.uMouseStrength.value += (strengthTarget - uniforms.uMouseStrength.value) * 0.08

      const p = paletteRef.current
      target.deep.set(p.mid)
      target.accent.set(p.accent)
      target.light.set(p.light)
      uniforms.uColorDeep.value.lerp(target.deep, 0.08)
      uniforms.uColorAccent.value.lerp(target.accent, 0.08)
      uniforms.uColorLight.value.lerp(target.light, 0.08)

      renderer.render(scene, camera)
      raf = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      if (!document.hidden && visible && !raf) raf = requestAnimationFrame(tick)
    }
    document.addEventListener('visibilitychange', onVisibility)
    cleanups.push(() => document.removeEventListener('visibilitychange', onVisibility))

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.decoding = 'async'
    img.onload = () => {
      if (disposed) return
      const { targets, dirs, rands, lums } = samplePortrait(img, aspect, count)
      geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
      geometry.setAttribute('aTarget', new THREE.BufferAttribute(targets, 3))
      geometry.setAttribute('aDir', new THREE.BufferAttribute(dirs, 3))
      geometry.setAttribute('aRand', new THREE.BufferAttribute(rands, 1))
      geometry.setAttribute('aLum', new THREE.BufferAttribute(lums, 1))
      onReadyRef.current?.()
      if (!raf) raf = requestAnimationFrame(tick)
    }
    img.src = src

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      cleanups.forEach((fn) => fn())
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      canvas.remove()
    }
  }, [src, aspect, count, clock, photoRef])

  return <div ref={wrapperRef} className="pointer-events-none absolute -inset-x-[22%] -inset-y-[14%]" />
}
