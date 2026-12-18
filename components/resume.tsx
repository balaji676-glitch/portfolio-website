import { Download, Maximize2 } from 'lucide-react'
import { PillLink, Reveal, Section } from '@/components/section'
import { resume } from '@/lib/portfolio-data'

export function Resume() {
  return (
    <Section id="resume" eyebrow="Resume" title="The one-page version" accent="amber">
      <Reveal className="glass flex flex-col gap-4 rounded-3xl p-3 md:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-1">
          <p className="text-sm text-muted-foreground">{resume.fileName}</p>
          <div className="flex flex-wrap gap-2">
            <PillLink href={resume.src} newTab>
              <Maximize2 className="size-4 text-primary" aria-hidden />
              Open full screen
            </PillLink>
            <PillLink href={resume.src} download={resume.fileName} variant="primary">
              <Download className="size-4" aria-hidden />
              Download
            </PillLink>
          </div>
        </div>
        <object
          data={`${resume.src}#view=FitH`}
          type="application/pdf"
          aria-label="Resume preview"
          className="h-[75svh] min-h-[28rem] w-full rounded-2xl bg-light"
        >
          <div className="flex h-full flex-col items-center justify-center gap-4 rounded-2xl bg-secondary p-8 text-center">
            <p className="text-muted-foreground">Your browser can&apos;t preview PDFs inline.</p>
            <PillLink href={resume.src} variant="primary">
              Open resume
            </PillLink>
          </div>
        </object>
      </Reveal>
    </Section>
  )
}
