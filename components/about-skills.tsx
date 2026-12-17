import { GraduationCap } from 'lucide-react'
import { Reveal, Section } from '@/components/section'
import { about } from '@/lib/portfolio-data'

export function AboutSkills() {
  const { education } = about
  return (
    <Section id="about" eyebrow={about.heading} title="Practical AI, built in Python." intro={about.intro}>
      <div className="grid gap-5 md:grid-cols-[1fr_1.6fr]">
        <Reveal className="glass flex flex-col gap-5 rounded-3xl p-6 md:p-8">
          <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-light">
            <GraduationCap className="size-5" aria-hidden />
          </span>
          <div className="flex flex-col gap-1">
            <p className="text-sm text-muted-foreground">{education.status}</p>
            <h3 className="font-display text-xl font-semibold text-balance">{education.degree}</h3>
            <p className="leading-relaxed text-muted-foreground">{education.institution}</p>
          </div>
          <p className="mt-auto inline-flex w-fit items-baseline gap-2 rounded-full bg-secondary px-4 py-2">
            <span className="text-sm text-muted-foreground">CGPA</span>
            <span className="font-display text-lg font-bold text-light">{education.cgpa}</span>
          </p>
        </Reveal>

        <Reveal delay={0.1} className="glass flex flex-col gap-6 rounded-3xl p-6 md:p-8">
          {about.skillGroups.map((group) => (
            <div key={group.name} className="flex flex-col gap-3">
              <h3 className="text-sm font-medium text-muted-foreground">{group.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-sm text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}
