'use client'

import { Award } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { Modal } from '@/components/modal'
import { PillLink, pillButtonClass, Reveal, Section } from '@/components/section'
import { certificates, type Certificate } from '@/lib/portfolio-data'

export function Certificates() {
  const [active, setActive] = useState<Certificate | null>(null)

  return (
    <Section id="certificates" eyebrow="Certificates" title="Certifications">
      <ul className="grid gap-5 sm:grid-cols-2">
        {certificates.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 0.06} className="h-full">
            <li className="glass flex h-full flex-col gap-5 rounded-3xl p-6 md:p-7">
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-light">
                  <Award className="size-5" aria-hidden />
                </span>
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium text-light">{cert.issuer}</p>
                  <h3 className="font-display text-xl font-bold tracking-tight text-balance">{cert.title}</h3>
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
                    <PillLink href={cert.url}>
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
