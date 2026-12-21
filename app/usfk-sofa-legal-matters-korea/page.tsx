import type { Metadata } from 'next'
import { FIRM } from '@/lib/firm'
import Link from 'next/link'
import Image from 'next/image'
import TrackView from '@/components/TrackView'
import ConsultationFees from '@/components/ConsultationFees'
import TaggedGuides from '@/components/guide/TaggedGuides'
import { Callout } from '@/components/guide/GuideComponents'
import { Icons } from '@/components/Icons'
import { CONTACT_INFO } from '@/constants'

// USFK / SOFA status hub (usfk-sofa brief PART A) — sister page to
// /korea-legal-matters-from-abroad, same layout and components.
//
// Wording level (brief hard rules): U.S. regulations are described only as
// "the published regulation says", with the source named and linked and no
// paragraph numbers; no prediction of jurisdiction, notification or command
// action; no military-law advice; U.S. funding is always "may"; nothing that
// reads as affiliation or endorsement. No fee amounts on this page — /fees only.

const BASE = 'https://www.lsfp.co.kr'
const SLUG = 'usfk-sofa-legal-matters-korea'
const PAGE_URL = `${BASE}/${SLUG}`
const META_TITLE = 'USFK & SOFA Personnel: Korean Legal Matters | SOL & LUNA'
const META_DESCRIPTION =
  'For USFK service members, civilians, contractors and families facing a legal matter in Korea: who handles what, how you choose a Korean lawyer, and when the U.S. Government may pay.'
const REVIEWED = 'November 2026'

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: META_DESCRIPTION,
  openGraph: { siteName: FIRM.name, title: META_TITLE, description: META_DESCRIPTION, url: PAGE_URL },
  twitter: { card: 'summary', title: META_TITLE, description: META_DESCRIPTION },
  alternates: { canonical: PAGE_URL },
}

const IS_THIS_YOU = [
  'Korean police want to question you about something that happened off post',
  'Your spouse or another family member has been contacted by Korean police',
  "You're a DoD civilian or a contractor and aren't sure what your status changes",
  'You were told to "get a Korean lawyer" and don\'t know how — or who pays',
  'You were in a traffic accident involving a Korean driver or pedestrian',
  'You were the victim of a crime in Korea and want to file a complaint',
  "It isn't criminal at all: a lease, a deposit, money owed, or a divorce involving a Korean spouse",
]

const ROLES: { who: string; sub?: string; does: string; doesNot: string }[] = [
  {
    who: 'A Korean attorney',
    does: 'Represents you before Korean police, prosecutors, and courts: attends questioning, submits written opinions, negotiates with the other side, appears at trial',
    doesNot: 'Does not advise on the UCMJ, Article 15, or administrative action',
  },
  {
    who: 'Your installation legal office (JAG)',
    does: 'Explains your rights under the SOFA and the U.S.-side process; handles the request if you ask for U.S.-funded Korean counsel',
    doesNot: 'Military attorneys are not licensed to appear before Korean courts',
  },
  {
    who: 'Military defense counsel',
    sub: "(Trial Defense Service in the Army, or your service's equivalent)",
    does: 'Defends you in military justice and adverse administrative matters',
    doesNot: 'Does not act in the Korean proceeding',
  },
  {
    who: 'The U.S. representative',
    sub: '(often called the “SOFA rep”)',
    does: 'Is present whenever Korean authorities question someone with SOFA status, and makes sure you know your rights',
    doesNot: 'Is an observer for the command — not your adviser, and not your lawyer',
  },
  {
    who: 'The trial observer',
    does: 'Attends a Korean trial and reports on whether the proceeding was fair',
    doesNot: 'Is not part of your defense team',
  },
]

const FUNDING: { status: string; funding: string }[] = [
  {
    status: 'Service members',
    funding: 'May be approved in certain serious or official-duty cases, when you request it',
  },
  {
    status: 'Civilian employees and dependents',
    funding:
      'May qualify in serious or official-duty cases. In less serious, off-duty cases, the regulation says you will generally retain counsel at your own expense',
  },
  {
    status: 'Invited contractor employees and their dependents',
    funding:
      'Not available — the regulation states that U.S. law prohibits it. Lawyer referral lists are provided',
  },
]

// Verification notes (2026-11):
// - Reg 1-44 (26 April 2021): body text checked against the PDF supplied by the
//   user — selection of counsel, the U.S. representative, the trial observer,
//   funding by status, SJA approval and routing of requests all match. The
//   direct PDF address returned 404, so the source links to the USFK
//   Publications page, where the user downloaded the current file.
// - Fines/damages: read in the originals — 32 CFR 845.7(a) and AR 27-50 /
//   SECNAVINST 5820.4G ch. 2: expenses "will not include the payment of fines
//   or civil damages, directly or indirectly".
// - Counsel chosen by the defendant and representing the defendant, not the
//   U.S. Government; trial observer not a member of the defense team: both read
//   in AR 27-50. Note the same paragraph says funded counsel is selected "from
//   approved lists" — raised with the user, copy unchanged pending decision.
// - Court-appointed counsel: Criminal Procedure Act art. 33 — requirements are
//   deliberately not stated on the page.
// - Step 3: non-referral (art. 245-5) and the charging decision (art. 247) remain
//   after the 2026-10-02 reform; summary orders arts. 448-450.
// - Step 4: Pyeongtaek Branch covers Pyeongtaek-si and Anseong-si (court
//   jurisdiction act, table 3).
const KOREAN_SIDE = [
  'A request to appear reaches you. For people with SOFA status this usually comes through U.S. military channels — your command, the provost marshal’s office, or the legal office — rather than straight to your door.',
  'Korean police question you. A U.S. representative is present. You may have an interpreter, and you may have your Korean lawyer with you. Your answers are written into a Korean-language statement that you will be asked to sign.',
  'Police either close the case or send it to the prosecutor. The prosecutor decides: no charge, a summary order (a fine issued on the papers), or an indictment.',
  'Trial, if you are indicted. Cases from the Camp Humphreys and Osan Air Base areas are heard at the Pyeongtaek Branch of the Suwon District Court.',
  'Meanwhile, on the U.S. side, your command may consider its own action. That is a separate track — one for your legal office and military defense counsel, not for us.',
]

const KOREAN_SIDE_GUIDES = [
  { label: 'Received a Police Summons', href: '/guides/criminal-defense/received-a-police-summons' },
  {
    label: 'The Police Interview: Your Rights and Interpreters',
    href: '/guides/criminal-defense/police-interview-rights-and-interpreters',
  },
  {
    label: 'Settlement (Hapui) in Criminal Cases',
    href: '/guides/criminal-defense/hapui-settlement-in-criminal-cases',
  },
  {
    label: 'Summary Orders and Formal Trial',
    href: '/guides/criminal-defense/summary-orders-and-formal-trial',
  },
  { label: 'DUI in Korea', href: '/guides/criminal-defense/dui-in-korea' },
  {
    label: 'Exit Bans During Investigation',
    href: '/guides/criminal-defense/exit-bans-during-investigation',
  },
]

const NON_CRIMINAL_LINKS = [
  {
    label: 'Getting Your Housing Deposit Back',
    href: '/guides/real-estate-lease-disputes/getting-your-housing-deposit-back',
  },
  {
    label: 'Which Country’s Court? (international divorce)',
    href: '/guides/divorce-family-law/which-countrys-court-international-divorce',
  },
]

const WHY_US = [
  'You speak with the attorney himself, in English — no staff intake, no interpreter in between.',
  'Attorney Choi did his own military service as a KATUSA — a Korean Army soldier assigned to a U.S. Army unit — with the 2nd Infantry Division. A chain of command and a legal office are not things you will have to explain to him.',
  'Our office is across the street from the Pyeongtaek courthouse and Public Prosecution Service office, where cases from the Humphreys and Osan Air Base areas are handled.',
  'He is a KBA-registered specialist in Civil Law and Criminal Law, and our fees are published.',
  'Stationed elsewhere — Daegu, Kunsan, Camp Casey? Consultations are available by video or phone. Whether we are the right firm for a case in a distant court is something we tell you honestly at the consultation.',
]

const SOURCES = [
  {
    label:
      'USFK Regulation 1-44, Criminal Jurisdiction Under Article XXII, Status of Forces Agreement (26 April 2021) — listed on the USFK Publications page',
    href: 'https://www.usfk.mil/Resources/Publications/',
  },
  {
    label: '10 U.S.C. § 1037 (Counsel before foreign judicial tribunals)',
    href: 'https://www.law.cornell.edu/uscode/text/10/1037',
  },
  {
    label: 'DoD Instruction 5525.01, Foreign Criminal and Civil Jurisdiction',
    href: 'https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/552501p.pdf',
  },
]

const H2 = 'text-2xl font-serif font-bold text-navy-900 mb-4'
const P = 'text-gray-700 leading-relaxed mb-4'
const TH = 'border border-gray-200 bg-slate-50 px-3 py-2 text-left text-sm font-bold text-navy-900'
const TD = 'border border-gray-200 px-3 py-2 text-sm text-gray-700 leading-relaxed align-top'
const LINK = 'text-gold-600 hover:text-gold-700 font-bold underline underline-offset-2'

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: META_TITLE,
    description: META_DESCRIPTION,
    url: PAGE_URL,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'USFK & SOFA', item: PAGE_URL },
      ],
    },
  }

  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <TrackView event="usfk_sofa_page_viewed" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="container mx-auto px-6 max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-gold-600">Home</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-gray-800">USFK &amp; SOFA</span>
        </nav>

        {/* §1 Header — same textured banner as the from-abroad page */}
        <header className="mb-12 relative rounded-xl overflow-hidden">
          <Image src="/assets/texture-section.png" alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          <div className="absolute inset-0 bg-navy-900/85" aria-hidden="true" />
          <div className="relative z-10 p-8 md:p-10">
            <p className="text-gold-400 text-xs tracking-widest uppercase mb-3">
              For USFK service members, civilian employees, contractors, and family members
            </p>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight">
              A Korean Case Under SOFA: Who Handles What — and Who Pays
            </h1>
            <p className="text-lg text-gray-200 leading-relaxed">
              When Korean police, prosecutors, or courts are involved, two systems start moving at
              once — the Korean process and your command&rsquo;s. Different people handle each.
              This page explains which part a Korean lawyer handles, what your legal office
              handles, and when the U.S. Government may pay for your Korean counsel.
            </p>
          </div>
        </header>

        {/* §2 Is this you? */}
        <section className="mb-12">
          <h2 className={H2}>Is this you?</h2>
          <ul className="space-y-3">
            {IS_THIS_YOU.map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-700">
                <Icons.ArrowRight className="w-4 h-4 text-gold-500 mt-1.5 shrink-0" aria-hidden="true" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* §3 Who handles what */}
        <section className="mb-12">
          <h2 className={H2}>Who handles what</h2>
          <p className={P}>
            These roles don&rsquo;t compete. They cover different parts of the same problem.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr>
                  <th className={TH}>Who</th>
                  <th className={TH}>What they do for you</th>
                  <th className={TH}>What they don&rsquo;t do</th>
                </tr>
              </thead>
              <tbody>
                {ROLES.map((r) => (
                  <tr key={r.who}>
                    <td className={`${TD} font-bold text-navy-900`}>
                      {r.who}
                      {r.sub && <span className="block mt-1 text-xs font-normal text-gray-600">{r.sub}</span>}
                    </td>
                    <td className={TD}>{r.does}</td>
                    <td className={TD}>{r.doesNot}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mt-6">
            The last two rows surprise people. Under the published USFK regulation, the U.S.
            representative who sits in on Korean police questioning represents the command, and a
            trial observer is expressly not a member of the defense. In the Korean proceeding, the
            one person whose job is to represent you is the Korean attorney you choose.
          </p>
          {/* "JAG" search term (user decision 2026-11-30): the question and its answer in plain words. */}
          <p className="text-gray-700 leading-relaxed mt-4">
            So can JAG — the Judge Advocate General&rsquo;s Corps, the military lawyers at your
            legal office — represent you in a Korean court? No. Military attorneys are not licensed
            to appear there. What they do is explain your rights and the U.S.-side process, and
            help you select and retain a Korean attorney who can.
          </p>
        </section>

        {/* §4 You choose your Korean lawyer */}
        <section className="mb-12">
          <h2 className={H2}>You choose your Korean lawyer</h2>
          <p className={P}>
            The published USFK regulation on criminal jurisdiction states that people with SOFA
            status may select a qualified Korean civilian attorney for every stage of the
            proceedings. Your legal office can help with the process. The choice is yours.
          </p>
          <p className={P}>
            Whoever pays the fee, a Korean attorney retained for you owes their duties to you under
            Korean law — not to the command, and not to the U.S. Government.
          </p>
        </section>

        {/* §5 Who pays */}
        <section className="mb-12">
          <h2 className={H2}>Who pays for the Korean lawyer</h2>
          <p className={P}>
            In certain criminal cases, the U.S. Government may pay for your Korean counsel under
            10 U.S.C. § 1037. It is never automatic: your command&rsquo;s Staff Judge Advocate
            decides, case by case. What the published regulation says, by status:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse">
              <thead>
                <tr>
                  <th className={TH}>Your status</th>
                  <th className={TH}>U.S.-funded Korean counsel in a criminal case</th>
                </tr>
              </thead>
              <tbody>
                {FUNDING.map((f) => (
                  <tr key={f.status}>
                    <td className={`${TD} font-bold text-navy-900`}>{f.status}</td>
                    <td className={TD}>{f.funding}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Victims/complainants are not in Reg 1-44's funding provisions, so this
              sits outside the "what the regulation says" table (user decision 2026-11-30). */}
          <p className="text-gray-700 leading-relaxed mt-4">
            Those provisions are written for people suspected or accused of an offense. If you are
            a victim or a complainant, expect to retain a Korean lawyer at your own expense, and
            ask your legal office whether any exception applies.
          </p>

          <Callout title="Ask early">
            <p>
              If you think your case might qualify, tell your legal office before — or at the same
              time as — you contact a lawyer. Approval comes from the command, not from us.
            </p>
          </Callout>
          <Callout title="What funding does not cover">
            <p>
              Counsel fees and certain court costs may be covered; fines and damages are not. In
              Korean criminal practice, a settlement with the victim (hapui, 합의) often matters a
              great deal — expect that money to be your own cost, and confirm with your legal
              office.
            </p>
          </Callout>
          <Callout title="If you don&rsquo;t qualify and can&rsquo;t afford a lawyer">
            <p>
              Korean law provides court-appointed counsel in some circumstances. We can tell you
              whether that applies to you.
            </p>
          </Callout>

          <p className="text-gray-700 leading-relaxed mt-6">
            SOL &amp; LUNA accepts cases under the U.S. Government counsel-fee arrangement when
            your command approves it. When it doesn&rsquo;t apply, our{' '}
            <Link href="/fees" className={LINK}>published fees</Link> do — the same fees anyone
            else pays.
          </p>
        </section>

        {/* §6 What happens on the Korean side */}
        <section className="mb-12">
          <h2 className={H2}>What happens on the Korean side</h2>
          <ol className="space-y-4">
            {KOREAN_SIDE.map((step, i) => (
              <li key={step} className="flex items-start gap-4">
                <span className="shrink-0 w-8 h-8 rounded-full bg-navy-900 text-gold-400 font-bold text-sm flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-gray-700 leading-relaxed pt-1">{step}</span>
              </li>
            ))}
          </ol>
          <p className="text-gray-700 leading-relaxed mt-6">
            Which country exercises jurisdiction in a given case is settled between the two
            governments under the SOFA. It is not something this page — or any lawyer — can promise
            you in advance.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed mt-4">
            {KOREAN_SIDE_GUIDES.map((g, i) => (
              <span key={g.href}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                <Link href={g.href} className="text-gold-600 hover:text-gold-700 underline underline-offset-2">
                  {g.label}
                </Link>
              </span>
            ))}
          </p>
        </section>

        {/* §7 Family members, civilians, contractors */}
        <section className="mb-12">
          <h2 className={H2}>Family members, civilians, and contractors</h2>
          <p className={P}>
            If you are a family member, a civilian employee, or a contractor and Korean police
            contact you, the Korean process above is the same one you go through, and the rule
            about a U.S. representative being present applies to you too. What differs is funding
            — see the table above — and, for contractors, the fact that you will be retaining
            counsel yourself.
          </p>
          <p className={P}>
            If the sponsor is away on duty, a spouse can consult us by video or phone.
          </p>
        </section>

        {/* §7 Not a criminal matter? */}
        <section className="mb-12">
          <h2 className={H2}>Not a criminal matter?</h2>
          <p className={P}>
            Leases and deposits, money someone owes you, a divorce involving a Korean spouse,
            compensation after a traffic accident — these run through Korean civil and family
            courts, and they are generally at your own expense.
          </p>
          <p className={P}>
            Two honest notes. Legal assistance offices advise on many of these matters, and that
            advice is free — use it. But they cannot appear for you in a Korean court. And for
            small amounts, a lawyer may cost more than the dispute is worth; we say so at the
            consultation.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            {NON_CRIMINAL_LINKS.map((g, i) => (
              <span key={g.href}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                <Link href={g.href} className="text-gold-600 hover:text-gold-700 underline underline-offset-2">
                  {g.label}
                </Link>
              </span>
            ))}
          </p>
        </section>

        {/* §8 Why people in the military community come to us — verifiable facts only */}
        <section className="mb-12">
          <h2 className={H2}>Why people in the military community come to us</h2>
          <ul className="space-y-3">
            {WHY_US.map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-700">
                <Icons.ArrowRight className="w-4 h-4 text-gold-500 mt-1.5 shrink-0" aria-hidden="true" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          {/* PENDING — experience statement (awaiting confirmation). Do not render. */}
        </section>

        {/* §9 Non-affiliation notice + sources */}
        <section className="mb-12 border border-gray-200 rounded-xl p-6 md:p-8 bg-slate-50">
          <p className="text-gray-700 leading-relaxed">
            <strong className="text-navy-900">SOL &amp; LUNA is an independent Korean law firm.</strong>{' '}
            It is not affiliated with, endorsed by, or officially connected to USFK, the U.S. Army,
            the U.S. Air Force, or any U.S. Government agency. What this page says about U.S.
            regulations is general information drawn from the published sources below, reviewed{' '}
            {REVIEWED}. Your legal office is the authority on the U.S. side, and nothing here is
            advice on military law.
          </p>
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500 mt-6 mb-3">Sources</h2>
          <ul className="space-y-2">
            {SOURCES.map((s) => (
              <li key={s.href} className="text-sm leading-relaxed">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-600 hover:text-gold-700 underline underline-offset-2"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Guides for USFK and SOFA personnel — fills in as tagged guides are published */}
        <TaggedGuides tag="usfk-sofa" heading="Guides for USFK and SOFA personnel" />

        <p className={P}>
          Already left Korea with something unresolved?{' '}
          <Link href="/korea-legal-matters-from-abroad" className={LINK}>
            See what can be handled from abroad.
          </Link>
        </p>

        {/* No-pressure paragraph (site standard) */}
        <p className={P}>
          One more thing worth knowing: a consultation here does not commit you to anything. Some
          people book an assessment, learn where they stand, and decide not to pursue the matter —
          with our agreement. That is a good outcome too.
        </p>

        {/* Consultation CTA (site standard) */}
        <section className="bg-navy-900 text-white p-8 rounded-xl mt-8">
          <h2 className="text-2xl font-serif font-bold mb-4">Request a Consultation</h2>
          <div className="mb-6">
            <ConsultationFees variant="dark" />
          </div>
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
      </div>
    </div>
  )
}
