import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ATTORNEY, CONTACT_INFO } from '@/constants'
import { Icons } from '@/components/Icons'
import TrackView from '@/components/TrackView'
import ConsultationFees from '@/components/ConsultationFees'
import CredentialGallery from '@/components/CredentialGallery'

const PAGE_URL = 'https://www.lsfp.co.kr/attorneys/chulho-choi'

export const metadata: Metadata = {
  title: 'Chulho Choi | English-Speaking Korean Attorney in Pyeongtaek',
  description:
    'Chulho Choi (최철호), Representative Attorney at SOL & LUNA Law Firm in Pyeongtaek. KBA-registered specialist in Civil and Criminal Law, with in-house counsel experience at GS and Lotte E&C. Consultations conducted in English.',
  openGraph: {
    title: 'Chulho Choi | English-Speaking Korean Attorney in Pyeongtaek',
    description:
      'Representative Attorney at SOL & LUNA Law Firm. KBA-registered specialist in Civil and Criminal Law. English consultations available.',
    url: PAGE_URL,
    type: 'profile',
  },
  twitter: {
    card: 'summary',
    title: 'Chulho Choi | English-Speaking Korean Attorney in Pyeongtaek',
    description:
      'Representative Attorney at SOL & LUNA Law Firm. KBA-registered specialist in Civil and Criminal Law.',
  },
  alternates: {
    canonical: PAGE_URL,
    languages: { ko: 'https://www.sllaw.co.kr/attorneys/choi-cheolho', en: 'https://www.lsfp.co.kr/attorneys/chulho-choi' },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: ATTORNEY.nameEn,
    alternateName: ATTORNEY.nameKr,
    jobTitle: ATTORNEY.titleEn,
    image: 'https://www.lsfp.co.kr/assets/attorney-choi-profile.jpg',
    worksFor: {
      '@type': 'LegalService',
      name: ATTORNEY.firmEn,
      url: 'https://www.lsfp.co.kr',
    },
    knowsAbout: ['Criminal Defense', 'Civil Litigation', 'Real Estate Law', 'Debt Collection', 'Family Law', 'Labor Law'],
    knowsLanguage: ['en', 'ko'],
    hasCredential: ATTORNEY.kbaSpecialties.map(field => ({
      '@type': 'EducationalOccupationalCredential',
      name: field + ' specialist registration',
      recognizedBy: { '@type': 'Organization', name: 'Korean Bar Association' },
    })),
    sameAs: [ATTORNEY.koreanProfileUrl],
  },
}

const TRAINING = [
  'Construction and real estate law course, Seoul Bar Association (2016)',
  'Bar Council Korean Lawyers Exchange Programme, England and Wales (2015)',
  'Construction claims course, Korean Commercial Arbitration Board (2014)',
  'Fordham–Sungkyunkwan Summer Institute in International Law (2010–2012)',
]

const APPOINTMENTS = [
  {
    office: 'Pyeongtaek Foreigner Information Center',
    roles: [
      'Legal advisor to the center operated by the Pyeongtaek International Exchange Foundation (PIEF).',
    ],
    dates: 'Appointed in 2024 and 2025. The latest term runs from May 13, 2026 to April 12, 2029.',
    href: 'https://www.pief.or.kr/eng/page.do?PAGE=sub02_03_p8',
    source: 'About the center',
  },
  {
    office: 'Village Lawyer Program',
    roles: [
      'Appointed for the sixth, seventh and eighth terms. The eighth-term assignment covers Gongdo-eup and Anseong 1-dong in Anseong.',
    ],
    dates: 'Eighth term, August 1, 2026 to July 31, 2028.',
    href: 'https://www.moj.go.kr/bbs/moj/117/613175/artclView.do',
    source: 'Ministry of Justice assignments (Korean)',
  },
  {
    office: 'City of Pyeongtaek',
    roles: ['Appointed to the city’s Information Disclosure Review Committee in 2025.'],
  },
  {
    office: 'Pyeongtaek Police Station',
    roles: [
      'Served as an external member of the Information Disclosure Review Committee in May 2024 and August 2025.',
      'Provided legal consultations on investigation-related inquiries from March 2022 to March 2025.',
    ],
  },
  {
    office: 'Anseong Office of Education',
    roles: [
      'Served on the committee reviewing school violence cases from March 2020 to February 2022.',
      'Served on the general disciplinary committee for public education officials.',
    ],
  },
]

const RELATED_AREAS = [
  { name: 'Criminal Defense', icon: 'Shield' as const },
  { name: 'Civil Litigation', icon: 'Scale' as const },
  { name: 'Real Estate & Lease Disputes', icon: 'Building' as const },
  { name: 'Debt Collection', icon: 'Banknote' as const },
  { name: 'Divorce & Family Law', icon: 'Users' as const },
  { name: 'Labor & Employment', icon: 'Briefcase' as const },
]

export default function AttorneyProfilePage() {
  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <TrackView event="attorney_profile_viewed" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container mx-auto px-6 max-w-4xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-gold-600">Home</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-gray-800">Chulho Choi</span>
        </nav>

        {/* Header */}
        <header className="mb-12 flex flex-col sm:flex-row sm:items-start gap-8">
          {/* Portrait kept in its original 2:3 ratio rather than cropped square */}
          <div className="w-40 sm:w-48 shrink-0 rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/assets/attorney-choi-profile.jpg"
              alt={`Attorney ${ATTORNEY.nameEn}`}
              width={1200}
              height={1800}
              priority
              className="w-full h-auto object-cover"
              sizes="(max-width: 640px) 160px, 192px"
            />
          </div>

          <div>
            <p className="text-gold-600 font-bold uppercase tracking-widest mb-2">{ATTORNEY.titleEn}</p>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy-900 mb-3">
              {ATTORNEY.nameEn} <span className="text-gray-400 font-light">({ATTORNEY.nameKr})</span>
            </h1>
            <p className="text-lg text-gray-600">{ATTORNEY.firmEn} · Pyeongtaek, Korea</p>

            <div className="mt-6 inline-flex items-center gap-2 bg-navy-50 text-navy-900 px-4 py-2 rounded-full text-sm font-medium">
              <Icons.Shield className="w-4 h-4 text-gold-600" aria-hidden="true" />
              Korean Bar Association · {ATTORNEY.kbaSpecialties.join(' & ')} specialist registration (2018)
            </div>
          </div>
        </header>

        {/* English service */}
        <section className="mb-12 bg-white border-l-4 border-gold-400 p-6 shadow-sm rounded-r-lg">
          <h2 className="text-xl font-bold text-navy-900 mb-2 flex items-center gap-2">
            <Icons.Globe className="w-5 h-5 text-gold-600" aria-hidden="true" />
            English Consultation
          </h2>
          <p className="text-gray-700 leading-relaxed">{ATTORNEY.englishService}</p>
        </section>

        {/* Two-column: Education & Career */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          <section>
            <h2 className="text-2xl font-serif font-bold text-navy-900 mb-4">Education</h2>
            <ul className="space-y-3">
              {ATTORNEY.education.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <Icons.ArrowRight className="w-4 h-4 text-gold-500 mt-1.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-6 mb-3 font-semibold text-navy-900">Selected training</h3>
            <ul className="space-y-2 text-sm leading-relaxed text-gray-600">
              {TRAINING.map(item => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold text-navy-900 mb-4">Experience</h2>
            <ul className="space-y-3">
              {ATTORNEY.career.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <Icons.ArrowRight className="w-4 h-4 text-gold-500 mt-1.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section id="community" aria-labelledby="community-heading" className="mb-12 scroll-mt-28">
          <h2 id="community-heading" className="text-2xl font-serif font-bold text-navy-900 mb-5">Community service in Pyeongtaek and Anseong</h2>
          <dl className="divide-y divide-gray-200 border-y border-gray-200">
            {APPOINTMENTS.map(item => (
              <div key={item.office} className="grid gap-2 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-7">
                <dt className="font-semibold text-navy-900">{item.office}</dt>
                <dd className="leading-relaxed text-gray-700">
                  <div className="space-y-2">
                    {item.roles.map(role => <p key={role}>{role}</p>)}
                  </div>
                  {item.dates && <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.dates}</p>}
                  {item.href && <a className="inline-block text-sm underline decoration-gray-300 underline-offset-4 hover:text-navy-900" href={item.href} target="_blank" rel="noopener noreferrer">{item.source}</a>}
                </dd>
              </div>
            ))}
          </dl>
          <CredentialGallery />
        </section>

        <section className="mb-12" aria-labelledby="other-service-heading">
          <h2 id="other-service-heading" className="mb-4 text-lg font-semibold text-navy-900">Other public and professional service</h2>
          <ul className="space-y-2 text-sm leading-relaxed text-gray-700">
            <li>Appointed to the faculty disciplinary committee at the University of Suwon in 2022.</li>
            <li>
              Served on the Gyeonggi steering committee for regional lawyers at{' '}
              <span lang="ko" className="whitespace-nowrap">소비자와함께</span>, a consumer advocacy group (December 2017 to December 2019).
            </li>
            <li>Assigned to Siheung 3-dong, Geumcheon-gu, as a neighborhood lawyer in Seoul’s public interest law program in 2016.</li>
            <li>Served on the International Committee of the Korean Intellectual Property Lawyers Association (KIPLA) in 2015 and 2016.</li>
          </ul>
        </section>

        {/* Background note (factual, from firm profile) */}
        <section className="mb-12">
          <h2 className="text-2xl font-serif font-bold text-navy-900 mb-4">Background</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Before law school, Attorney Choi completed his mandatory military service (2001–2003) as a
            KATUSA — a Korean Army soldier assigned to a U.S. Army unit — serving with the 102nd Military
            Intelligence Battalion, 2nd Infantry Division, at Camp Essayons in Uijeongbu.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Attorney Choi served as in-house counsel at GS Engineering &amp; Construction and Lotte
            Engineering &amp; Construction, gaining firsthand experience of how companies use and
            respond to the law from the inside.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Having studied both computer science and law, he is trained to break down complex case
            structures and analyze them methodically — an approach he applies to disputes involving
            multiple parties and overlapping issues.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Years inside GS E&amp;C and Lotte E&amp;C meant seeing disputes from the client&apos;s side of
            the table — what legal fees look like on a company&apos;s budget, and what companies actually
            need from outside counsel. That experience shapes how this firm quotes fees and reports
            progress: the way we wished our outside counsel had.
          </p>
        </section>

        {/* Practice areas */}
        <section className="mb-12">
          <h2 className="text-2xl font-serif font-bold text-navy-900 mb-6">Main Practice Areas</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {RELATED_AREAS.map((area) => {
              const IconComponent = Icons[area.icon] || Icons.Scale
              return (
                <div key={area.name} className="flex items-center gap-3 bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                  <IconComponent className="w-5 h-5 text-navy-900 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium text-navy-900">{area.name}</span>
                </div>
              )
            })}
          </div>
        </section>

        {/* Consultation policy */}
        <section className="mb-12 bg-navy-900 text-white p-8 rounded-xl">
          <h2 className="text-2xl font-serif font-bold mb-4">Consultation</h2>
          <ConsultationFees variant="dark" />
          <p className="text-gray-400 text-sm mt-4 mb-6">{CONTACT_INFO.HOURS_EN}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="bg-gold-400 hover:bg-gold-500 text-navy-900 px-6 py-3 rounded-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
            >
              <Icons.Calendar className="w-5 h-5" aria-hidden="true" />
              Request a Consultation
            </Link>
            <a
              href={`tel:${CONTACT_INFO.PHONE}`}
              className="border border-white/40 hover:bg-white/10 text-white px-6 py-3 rounded-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
            >
              <Icons.Phone className="w-5 h-5" aria-hidden="true" />
              {CONTACT_INFO.PHONE}
            </a>
          </div>
        </section>

        {/* Korean profile link */}
        <p className="text-gray-600">
          A Korean-language profile is available on the firm&apos;s Korean site:{' '}
          <a
            href={ATTORNEY.koreanProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-600 font-medium underline hover:text-gold-700"
          >
            법무법인 명 (Korean)
          </a>
          .
        </p>

      </div>
    </div>
  )
}
