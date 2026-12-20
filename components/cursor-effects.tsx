'use client'

import { useEffect, useRef } from 'react'

type Particle = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number }

const INTERACTIVE = 'a, button, [role="button"], summary'
const CARD = '.glass.rounded-3xl'

export function CursorEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    if (!fine || reduced || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const mouse = { x: -100, y: -100, seen: false }
    const ring = { x: -100, y: -100, r: 16 }
    let targetR = 16
    let color = '#9671F6'
    let lastColorCheck = 0
    let lastX = 0
    let lastY = 0
    let raf = 0
    let running = false
    let magnet: HTMLElement | null = null
    let card: HTMLElement | null = null
    const particles: Particle[] = []

    const clearMagnet = () => {
      if (magnet) magnet.style.transform = ''
      magnet = null
    }
    const clearCard = () => {
      if (card) {
        card.style.removeProperty('--mx')
        card.style.removeProperty('--my')
        if (card.tagName === 'LI') card.style.transform = ''
      }
      card = null
    }

    const spawn = (x: number, y: number, n: number, speed: number) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2
        const v = Math.random() * speed
        particles.push({
          x, y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v,
          life: 0,
          max: 380 + Math.random() * 220,
          size: 1 + Math.random() * 2,
        })
      }
      if (particles.length > 160) particles.splice(0, particles.length - 160)
    }

    const start = () => {
      if (running) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!mouse.seen) {
        mouse.seen = true
        ring.x = mouse.x
        ring.y = mouse.y
        lastX = mouse.x
        lastY = mouse.y
      }
      const target = e.target as Element | null
      const now = performance.now()
      if (now - lastColorCheck > 80 && target) {
        lastColorCheck = now
        const host = target.closest('[data-accent]')
        if (host) {
          const c = getComputedStyle(host).getPropertyValue('--primary').trim()
          if (c) color = c
        }
      }

      const interactive = target?.closest<HTMLElement>(INTERACTIVE) ?? null
      targetR = interactive ? 26 : 16
      if (interactive !== magnet) clearMagnet()
      if (interactive) {
        magnet = interactive
        const r = interactive.getBoundingClientRect()
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.18
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.25
        interactive.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`
      }

      const nextCard = target?.closest<HTMLElement>(CARD) ?? null
      if (nextCard !== card) clearCard()
      if (nextCard) {
        card = nextCard
        const r = nextCard.getBoundingClientRect()
        const px = e.clientX - r.left
        const py = e.clientY - r.top
        nextCard.style.setProperty('--mx', `${px}px`)
        nextCard.style.setProperty('--my', `${py}px`)
        if (nextCard.tagName === 'LI') {
          const rx = (0.5 - py / r.height) * 4
          const ry = (px / r.width - 0.5) * 4
          nextCard.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
        }
      }

      const dist = Math.hypot(mouse.x - lastX, mouse.y - lastY)
      if (dist > 6) {
        spawn(mouse.x, mouse.y, Math.min(3, Math.ceil(dist / 14)), 0.05)
        lastX = mouse.x
        lastY = mouse.y
      }
      start()
    }

    const onDown = () => {
      spawn(mouse.x, mouse.y, 16, 0.28)
      start()
    }
    const onLeave = () => {
      mouse.seen = false
      mouse.x = mouse.y = -100
      clearMagnet()
      clearCard()
      start()
    }

    let last = performance.now()
    const frame = (t: number) => {
      const dt = Math.min(t - last, 40)
      last = t
      ctx.clearRect(0, 0, w, h)

      ring.x += (mouse.x - ring.x) * 0.2
      ring.y += (mouse.y - ring.y) * 0.2
      ring.r += (targetR - ring.r) * 0.2

      ctx.globalCompositeOperation = 'lighter'
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.life += dt
        if (p.life >= p.max) {
          particles.splice(i, 1)
          continue
        }
        p.x += p.vx * dt
        p.y += p.vy * dt
        const a = 1 - p.life / p.max
        ctx.globalAlpha = a * 0.7
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * (0.4 + a * 0.6), 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalCompositeOperation = 'source-over'

      if (mouse.seen) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 22)
        g.addColorStop(0, color)
        g.addColorStop(1, 'transparent')
        ctx.globalAlpha = 0.35
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 22, 0, Math.PI * 2)
        ctx.fill()

        ctx.globalAlpha = 0.9
        ctx.strokeStyle = color
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2)
        ctx.stroke()

        ctx.globalAlpha = 1
        ctx.fillStyle = '#fff'
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 2.2, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      const settled =
        Math.abs(mouse.x - ring.x) < 0.4 && Math.abs(mouse.y - ring.y) < 0.4 && Math.abs(targetR - ring.r) < 0.4
      if (particles.length === 0 && settled) {
        running = false
        return
      }
      raf = requestAnimationFrame(frame)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      clearMagnet()
      clearCard()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] size-full"
    />
  )
}
