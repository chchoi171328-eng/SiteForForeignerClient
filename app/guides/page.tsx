import type { Metadata } from 'next'
import Link from 'next/link'
import { LISTED_GUIDES, guidePath, toGuideMeta } from '@/content/guides/registry'
import GuidesList from '@/components/guide/GuidesList'

const PAGE_URL = 'https://www.lsfp.co.kr/guides'

export const metadata: Metadata = {
  title: 'Legal Guides',
  description:
    'Practical guides to Korean law for foreign residents — deposits, police procedure, divorce, wages, and more. Written to be useful whether or not you ever contact us.',
  openGraph: {
    title: 'Legal Guides | SOL & LUNA Law Firm',
    description:
      'Practical guides to Korean law for foreign residents — deposits, police procedure, divorce, wages, and more.',
    url: PAGE_URL,
  },
  twitter: {
    card: 'summary',
    title: 'Legal Guides | SOL & LUNA Law Firm',
    description:
      'Practical guides to Korean law for foreign residents.',
  },
  alternates: { canonical: PAGE_URL },
}

const quickLinks = [
  { slug: 'received-a-police-summons', label: 'Police summons' },
  { slug: 'getting-your-housing-deposit-back', label: 'Housing deposit return' },
  { slug: 'severance-pay-who-qualifies', label: 'Severance pay' },
]

export default function GuidesPage() {
  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-navy-900 mb-4">Legal Guides</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Practical guides to Korean law for foreign residents — written to be useful whether or not
            you ever contact us.
          </p>
          <nav aria-label="Guide shortcuts" className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-bold text-navy-900 underline underline-offset-4">
            {quickLinks.map(({ slug, label }) => {
              const guide = LISTED_GUIDES.find((g) => g.slug === slug)
              return guide ? <Link key={slug} href={guidePath(guide)}>{label}</Link> : null
            })}
          </nav>
        </header>

        <GuidesList guides={LISTED_GUIDES.map(toGuideMeta)} />
      </div>
    </div>
  )
}
