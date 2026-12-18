import type { Metadata } from 'next'
import { DM_Sans, Space_Grotesk, Space_Mono } from 'next/font/google'
import { SiteFooter, SiteNav } from '@/components/site'
import { SpaceEffects } from '@/components/effects'
import { CustomCursor } from '@/components/custom-cursor'
import './globals.css'

const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const mono = Space_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['400', '700'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Vaibhavi J Hiremath — AI & ML',
    template: '%s | Vaibhavi J Hiremath',
  },
  description: 'AI/ML student in Bengaluru exploring computer vision, generative AI, and data science.',
  openGraph: {
    type: 'website',
    title: 'Vaibhavi J Hiremath — AI & ML',
    description: 'A portfolio orbit through projects, learning, and ideas in AI and machine learning.',
    images: [{
      url: '/images/vaibhavi-og.png',
      width: 1200,
      height: 630,
      alt: 'Vaibhavi J Hiremath — AI/ML · Computer Vision · Generative AI',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vaibhavi J Hiremath — AI & ML',
    description: 'A portfolio orbit through projects, learning, and ideas in AI and machine learning.',
    images: ['/images/vaibhavi-og.png'],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Vaibhavi J Hiremath',
    image: new URL('/images/vaibhavi-portrait.webp', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').toString(),
    email: 'vaib.raksh@gmail.com',
    address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' },
    sameAs: ['https://linkedin.com/in/vaibhavi-jagadeesh-hiremath', 'https://github.com/Vaib-raksh'],
    knowsAbout: ['Artificial intelligence', 'Machine learning', 'Computer vision', 'Generative AI', 'Data science'],
  }
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#top">Skip to content</a>
        <SpaceEffects />
        <SiteNav />
        <CustomCursor />
        <div id="top">{children}</div>
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  )
}
