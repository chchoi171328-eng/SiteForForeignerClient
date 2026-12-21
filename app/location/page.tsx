import Image from 'next/image'
import Link from 'next/link'
import LocationSection from '@/components/LocationSection'
import { SERVICE_AREAS } from '@/content/serviceAreas'
import type { Metadata } from 'next'
import { FIRM } from '@/lib/firm'

const title = 'Pyeongtaek Law Office: Map and Directions'
const description =
  'Find SOL & LUNA across from the Pyeongtaek courthouse at 5F, SJ Plaza, 1029-1 Pyeongnam-ro. See entrance photos, office hours and directions. Visits by appointment.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { siteName: FIRM.name, title: title + ' | SOL & LUNA Law Firm', description, url: 'https://www.lsfp.co.kr/location' },
  twitter: { card: 'summary', title: title + ' | SOL & LUNA Law Firm', description },
  alternates: {
    canonical: 'https://www.lsfp.co.kr/location',
    languages: { ko: 'https://www.sllaw.co.kr/locations/pyeongtaek', en: 'https://www.lsfp.co.kr/location' },
  },
}

export default function LocationPage() {
  return (
    <div className="pt-24 lg:pt-32">
      <div className="container mx-auto px-6 max-w-3xl mb-4">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-5">Directions to our Pyeongtaek office</h1>
        <p className="text-gray-700 leading-relaxed text-lg">
          Our office is on the 5th floor of SJ Plaza in central Pyeongtaek, minutes from the Pyeongtaek
          courthouse and Public Prosecution Service office — the buildings where local cases are actually decided.
          Consultations are by appointment. If you are outside Pyeongtaek, you do not need to visit the
          office for your initial consultation. Video and phone consultations are available across Korea.
        </p>
      </div>

      <nav aria-label="Plan your visit" className="container mx-auto px-6 max-w-3xl mb-8 flex flex-wrap gap-x-6 gap-y-2 font-bold text-navy-900 underline underline-offset-4">
        <Link href="/fees">Consultation fees</Link>
        <Link href="/contact">Request an appointment</Link>
      </nav>

      {/* Wayfinding photos — kept in their original portrait ratio */}
      <div className="container mx-auto px-6 max-w-5xl mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              src: '/assets/building-exterior.jpg',
              alt: 'SJ Plaza building in central Pyeongtaek, home of SOL & LUNA Law Firm',
            },
            {
              src: '/assets/street-to-court.jpg',
              alt: 'Street view of our building — the Pyeongtaek courthouse is directly across the road',
            },
            {
              src: '/assets/entrance.jpg',
              alt: 'Entrance nameplate at the SOL & LUNA Law Firm office',
            },
          ].map((photo) => (
            <div key={photo.src} className="rounded-lg overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={1200}
                height={1600}
                className="w-full h-auto object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Getting here from nearby areas (city-pages brief §D-2) — the times
          below come from content/serviceAreas.ts, the same source the city
          pages' Directions blocks use, so they cannot drift apart. */}
      <div className="container mx-auto px-6 max-w-3xl mb-12">
        <h2 className="text-2xl font-serif font-bold text-navy-900 mb-4">
          Getting here from nearby areas
        </h2>
        <ul className="space-y-3">
          {SERVICE_AREAS.map((area) => (
            <li key={area.slug} className="text-gray-700 leading-relaxed">
              {area.driveLine}{' '}
              <Link
                href={`/${area.slug}`}
                className="text-gold-600 hover:text-gold-700 font-bold underline underline-offset-2 whitespace-nowrap"
              >
                {area.navLabel} page →
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <LocationSection />
    </div>
  )
}
