import { Award } from 'lucide-react'
import { PillLink, Reveal, Section } from '@/components/section'
import { experience } from '@/lib/portfolio-data'

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Internships" accent="pistachio">
      <ol className="relative flex flex-col gap-6 border-l border-border pl-6 md:pl-10">
        {experience.map((item, i) => (
          <li key={item.id} className="relative">
            <span
              aria-hidden
              className="absolute top-7 -left-[1.95rem] size-3 rounded-full bg-primary ring-4 ring-background md:-left-[2.95rem]"
              style={{ boxShadow: '0 0 16px var(--primary)' }}
            />
            <Reveal delay={i * 0.08} className="glass flex flex-col gap-4 rounded-3xl p-6 md:flex-row md:items-center md:justify-between md:gap-8 md:p-7">
              <div className="flex flex-col gap-1.5">
                <time dateTime={item.dateTime} className="text-sm font-medium text-primary">
                  {item.date}
                </time>
                <h3 className="font-display text-xl font-bold tracking-tight text-light md:text-2xl">
                  {item.role}
                  <span className="font-normal text-muted-foreground"> at {item.company}</span>
                </h3>
                <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">{item.summary}</p>
              </div>
              <PillLink href={item.certificateUrl} newTab className="w-fit shrink-0">
                <Award className="size-4 text-primary" aria-hidden />
                Show certificate
                <span className="sr-only">for {item.company}</span>
              </PillLink>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
