import { Mail } from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '@/components/brand-icons'
import { PillLink, Reveal } from '@/components/section'
import { contact, site } from '@/lib/portfolio-data'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="px-5 pt-20 pb-10 md:px-8 md:pt-28">
      <Reveal className="glass relative mx-auto flex max-w-6xl flex-col items-center gap-8 overflow-hidden rounded-[2.5rem] px-6 py-16 text-center md:py-24">
        <div aria-hidden className="glow-ambient pointer-events-none absolute inset-0 -z-10" />
        <p className="text-sm font-medium tracking-widest text-light uppercase">Contact</p>
        <h2 id="contact-heading" className="font-display text-4xl font-bold tracking-tight text-balance md:text-6xl">
          {contact.heading}
        </h2>
        <a
          href={`mailto:${contact.email}`}
          className="font-display text-xl font-semibold break-all text-light underline decoration-primary/60 underline-offset-8 transition-colors hover:text-foreground md:text-3xl"
        >
          {contact.email}
        </a>
        <ul className="flex flex-wrap justify-center gap-3">
          <li>
            <PillLink href={`mailto:${contact.email}`} variant="primary">
              <Mail className="size-4" aria-hidden />
              Email me
            </PillLink>
          </li>
          <li>
            <PillLink href={contact.linkedin}>
              <Linkedin className="size-4" aria-hidden />
              LinkedIn
            </PillLink>
          </li>
          <li>
            <PillLink href={contact.github}>
              <Github className="size-4" aria-hidden />
              GitHub
            </PillLink>
          </li>
        </ul>
      </Reveal>
      <footer className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-2 text-sm text-muted-foreground md:flex-row">
        <p>
          {site.name}, {site.role}
        </p>
        <a href="#top" className="rounded-full px-3 py-1 hover:text-foreground">
          Back to top
        </a>
      </footer>
    </section>
  )
}
