// Guide body: SOFA Families, Civilians, and Contractors — When Korean Police Contact You
// Authored via the english-guide-writer skill workflow (usfk-sofa brief PART D-3 and D-4,
// merged into one guide by agreement with the user, 2026-11-30: the two topics shared most
// of their content with each other and with the funding guide).
// Wording ceiling: references/usfk-sofa.md. U.S. rules are described only as what the
// published regulation says (source named, no paragraph numbers). Not covered on purpose:
// procedures for minors, employment or contract consequences, visa effects, who counts as
// an invited contractor. Regulation text checked against the original — see REVIEW-GUIDES.md.

import Image from 'next/image'
import Link from 'next/link'
import {
  GuideSummary,
  GuideToc,
  Term,
  Caption,
  Callout,
  GuideFlow,
  GuideFaq,
} from '@/components/guide/GuideComponents'

const H2 = 'text-2xl font-serif font-bold text-navy-900 mt-12 mb-4 scroll-mt-28'
const P = 'text-gray-700 leading-relaxed mb-4'
const TH = 'text-left text-xs font-bold uppercase tracking-wider text-gray-500 px-4 py-3'
const TD = 'px-4 py-3 text-sm text-gray-700 leading-relaxed align-top'
const LINK = 'text-navy-900 underline decoration-gold-400 underline-offset-2 hover:text-gold-600'

// The direct PDF address for Reg 1-44 returns 404; the USFK Publications page lists the current file.
const REG_URL = 'https://www.usfk.mil/Resources/Publications/'

export default function SofaFamilyCiviliansContractorsKoreanPolice() {
  return (
    <>
      <Image
        src="/assets/guides/sofa-family-hero.jpg"
        alt="A phone lying on a kitchen table beside a cup in morning light — a military spouse, DoD civilian or contractor learns that Korean police want to speak with them"
        width={1600}
        height={900}
        priority
        className="rounded-lg mb-8"
      />

      <GuideSummary>
        <ul className="list-disc pl-5">
          <li>
            If you hold SOFA status as a <strong>family member, civilian employee, or
            contractor</strong>, a Korean police matter runs through the{' '}
            <strong>same Korean process</strong> a service member faces.
          </li>
          <li>
            The request to appear usually reaches you <strong>indirectly</strong> — through your
            sponsor, supervisor, or employer — because of how the published USFK regulation
            routes it.
          </li>
          <li>
            When Korean authorities question a covered person as a suspect, the USFK regulation
            calls for a U.S. representative. The representative observes the interview on behalf
            of the command. Your defense lawyer advises you.
          </li>
          <li>
            You may select a qualified Korean lawyer. U.S. payment depends on status and approval.
            The USFK regulation excludes invited contractor employees and their dependents from
            U.S. payment of counsel fees.
          </li>
          <li>
            Whether you hold SOFA status at all is a question to{' '}
            <strong>confirm with the legal office</strong>, not to assume.
          </li>
        </ul>
      </GuideSummary>

      <p className={P}>
        Most of what is written about Korean criminal cases under SOFA assumes the reader wears a
        uniform. Many of the people Korean police actually call do not: a military spouse after a
        traffic collision, a DoD civilian after an argument off post, a contractor named in a
        complaint. If you are one of them, you have no first sergeant to ask, and the call may
        come to you second-hand.
      </p>
      <p className={P}>
        This guide covers what stays the same for family members, civilians, and contractors
        under SOFA when Korean police contact you, how the request reaches you, who to call and
        in what order, and what differs by status. What it says about U.S. rules is general
        information as of the April 2021 edition of the USFK regulation on criminal jurisdiction.
        It does not cover the separate procedures that apply when the person involved is a minor.
      </p>

      <GuideToc
        items={[
          { href: '#same', label: '1. What is the same as for a service member' },
          { href: '#route', label: '2. How the request reaches you' },
          { href: '#first-calls', label: '3. Who to call, and in what order' },
          { href: '#by-status', label: '4. What differs by status' },
          { href: '#common-mistakes', label: '5. Common mistakes' },
        ]}
      />

      <h2 id="same" className={H2}>
        1. What is the same as for a service member
      </h2>
      <p className={P}>
        The{' '}
        <a href={REG_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          published USFK regulation
        </a>{' '}
        defines the people it covers broadly: military personnel, members of the civilian
        component and their dependents, employees of invited contractors and their dependents —
        and it says dependents are included regardless of their nationality. For everyone in that
        group, three things hold.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>The Korean process is the same.</strong> Korean police question you, the case
          goes to the prosecutor or is closed, and any trial is in a Korean court under Korean
          law. Not being in the military does not move the case anywhere else.
        </li>
        <li>
          <strong>The SOFA rep rule is the same.</strong> The regulation says its provisions on
          U.S. representatives apply equally to military members, civilian component members,
          invited contractor employees, and dependents. Who that person is, and what they will
          and will not do, is covered in{' '}
          <Link href="/guides/criminal-defense/sofa-rep-at-korean-police-questioning" className={LINK}>
            The SOFA Rep at Police Questioning
          </Link>
          .
        </li>
        <li>
          <strong>Choosing counsel.</strong> People with SOFA status may select qualified Korean
          civilian counsel. If you seek U.S. funding, ask your installation legal office which
          selection and contracting requirements apply before committing to fees.
        </li>
      </ul>

      <h2 id="route" className={H2}>
        2. How the request reaches you
      </h2>
      <p className={P}>
        This is where your situation differs most from a soldier&rsquo;s. Under the arrangements
        published with the regulation, when Korean authorities want a person with SOFA status as
        a witness or a suspect, the request goes in writing to the nearest area provost marshal
        or security police office. That office then contacts the person&rsquo;s commanding
        officer, supervisor, or employer — or, for a family member, the sponsor — who makes the
        arrangements for the person to attend.
      </p>
      <p className={P}>
        In practice that means you may first hear of it from your spouse, your boss, or your
        company rather than from a Korean officer. Two consequences are worth knowing before the
        conversation happens.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>Ask for the request itself.</strong> The written request states your name, and
          the place and time the Korean authorities want you. Ask whether it names you as a
          witness or as a suspect; the answer changes how you prepare.
        </li>
        <li>
          <strong>The date can be moved for a real reason.</strong> The same arrangements say
          that if a person is not available at the requested time — illness or a similar reason —
          another time is proposed to the Korean authorities. Not turning up without that step is
          a different thing, and a bad one.
        </li>
      </ul>
      <Callout title="If Korean police contact you directly">
        <p>
          Sometimes the first contact is a phone call or a visit rather than a routed request.
          Take the officer&rsquo;s name, station, and number, say that you have SOFA status, ask
          that the request be sent through the usual channel, and then make the calls in the next section
          before you answer questions about the incident.
        </p>
      </Callout>

      <h2 id="first-calls" className={H2}>
        3. Who to call, and in what order
      </h2>
      <figure className="my-6">
        <Image
          src="/assets/guides/sofa-family-waiting.jpg"
          alt="Two empty chairs in a quiet office waiting area — a family member or civilian with SOFA status starts with the installation legal office before Korean police questioning"
          width={1600}
          height={900}
          className="rounded-lg"
        />
        <Caption>
          Start with the legal office, and choose a Korean lawyer in parallel — the Korean date
          does not wait for either.
        </Caption>
      </figure>
      <GuideFlow
        steps={[
          {
            title: 'Your sponsor or supervisor — to find out what was actually requested',
            body: 'Get the date, the place, the station, and whether you are wanted as a witness or a suspect. If your sponsor is away on duty, their unit can still be reached.',
          },
          {
            title: 'The installation legal office — for your rights and the U.S.-side process',
            body: 'It explains your rights under the SOFA, helps with selecting a Korean lawyer, and handles any request for U.S.-funded counsel. Ask it to confirm your status while you are there.',
          },
          {
            title: 'A Korean lawyer — before the questioning, not after',
            body: 'The Korean lawyer is the one who sits with you in the room and checks the Korean-language statement before you sign it.',
          },
          {
            title: 'Then attend, with the SOFA rep and your lawyer present',
            body: 'For a family member, the representative normally comes from the sponsor’s unit. You are entitled to an interpreter if you need one.',
          },
        ]}
      />
      <p className={P}>
        What the questioning itself involves is set out in{' '}
        <Link href="/guides/criminal-defense/police-interview-rights-and-interpreters" className={LINK}>
          The Police Interview: Your Rights and Interpreters
        </Link>
        .
      </p>

      <h2 id="by-status" className={H2}>
        4. What differs by status
      </h2>
      <p className={P}>
        The Korean procedure does not change with your status. What changes is on the U.S. side —
        chiefly whether the U.S. Government may pay for your Korean lawyer. As of its April 2021
        edition, the regulation says:
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full min-w-[640px] border-collapse border border-gray-200 rounded-lg">
          <thead className="bg-slate-50">
            <tr>
              <th className={TH}>If you are</th>
              <th className={TH}>Korean lawyer at U.S. expense</th>
              <th className={TH}>Worth knowing</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr>
              <td className={TD + ' font-bold text-navy-900'}>
                A family member (dependent)
              </td>
              <td className={TD}>
                May qualify in certain cases — generally serious offenses or official-duty
                cases. In less serious cases, generally at your own expense.
              </td>
              <td className={TD}>
                The request is yours to make. Your SOFA rep normally comes from your
                sponsor&rsquo;s unit.
              </td>
            </tr>
            <tr>
              <td className={TD + ' font-bold text-navy-900'}>A civilian employee</td>
              <td className={TD}>The same rule as for dependents.</td>
              <td className={TD}>
                Requests are handled within the command where you are employed.
              </td>
            </tr>
            <tr>
              <td className={TD + ' font-bold text-navy-900'}>
                An invited contractor employee, or their dependent
              </td>
              <td className={TD}>
                Not available — the regulation states that U.S. law prohibits it.
              </td>
              <td className={TD}>
                Lawyer referral lists are provided. The regulation adds that a contractor who
                cannot afford a Korean lawyer may be appointed one by the Korean government
                under Korean law.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={P}>
        Every &ldquo;may&rdquo; in that table means what it says. Funding is decided case by case
        by the command&rsquo;s Staff Judge Advocate, and it does not extend to fines or
        settlement money. The full picture — who decides, when to ask, what is not paid — is in{' '}
        <Link href="/guides/criminal-defense/who-pays-for-a-korean-lawyer-sofa" className={LINK}>
          Who Pays for a Korean Lawyer?
        </Link>
      </p>
      <p className={P}>
        The regulation does not name the Korean mechanism; it says only &ldquo;under currently
        applicable provisions of ROK domestic law.&rdquo; In Korean law, the provision that fits
        that description is the{' '}
        <Term ko="국선변호인">court-appointed defense counsel</Term> under the Criminal Procedure
        Act (art. 33). It is decided by the Korean court, in certain situations — for example
        where a defendant is detained, or asks for one because they cannot afford a lawyer. It
        works in court: at trial, and at court hearings on detention. It does not put a lawyer
        in the room with you while investigators question you, whether or not you are
        detained. If you want a lawyer there, you retain one.
      </p>
      <p className={P}>
        All of this concerns criminal cases. A lease, a deposit, money owed, or a divorce runs
        through Korean civil and family courts and is generally at your own expense, whatever
        your status.
      </p>
      <p className={P}>
        One caution about the table itself. Which row you belong to is a status question — the
        line between a civilian employee and an invited contractor matters most — and your job
        title does not settle it. Confirm your status with your legal office.
      </p>

      <h2 id="common-mistakes" className={H2}>
        5. Common mistakes
      </h2>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>Assuming it is the sponsor&rsquo;s problem to handle.</strong> The case is
          against you, the rights are yours, and the lawyer is yours to choose. Your sponsor can
          support you; they cannot answer for you.
        </li>
        <li>
          <strong>Going in alone because you are &ldquo;only a witness.&rdquo;</strong> Ask which
          you are, and get advice first if there is any chance your own conduct is in question.
        </li>
        <li>
          <strong>Treating the SOFA rep as your advocate.</strong> Under the regulation they
          represent the command and observe.
        </li>
        <li>
          <strong>Assuming you are covered because your spouse is.</strong> Funding for a
          dependent is its own request with its own answer.
        </li>
        <li>
          <strong>Waiting for a contractor&rsquo;s employer to sort it out.</strong> If you are
          an invited contractor employee, plan on retaining a Korean lawyer yourself, and ask
          your employer separately whether it offers any help.
        </li>
        <li>
          <strong>Signing a Korean-language statement you cannot read.</strong> Ask for it to be
          read back through the interpreter, and for corrections, before you sign.
        </li>
      </ul>

      <h2 className={H2}>Frequently asked questions</h2>
      <GuideFaq
        items={[
          {
            q: 'My spouse is deployed or away on duty. Can I deal with this without them?',
            a: (
              <p>
                Yes. You can retain a Korean lawyer yourself, and you can ask the legal office
                directly what it can do for you as a dependent. Let the
                sponsor&rsquo;s unit know the request exists, because the SOFA rep normally comes
                from that unit and the arrangements run through it.
              </p>
            ),
          },
          {
            q: 'I’m not a U.S. citizen — I’m a Korean or third-country spouse. Does SOFA status still apply to me?',
            a: (
              <p>
                The regulation&rsquo;s definition of persons with SOFA status includes dependents
                regardless of their nationality. Whether you are registered as a dependent in the
                sense the regulation uses is a status question, so confirm it with the legal
                office before relying on it. The Korean-side rights in this guide apply to you
                either way.
              </p>
            ),
          },
          {
            q: 'They say I’m only a witness. Do I still get a SOFA rep and a lawyer?',
            a: (
              <p>
                The routing described above covers witnesses and suspects alike. The requirement
                that a U.S. representative be present is written for people accused or suspected
                of an offense. A witness can still ask to have a lawyer accompany them, and it is
                worth doing where the line between witness and suspect is not clear — see{' '}
                <Link href="/guides/criminal-defense/received-a-police-summons" className={LINK}>
                  Received a Police Summons
                </Link>
                .
              </p>
            ),
          },
          {
            q: 'I’m a contractor and I can’t afford a lawyer. What are my options?',
            a: (
              <p>
                The regulation says lawyer referral lists are provided, and that a contractor
                employee or dependent who cannot afford a Korean lawyer may be appointed one by
                the Korean government under Korean law. That appointment is a Korean court
                decision and works in court — at trial and at detention hearings. It does not
                supply a lawyer to sit with you during questioning. So ask Korean lawyers for
                their fee in writing before you decide you cannot afford one for that stage.
              </p>
            ),
          },
        ]}
      />

      <p className={P + ' mt-8'}>
        For who handles what on each side, see our{' '}
        <Link href="/usfk-sofa-legal-matters-korea" className={LINK}>
          page for USFK and SOFA personnel
        </Link>
        . How a Korean criminal case runs from start to finish is on our{' '}
        <Link href="/practice-areas/criminal-defense" className={LINK}>
          Criminal Defense
        </Link>{' '}
        page.
      </p>

      <p className="text-sm text-gray-600 leading-relaxed mt-8">
        Source:{' '}
        <a href={REG_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          USFK Regulation 1-44, Criminal Jurisdiction Under Article XXII, Status of Forces
          Agreement (26 April 2021)
        </a>
        . Your legal office is the authority on the U.S. side; nothing here is advice on military
        law.
      </p>
      <p className="text-sm text-gray-600 leading-relaxed mt-4">
        SOL &amp; LUNA is an independent Korean law firm and is not affiliated with, endorsed by,
        or officially connected to USFK or any U.S. Government agency.
      </p>

      <p className="text-sm text-gray-500 leading-relaxed mt-10">
        Written by Attorney Chulho Choi (SOL &amp; LUNA / Law Firm Myeong, KBA-registered specialist
        in Civil and Criminal Law). Reviewed as of November 2026. Updated when laws change.
      </p>
    </>
  )
}
