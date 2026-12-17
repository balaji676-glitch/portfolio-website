import { Mail } from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '@/components/brand-icons'
import { PillLink, Reveal } from '@/components/section'
import { contact, site } from '@/lib/portfolio-data'

const gradientText = 'bg-linear-to-r from-lavender to-ruby bg-clip-text text-transparent'

export function Contact() {
  return (
    <section
      id="contact"
      data-accent="lavender"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 px-5 pt-20 pb-10 md:px-8 md:pt-28"
    >
      <Reveal className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-linear-to-r from-lavender to-ruby p-px">
        <div className="relative isolate flex flex-col items-center gap-8 overflow-hidden rounded-[calc(2.5rem-1px)] bg-background px-6 py-16 text-center md:py-24">
          <div aria-hidden className="glow-contact pointer-events-none absolute inset-0 -z-10" />
          <p className={`text-sm font-medium tracking-widest uppercase ${gradientText}`}>Contact</p>
          <h2
            id="contact-heading"
            className={`font-display text-4xl font-bold tracking-tight text-balance md:text-6xl ${gradientText}`}
          >
            {contact.heading}
          </h2>
          <a
            href={`mailto:${contact.email}`}
            className="font-display text-xl font-semibold break-all text-foreground underline decoration-ruby underline-offset-8 transition-colors hover:text-light md:text-3xl"
          >
            {contact.email}
          </a>
          <ul className="flex flex-wrap justify-center gap-3">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-linear-to-r from-lavender to-ruby px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
              >
                <Mail className="size-4" aria-hidden />
                Email me
              </a>
            </li>
            <li>
              <PillLink href={contact.linkedin}>
                <Linkedin className="size-4 text-lavender" aria-hidden />
                LinkedIn
              </PillLink>
            </li>
            <li>
              <PillLink href={contact.github}>
                <Github className="size-4 text-ruby" aria-hidden />
                GitHub
              </PillLink>
            </li>
          </ul>
        </div>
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
