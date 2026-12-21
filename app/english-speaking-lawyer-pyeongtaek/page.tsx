import type { Metadata } from 'next'
import { FIRM } from '@/lib/firm'
import LandingTemplate from '@/components/LandingTemplate'
import { getLandingPage } from '@/content/landingPages'

const page = getLandingPage('english-speaking-lawyer-pyeongtaek')!
const url = `https://www.lsfp.co.kr/${page.slug}`

export const metadata: Metadata = {
  title: { absolute: page.metaTitle },
  description: page.metaDescription,
  openGraph: { siteName: FIRM.name, title: page.metaTitle, description: page.metaDescription, url },
  twitter: { card: 'summary', title: page.metaTitle, description: page.metaDescription },
  alternates: { canonical: url },
}

export default function Page() {
  return <LandingTemplate page={page} />
}
