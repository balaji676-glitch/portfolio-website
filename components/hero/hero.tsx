'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useTheme } from '@/components/theme-provider'
import { heroActions, site } from '@/lib/portfolio-data'
import { themes } from '@/lib/themes'
import { cn } from '@/lib/utils'
import { ParticlePortrait, type IntroClock } from './particle-portrait'

const INTRO_KEY = 'balaji-intro-played'
const BACKDROP_AT = 2000
const TEXT_AT = 2600
const INTRO_END = 3500

type Mode = 'pending' | 'particles' | 'static'
type Stage = 'spark' | 'forming' | 'backdrop' | 'complete'

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export function Hero() {
  const { theme } = useTheme()
  const [mode, setMode] = useState<Mode>('pending')
  const [stage, setStage] = useState<Stage>('spark')
  const [playingIntro, setPlayingIntro] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [count, setCount] = useState(25000)
  const clock = useRef<IntroClock>({ start: Number.POSITIVE_INFINITY })
  const photoRef = useRef<HTMLImageElement>(null)
  const timers = useRef<number[]>([])

  const finishIntro = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    clock.current.start = performance.now() - INTRO_END
    setStage('complete')
    setPlayingIntro(false)
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {}
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !supportsWebGL()) {
      setMode('static')
      setStage('complete')
      return
    }
    setCount(window.matchMedia('(max-width: 767px), (pointer: coarse)').matches ? 8000 : 25000)
    let played = false
    try {
      played = sessionStorage.getItem(INTRO_KEY) === '1'
    } catch {}
    setMode('particles')
    if (played) {
      clock.current.start = Number.NEGATIVE_INFINITY
      setStage('complete')
    } else {
      setPlayingIntro(true)
    }
    return () => timers.current.forEach(clearTimeout)
  }, [])

  const handleReady = useCallback(() => {
    if (!playingIntro) return
    clock.current.start = performance.now()
    timers.current.push(
      window.setTimeout(() => setStage('forming'), 600),
      window.setTimeout(() => setStage('backdrop'), BACKDROP_AT),
      window.setTimeout(() => setStage('complete'), TEXT_AT),
      window.setTimeout(finishIntro, INTRO_END),
    )
  }, [playingIntro, finishIntro])

  const showBackdrop = stage === 'backdrop' || stage === 'complete'
  const showText = stage === 'complete'
  const showSpark = mode === 'particles' && playingIntro && stage === 'spark'

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-svh items-center overflow-hidden px-5 pt-28 pb-16 md:px-8"
    >
      <div aria-hidden className="glow-ambient pointer-events-none absolute inset-0 -z-20" />

      <div
        aria-hidden
        className={cn(
          'font-condensed pointer-events-none absolute inset-x-0 top-[30%] -z-10 text-center leading-none font-extrabold tracking-tight text-deep transition-all duration-[1400ms] ease-out select-none md:top-1/2 md:-translate-y-1/2',
          'text-[27vw] md:text-[22vw]',
          showBackdrop ? 'scale-100 opacity-70' : 'scale-95 opacity-0',
        )}
      >
        {site.backdropWord}
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[1.05fr_1fr] md:gap-6">
        <div className="order-2 flex flex-col items-start gap-6 md:order-1">
          <motion.div
            initial={false}
            animate={showText ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            <p className="glass inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-sm text-light">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden />
              {site.role}
            </p>
            <h1
              id="hero-heading"
              className="font-display text-6xl leading-[0.95] font-bold tracking-tight text-balance sm:text-7xl lg:text-8xl"
            >
              {site.name}
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
              {site.tagline}
            </p>
          </motion.div>

          <motion.ul
            initial={false}
            animate={showText ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.7, delay: showText ? 0.15 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-3"
          >
            {heroActions.map((action, i) => (
              <li key={action.href}>
                <a
                  href={action.href}
                  tabIndex={showText ? undefined : -1}
                  className={cn(
                    'inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold transition-all',
                    i === 0
                      ? 'bg-primary text-primary-foreground hover:bg-light'
                      : 'glass text-foreground hover:bg-secondary',
                  )}
                >
                  {action.label}
                  {i === 0 && <ArrowRight className="size-4" aria-hidden />}
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="order-1 flex flex-col items-center gap-5 md:order-2">
          <div
            className="relative aspect-[84/100] w-[min(72vw,22rem)] md:w-[min(40vw,30rem)]"
            style={{ maxHeight: '70svh' }}
          >
            <Image
              ref={photoRef}
              src={site.photo.src}
              alt={site.photo.alt}
              width={site.photo.width}
              height={site.photo.height}
              priority
              className={cn(
                'absolute inset-0 size-full rounded-[2rem] object-cover',
                mode === 'static' ? 'opacity-100' : 'opacity-0',
              )}
              style={{
                maskImage: 'radial-gradient(85% 80% at 50% 42%, #000 60%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(85% 80% at 50% 42%, #000 60%, transparent 100%)',
              }}
            />

            {mode === 'particles' && (
              <ParticlePortrait
                src={site.photo.src}
                aspect={site.photo.width / site.photo.height}
                count={count}
                clock={clock}
                revealed={revealed}
                palette={themes[theme]}
                photoRef={photoRef}
                onReady={handleReady}
              />
            )}

            <AnimatePresence>
              {showSpark && (
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 1.6 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.span
                    className="absolute size-28 rounded-full border border-light/40"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                  <span
                    className="size-2.5 rounded-full bg-light"
                    style={{ boxShadow: '0 0 18px 6px var(--primary), 0 0 50px 18px var(--mid)' }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {mode === 'particles' && (
            <motion.button
              type="button"
              initial={false}
              animate={showText ? { opacity: 1 } : { opacity: 0 }}
              aria-pressed={revealed}
              tabIndex={showText ? undefined : -1}
              onClick={() => setRevealed((v) => !v)}
              className="glass inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium text-light transition-colors hover:bg-secondary"
            >
              <Sparkles className="size-4" aria-hidden />
              {revealed ? 'Back to particles' : 'Reveal'}
            </motion.button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {playingIntro && (
          <motion.button
            type="button"
            onClick={finishIntro}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass fixed right-5 bottom-5 z-40 rounded-full px-5 py-2.5 text-sm font-medium text-foreground hover:bg-secondary"
          >
            Skip intro
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  )
}
