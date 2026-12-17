import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Figtree } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { contact, site } from '@/lib/portfolio-data'
import { THEME_STORAGE_KEY, themeOrder } from '@/lib/themes'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['wdth', 'opsz'],
  variable: '--font-bricolage',
  display: 'swap',
})

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
})

const title = `${site.name} | ${site.role}`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  keywords: [
    'P. Balaji',
    'AI/ML Developer',
    'Generative AI',
    'LLM',
    'RAG',
    'Prompt Engineering',
    'LangChain',
    'Python',
    'Portfolio',
  ],
  authors: [{ name: site.name, url: contact.github }],
  creator: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    title,
    description: site.tagline,
    url: '/',
    siteName: `${site.name} Portfolio`,
    images: [{ url: site.photo.src, width: site.photo.width, height: site.photo.height, alt: site.photo.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: site.tagline,
    images: [site.photo.src],
  },
  robots: { index: true, follow: true },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0D0822',
  width: 'device-width',
  initialScale: 1,
}

const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(${JSON.stringify(
  themeOrder,
)}.indexOf(t)>-1){document.documentElement.dataset.theme=t;}}catch(e){}})();`

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  description: site.description,
  email: `mailto:${contact.email}`,
  image: site.photo.src,
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Anand Institute of Higher Technology' },
  sameAs: [contact.linkedin, contact.github],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-theme="lavender"
      suppressHydrationWarning
      className={`${bricolage.variable} ${figtree.variable} bg-background`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
