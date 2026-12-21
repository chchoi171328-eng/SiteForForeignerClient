import PracticeAreaCards from '@/components/PracticeAreaCards'
import type { Metadata } from 'next'
import { FIRM } from '@/lib/firm'

const title = 'Legal Services for Foreigners in Korea'
const description =
  'Explore legal help in English for criminal investigations, housing deposits, civil disputes, debt collection, divorce and employment issues in Korea.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { siteName: FIRM.name, title: title + ' | SOL & LUNA Law Firm', description, url: 'https://www.lsfp.co.kr/practice-areas' },
  twitter: { card: 'summary', title: title + ' | SOL & LUNA Law Firm', description },
  alternates: {
    canonical: 'https://www.lsfp.co.kr/practice-areas',
  },
}

export default function PracticeAreasPage() {
  return (
    <div className="pt-24 lg:pt-32">
      {/* The index keeps the field card grid; the situation-based navigation
          stays on the home page and the For-Foreigners landings. */}
      <PracticeAreaCards />
    </div>
  )
}
