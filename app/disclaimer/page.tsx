import type { Metadata } from 'next'
import { FIRM } from '@/lib/firm'
import LegalDocumentPage from '@/components/LegalDocument'
import { getLegalDocument } from '@/content/legal'

const doc = getLegalDocument('disclaimer')!
const url = `https://www.lsfp.co.kr/${doc.slug}`

export const metadata: Metadata = {
  title: doc.title,
  description: doc.metaDescription,
  alternates: { canonical: url },
  openGraph: { siteName: FIRM.name, title: `${doc.title} | SOL & LUNA Law Firm`, description: doc.metaDescription, url },
}

export default function Page() {
  return <LegalDocumentPage doc={doc} />
}
