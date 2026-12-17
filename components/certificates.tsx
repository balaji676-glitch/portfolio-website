'use client'

import { Award } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { Modal } from '@/components/modal'
import { PillLink, pillButtonClass, Reveal, Section } from '@/components/section'
import { certificates, type Certificate } from '@/lib/portfolio-data'
import type { AccentName } from '@/lib/themes'

const certificateAccents: AccentName[] = ['ruby', 'pistachio', 'amber', 'cyan']

export function Certificates() {
  const [active, setActive] = useState<Certificate | null>(null)

  return (
    <Section id="certificates" eyebrow="Certificates" title="Certifications" accent="cyan">
      <ul className="grid gap-5 sm:grid-cols-2">
        {certificates.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 0.06} className="h-full">
            <li
              data-accent={certificateAccents[i % certificateAccents.length]}
              className="glass group relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl p-6 transition-colors hover:border-primary md:p-7"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full bg-mid/30 opacity-50 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Award className="size-5" aria-hidden />
                </span>
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium text-primary">{cert.issuer}</p>
                  <h3 className="font-display text-xl font-bold tracking-tight text-balance text-light">{cert.title}</h3>
                </div>
              </div>
              <div className="mt-auto">
                {cert.file ? (
                  <button type="button" onClick={() => setActive(cert)} className={pillButtonClass}>
                    Show certificate
                    <span className="sr-only">: {cert.title}</span>
                  </button>
                ) : (
                  cert.url && (
                    <PillLink href={cert.url} newTab>
                      Show certificate
                      <span className="sr-only">: {cert.title}</span>
                    </PillLink>
                  )
                )}
              </div>
            </li>
          </Reveal>
        ))}
      </ul>

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        title={active ? `${active.issuer}: ${active.title}` : ''}
        className="w-[min(94vw,56rem)]"
      >
        {active?.file &&
          (active.file.type === 'image' ? (
            <Image
              src={active.file.src}
              alt={`${active.title} certificate from ${active.issuer}`}
              width={1600}
              height={1130}
              className="h-auto w-full rounded-2xl"
            />
          ) : (
            <object data={active.file.src} type="application/pdf" className="h-[70svh] w-full rounded-2xl">
              <PillLink href={active.file.src}>Open certificate PDF</PillLink>
            </object>
          ))}
      </Modal>
    </Section>
  )
}
