import Hero from '../components/Hero'
import WhyConsult from '../components/WhyConsult'
import About from '../components/About'
import AttorneyIntro from '../components/AttorneyIntro'
import PracticeAreas from '../components/PracticeAreas'
import ConsultationProcess from '../components/ConsultationProcess'
import LocationSection from '../components/LocationSection'
import ContactSection from '../components/ContactSection'
import { FIRM } from '@/lib/firm'

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${FIRM.url}/#website`,
  url: FIRM.url,
  name: FIRM.name,
  alternateName: 'SOL & LUNA',
  inLanguage: 'en',
  publisher: { '@id': FIRM['@id'] },
}

export const metadata = {
  alternates: { canonical: '/', languages: { ko: 'https://www.sllaw.co.kr/', en: 'https://www.lsfp.co.kr/' } },
}

export default function Home() {
  return (
    <>
      <Hero />
      {/* "What's your situation?" sits directly under the hero, matching the
          Korean site: visitors pick their situation before reading about us. */}
      <PracticeAreas />
      <WhyConsult />
      <About />
      <AttorneyIntro />
      <ConsultationProcess />
      <LocationSection />
      <ContactSection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
    </>
  )
}
