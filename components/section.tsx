'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { AccentName } from '@/lib/themes'
import { cn } from '@/lib/utils'

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
  accent = 'lavender',
}: {
  id: string
  eyebrow: string
  title: string
  intro?: string
  children: React.ReactNode
  className?: string
  accent?: AccentName
}) {
  return (
    <section
      id={id}
      data-accent={accent}
      aria-labelledby={`${id}-heading`}
      className={cn('relative isolate scroll-mt-16 px-5 py-20 md:px-8 md:py-28', className)}
    >
      <div aria-hidden className="glow-section pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:gap-14">
        <Reveal className="flex flex-col gap-3">
          <p className="text-sm font-medium tracking-widest text-primary uppercase">{eyebrow}</p>
          <h2
            id={`${id}-heading`}
            className="font-display text-4xl font-bold tracking-tight text-balance text-light md:text-5xl"
          >
            {title}
          </h2>
          {intro && <p className="max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function PillLink({
  href,
  children,
  variant = 'glass',
  className,
  download,
  newTab,
}: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'glass'
  className?: string
  download?: string
  newTab?: boolean
}) {
  const external = newTab ?? /^https?:\/\//.test(href)
  return (
    <a
      href={href}
      download={download}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors',
        variant === 'primary'
          ? 'bg-primary text-primary-foreground hover:bg-light'
          : 'glass text-foreground hover:border-primary hover:bg-secondary',
        className,
      )}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}

export const solidPillButtonClass =
  'inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-light'

export const pillButtonClass =
  'glass inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-secondary'
