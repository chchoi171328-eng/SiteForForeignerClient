import type { Metadata } from 'next'
import { FIRM } from '@/lib/firm'
import LandingTemplate from '@/components/LandingTemplate'
import TrackView from '@/components/TrackView'
import { getLandingPage } from '@/content/landingPages'

const page = getLandingPage('camp-humphreys-legal-help')!
const url = `https://www.lsfp.co.kr/${page.slug}`

export const metadata: Metadata = {
  title: { absolute: page.metaTitle },
  description: page.metaDescription,
  openGraph: { siteName: FIRM.name, title: page.metaTitle, description: page.metaDescription, url },
  twitter: { card: 'summary', title: page.metaTitle, description: page.metaDescription },
  alternates: { canonical: url },
}

export default function Page() {
  return (
    <>
      <TrackView event="camp_humphreys_page_viewed" />
      <LandingTemplate page={page} />
    </>
  )
}
