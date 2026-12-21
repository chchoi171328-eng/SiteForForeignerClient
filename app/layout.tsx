import sitemap from './sitemap'
import { CONTACT_INFO } from '@/constants'
import type { Metadata } from 'next'
import ConsultationShortcut from '../components/ConsultationShortcut'
import { Cinzel, Lato } from 'next/font/google'
import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import BackToTop from '../components/BackToTop'
import GoogleAnalytics from '../components/GoogleAnalytics'
import PhoneClickTracker from '../components/PhoneClickTracker'

const cinzel = Cinzel({ subsets: ['latin'], variable: '--font-cinzel' })
const lato = Lato({ subsets: ['latin'], weight: ['300', '400', '700'], variable: '--font-lato' })

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: 'SOL & LUNA Law Firm',
  image: 'https://www.lsfp.co.kr/assets/logo.png',
  '@id': 'https://www.lsfp.co.kr',
  url: 'https://www.lsfp.co.kr',
  alternateName: '법무법인 명',
  sameAs: [CONTACT_INFO.KOREAN_SITE],
  telephone: '+82-31-658-6100',
  email: CONTACT_INFO.EMAIL,
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '5F, SJ Plaza, 1029-1 Pyeongnam-ro',
    addressLocality: 'Pyeongtaek-si',
    addressRegion: 'Gyeonggi-do',
    addressCountry: 'KR'
  }
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.lsfp.co.kr'),
  verification: { other: { 'msvalidate.01': '3ADBF4CE548DD26E88E0AF764B525068' } },
  icons: { icon: '/favicon.ico' },
  referrer: 'strict-origin',
  title: {
    default: 'English-Speaking Lawyer in Korea | SOL & LUNA Law Firm',
    template: '%s | SOL & LUNA Law Firm',
  },
  description: 'Speak directly with a Korean lawyer in English about police questioning, housing deposits, unpaid wages or family matters. Meet in Pyeongtaek, by video or by phone.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.lsfp.co.kr',
    siteName: 'SOL & LUNA Law Firm',
    title: 'English-Speaking Lawyer in Korea | SOL & LUNA Law Firm',
    description: 'Speak directly with a Korean lawyer in English about police questioning, housing deposits, unpaid wages or family matters. Meet in Pyeongtaek, by video or by phone.',
    images: [{ url: '/assets/logo.png', width: 512, height: 512, alt: 'SOL & LUNA Law Firm Logo' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'English-Speaking Lawyer in Korea | SOL & LUNA Law Firm',
    description: 'Speak directly with a Korean lawyer in English about police questioning, housing deposits, unpaid wages or family matters. Meet in Pyeongtaek, by video or by phone.',
    images: ['/assets/logo.png'],
  },
  alternates: { canonical: './' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cinzel.variable} ${lato.variable}`} suppressHydrationWarning>
      <body className="bg-slate-50 text-slate-800 antialiased font-sans min-h-screen flex flex-col" suppressHydrationWarning>
        <GoogleAnalytics paths={sitemap().map(({ url }) => new URL(url).pathname)} />
        <PhoneClickTracker />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Skip to main content link for keyboard navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-[#D4AF37] focus:text-[#0f172a] focus:px-4 focus:py-2 focus:rounded"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
        <BackToTop />
        <ConsultationShortcut />
      </body>
    </html>
  )
}
