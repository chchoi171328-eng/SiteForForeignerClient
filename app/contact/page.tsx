import Image from 'next/image'
import ContactSection from '@/components/ContactSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Request a paid English consultation with a Korean attorney. Available by video or phone across Korea, or in person at our Pyeongtaek office.',
  openGraph: {
    title: 'Contact Us | SOL & LUNA Law Firm',
    description: 'Request a paid English consultation with a Korean attorney. Available by video or phone across Korea, or in person at our Pyeongtaek office.',
    url: 'https://www.lsfp.co.kr/contact',
  },
  twitter: {
    card: 'summary',
    title: 'Contact Us | SOL & LUNA Law Firm',
    description: 'Request a paid English consultation with a Korean attorney. Available by video or phone across Korea, or in person at our Pyeongtaek office.',
  },
  alternates: {
    canonical: 'https://www.lsfp.co.kr/contact',
  },
}

export default function ContactPage() {
  return (
    <div className="pt-16 lg:pt-24">
      <ContactSection standalone />
      <div className="container mx-auto px-6 max-w-2xl pb-28">
        <div className="rounded-xl overflow-hidden">
          <Image
            src="/assets/office-consult-detail.jpg"
            alt="Consultation room wall with the Sol &amp; Luna lettering at SOL &amp; LUNA Law Firm"
            width={1200}
            height={628}
            className="w-full h-auto object-cover"
            loading="lazy"
            sizes="(max-width: 672px) 100vw, 624px"
          />
        </div>
      </div>
    </div>
  )
}
