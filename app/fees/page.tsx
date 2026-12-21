import React from 'react'
import type { Metadata } from 'next'
import { FIRM } from '@/lib/firm'
import Link from 'next/link'
import { ADVISORY_FEE, FLAT_FEES, RETAINER_RANGES } from '@/content/fees'
import { CONSULTATION, CONTACT_INFO } from '@/constants'
import { Icons } from '@/components/Icons'
import ConsultationFees from '@/components/ConsultationFees'
import { FeeDetails } from './FeeDetails'

const PAGE_URL = 'https://www.lsfp.co.kr/fees'

const title = 'Lawyer Fees in Korea: Consultations and Retainers'
const description =
  'A 60-minute consultation costs ₩150,000, or ₩100,000 if it ends within 30 minutes, VAT included. See retainer ranges by practice area and flat fees.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { siteName: FIRM.name, title: title + ' | SOL & LUNA Law Firm', description, url: PAGE_URL },
  twitter: { card: 'summary', title: title + ' | SOL & LUNA Law Firm', description },
  alternates: {
    canonical: PAGE_URL,
    languages: { ko: 'https://www.sllaw.co.kr/fees', en: 'https://www.lsfp.co.kr/fees' },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Legal Fees',
  url: PAGE_URL,
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.lsfp.co.kr' },
      { '@type': 'ListItem', position: 2, name: 'Legal Fees', item: PAGE_URL },
    ],
  },
}

function FeeTable({ title, rows, children }: {
  title: string
  rows: { area: string; range: string; href?: string }[]
  children?: React.ReactNode
}) {
  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-1 border-b-2 border-navy-900 pb-2.5">
        <h2 className="text-[19px] font-bold leading-snug tracking-tight [font-family:Georgia,serif]">{title}</h2>
        <span className="text-[13px] text-slate-600">Excl. 10% VAT</span>
      </div>
      <table aria-label={title + ' excluding VAT'} className="w-full text-left text-[15px] tabular-nums md:text-base">
        <tbody>
          {rows.map(row => (
            <tr key={row.area} className="h-[42px] border-b border-slate-200 md:h-11">
              <th scope="row" className="py-2 font-normal">
                {row.href ? (
                  <Link href={row.href} className="underline decoration-slate-400 underline-offset-4 hover:decoration-navy-900">
                    {row.area}
                  </Link>
                ) : row.area}
              </th>
              <td className="py-2 pl-2 text-right font-bold whitespace-nowrap">{row.range}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {children && <p className="mt-2.5 text-[13px] leading-relaxed text-slate-600 md:text-sm">{children}</p>}
    </section>
  )
}

function BookingLink() {
  return (
    <Link
      href="/contact"
      className="inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-navy-900 px-5 text-sm font-bold text-white hover:bg-navy-800"
    >
      Request a Consultation <Icons.ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  )
}

export default function FeesPage() {
  return (
    <div className="bg-white pt-16 pb-8 text-navy-900 lg:pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="border-b border-gold-400 bg-navy-900 text-white">
        <div className="mx-auto max-w-[940px] px-4 pt-3 pb-4 min-[360px]:px-[22px] md:px-10 md:py-5">
          <nav aria-label="Breadcrumb" className="sr-only focus-within:not-sr-only">
            <Link href="/">Home</Link> / <span aria-current="page">Legal Fees</span>
          </nav>
          <h1 className="font-serif text-[26px] font-bold leading-snug md:text-3xl">Legal Fees</h1>
        </div>
      </header>
      <div className="mx-auto max-w-[940px] space-y-6 md:space-y-7 md:px-10 md:pt-8">
        <section className="flex items-center justify-between gap-6 border-b border-slate-200 bg-[#f4f6fa] px-4 py-[18px] min-[360px]:px-[22px] md:border-b-0 md:border-l-[3px] md:border-l-gold-400 md:py-5">
          <div className="w-full lg:max-w-[470px]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 lg:justify-start lg:gap-4">
              <h2 className="text-lg font-bold md:text-xl">Consultation</h2>
              <strong className="text-[23px] leading-snug tracking-tight md:text-2xl">{CONSULTATION.FEE_KRW_LABEL}</strong>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-700 md:text-[15px]">
              {CONSULTATION.DURATION_MIN} minutes, VAT included. If we finish within {CONSULTATION.SHORT_DURATION_MIN} minutes,
              you pay <strong className="text-navy-900">{CONSULTATION.SHORT_FEE_KRW_LABEL}</strong>.
            </p>
          </div>
          <div className="hidden shrink-0 flex-col items-center lg:flex">
            <BookingLink />
            <a href={`tel:${CONTACT_INFO.PHONE}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline">
              <Icons.Phone className="size-4" aria-hidden="true" /> {CONTACT_INFO.PHONE}
            </a>
          </div>
        </section>

        <div className="grid gap-y-6 px-4 min-[360px]:px-[22px] md:grid-cols-[1.15fr_1fr] md:gap-x-[6%] md:px-0">
          <FeeTable title="Retainers by practice area" rows={RETAINER_RANGES}>
            After reviewing your case, we confirm the retainer and any separate success fee in writing before you sign.
          </FeeTable>
          <div className="flex flex-col gap-6">
            <FeeTable title="Flat fees" rows={FLAT_FEES}>
              For unusually large estates, we quote any adjustment to the qualified acceptance fee in advance.
            </FeeTable>
            <FeeTable title="Corporate advisory" rows={[ADVISORY_FEE]}>
              Rate from our <a className="underline underline-offset-2" href={`${CONTACT_INFO.KOREAN_SITE}/fees`}>Korean fee guide</a>.
              We confirm the scope and quote before starting work.
            </FeeTable>
          </div>
        </div>

        <div className="grid border-t border-slate-300 px-4 min-[360px]:px-[22px] md:grid-cols-3 md:gap-x-7 md:border-0 md:px-0">
          <FeeDetails title="Consultation details">
            <ConsultationFees />
            <p>Meet at our Pyeongtaek office, by video (Google Meet), or by phone for the same fee. Video and phone consultations are paid in advance by bank transfer. If the consultation ends within {CONSULTATION.SHORT_DURATION_MIN} minutes, we refund ₩50,000.</p>
            <p>We quote case record review and document analysis separately and agree on the cost in advance. If we think your chances are poor, we will not recommend engaging us.</p>
            <p>Send a request and we will reply with available times.</p>
            <BookingLink />
          </FeeDetails>
          <FeeDetails title="How we set retainers and success fees">
            <h3>Retainers</h3>
            <p>You pay the retainer when you engage us. It covers the work of running your case regardless of outcome. We consider the scope of work, including work in English, and the factors below.</p>
            <dl className="divide-y divide-slate-200 text-sm">
              {RETAINER_RANGES.map(row => (
                <div key={row.area} className="py-2">
                  <dt className="font-bold text-navy-900">{row.area}</dt>
                  <dd className="first-letter:uppercase">{row.dependsOn}</dd>
                </div>
              ))}
            </dl>
            <h3>Success fees</h3>
            <p>A success fee applies only if you achieve the outcome defined in your engagement letter. It is separate from the retainer. We specify the outcome in writing, including whether we use the judgment amount or the amount actually collected.</p>
            <p>In civil, real estate and family matters, the success fee is usually 1% to 10% of the amount in dispute. The larger the amount, the lower the percentage. In criminal matters, the success fee does not exceed the retainer.</p>
            <p>Some simple cases carry no success fee. We explain any exceptions, possible additional costs and what counts as success before you sign. Agreed fees do not increase during the case. Flat-fee work carries no success fee.</p>
          </FeeDetails>
          <FeeDetails title="Monthly advisory plans">
            <h3>Hourly advice</h3>
            <p>Our Korean fee guide lists {ADVISORY_FEE.range} per hour, excluding VAT. We confirm the scope, estimated hours and total cost in advance.</p>
            <h3>Monthly support</h3>
            <p>Choose 10, 20 or 30 hours per month. For legal questions and document review, the same hourly rate applies. If your plan includes drafting or urgent replies within two business days, we confirm the applicable rate in writing before you sign.</p>
            <p>Extra hours are billed at the agreed rate. Unused hours do not roll over. Hourly and monthly advisory work carries no success fee.</p>
          </FeeDetails>
        </div>
      </div>
    </div>
  )
}
