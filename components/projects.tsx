'use client'

import { GithubIcon as Github } from '@/components/brand-icons'
import { useState } from 'react'
import { Modal } from '@/components/modal'
import { PillLink, Reveal, Section, solidPillButtonClass } from '@/components/section'
import { projects, type Project } from '@/lib/portfolio-data'
import type { AccentName } from '@/lib/themes'
import { cn } from '@/lib/utils'

const projectAccents: AccentName[] = ['ruby', 'pistachio', 'lavender']

export function Projects() {
  const [active, setActive] = useState<Project | null>(null)
  const activeIndex = active ? projects.findIndex((p) => p.id === active.id) : 0

  return (
    <Section id="projects" eyebrow="Projects" title="What I've built" accent="ruby">
      <ul className="grid gap-5 md:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.08} className="h-full">
            <li
              data-accent={projectAccents[i % projectAccents.length]}
              className="glass group relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl p-6 transition-colors hover:border-primary md:p-7"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-mid/30 opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium text-primary">{project.tagline}</p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-light">{project.name}</h3>
                <p className="leading-relaxed text-pretty text-muted-foreground">{project.summary}</p>
              </div>
              <ul className="flex flex-wrap gap-1.5" aria-label={`${project.name} stack`}>
                {project.stack.map((tech) => (
                  <li key={tech} className="rounded-full bg-secondary px-3 py-1 text-xs text-foreground">
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActive(project)}
                  className={solidPillButtonClass}
                >
                  View details
                  <span className="sr-only">for {project.name}</span>
                </button>
                {project.codeUrl && (
                  <PillLink href={project.codeUrl}>
                    <Github className="size-4" aria-hidden />
                    View code
                  </PillLink>
                )}
              </div>
            </li>
          </Reveal>
        ))}
      </ul>

      <Modal open={active !== null} onClose={() => setActive(null)} title={active?.name ?? ''}>
        {active && (
          <div data-accent={projectAccents[activeIndex % projectAccents.length]} className="flex flex-col gap-5">
            <p className="text-primary">{active.tagline}</p>
            {active.role && <p className="text-sm text-muted-foreground">Role: {active.role}</p>}
            <ul className="flex flex-col gap-3">
              {active.details.map((d) => (
                <li key={d} className="flex gap-3 leading-relaxed">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-1.5" aria-label="Stack">
              {active.stack.map((tech) => (
                <li key={tech} className="rounded-full bg-secondary px-3 py-1 text-xs">
                  {tech}
                </li>
              ))}
            </ul>
            {active.codeUrl && (
              <PillLink href={active.codeUrl} variant="primary" className="w-fit">
                <Github className="size-4" aria-hidden />
                View code on GitHub
              </PillLink>
            )}
          </div>
        )}
      </Modal>
    </Section>
  )
}
