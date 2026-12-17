import { AboutSkills } from '@/components/about-skills'
import { Certificates } from '@/components/certificates'
import { Contact } from '@/components/contact'
import { Experience } from '@/components/experience'
import { Hero } from '@/components/hero/hero'
import { Projects } from '@/components/projects'
import { Resume } from '@/components/resume'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <AboutSkills />
        <Projects />
        <Experience />
        <Certificates />
        <Resume />
        <Contact />
      </main>
      <noscript>
        <style>{'#top [style*="opacity"]{opacity:1!important;transform:none!important}'}</style>
      </noscript>
    </>
  )
}
