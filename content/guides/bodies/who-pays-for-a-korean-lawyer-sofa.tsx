// Guide body: Who Pays for a Korean Lawyer in a SOFA Criminal Case
// Authored via the english-guide-writer skill workflow (usfk-sofa brief PART D-1).
// Wording ceiling: the skill's references/usfk-sofa.md. U.S. rules are described only as
// what the published regulation says (source named, no paragraph numbers); funding is
// always "may"; no prediction of jurisdiction, notification or command action; no
// military-law advice. Korean statutes verified against law.go.kr — see REVIEW-GUIDES.md.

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

// The direct PDF address returns 404; the USFK Publications page lists the current file.
const REG_URL =
  'https://www.usfk.mil/Resources/Publications/'
const USC_URL = 'https://www.law.cornell.edu/uscode/text/10/1037'
const AR_URL = 'https://armypubs.army.mil/epubs/DR_pubs/DR_a/pdf/web/r27_50.pdf'
const DODI_URL = 'https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/552501p.pdf'

export default function WhoPaysForAKoreanLawyerSofa() {
  return (
    <>
      <Image
        src="/assets/guides/who-pays-hero.jpg"
        alt="A desk with a closed folder, a pen and a calculator in morning light — working out who pays for a Korean lawyer in a SOFA criminal case"
        width={1600}
        height={900}
        priority
        className="rounded-lg mb-8"
      />

      <GuideSummary>
        <ul className="list-disc pl-5">
          <li>
            In a Korean criminal case, the U.S. Government <strong>may</strong> pay for your
            Korean lawyer under 10 U.S.C. § 1037. It is <strong>never automatic</strong>.
          </li>
          <li>
            <strong>Your command&rsquo;s Staff Judge Advocate decides</strong>, case by case. The
            request goes through your installation legal office — not through a law firm.
          </li>
          <li>
            The published USFK regulation treats people differently by status:{' '}
            <strong>service members</strong>, <strong>civilian employees and dependents</strong>,
            and <strong>invited contractors</strong> are three different answers.
          </li>
          <li>
            Funding, where it applies, is for <strong>counsel fees and certain court costs</strong>.
            It does not extend to <strong>fines or damages</strong> — so expect settlement money
            to be your own cost.
          </li>
          <li>
            <strong>You choose the Korean lawyer</strong> either way, and that lawyer owes their
            duties to you, whoever pays.
          </li>
        </ul>
      </GuideSummary>

      <p className={P}>
        If you have SOFA status and Korean police have opened a case, one of the first things you
        will hear is &ldquo;get a Korean lawyer.&rdquo; The second thing you will wonder is who
        pays for a Korean lawyer in a SOFA case — you, or the U.S. Government. The honest answer
        is that it depends on your status and on the case, and that someone other than you or
        your lawyer makes the decision.
      </p>
      <p className={P}>
        The mechanism has a name: U.S.-funded foreign counsel. A federal statute allows the
        military departments to pay for a lawyer when a person connected with the armed forces
        faces a foreign court, and the published USFK regulation on criminal jurisdiction says how
        that works in Korea.
      </p>
      <p className={P}>
        What matters is the order: ask early, and ask the right office. This guide sets out what
        the published sources say by status, who decides, what the money does not reach, and what
        your options are when funding does not apply. Everything said here about U.S. rules is
        general information as of the April 2021 edition of the regulation.
      </p>

      <GuideToc
        items={[
          { href: '#two-questions', label: '1. Two separate questions: who chooses, and who pays' },
          { href: '#the-rule', label: '2. Where the funding comes from — and who decides' },
          { href: '#by-status', label: '3. What the regulation says, by status' },
          { href: '#how-to-ask', label: '4. When and how to ask' },
          { href: '#not-covered', label: '5. What funding does not reach' },
          { href: '#no-funding', label: '6. If funding does not apply' },
          { href: '#common-mistakes', label: '7. Common mistakes' },
        ]}
      />

      <h2 id="two-questions" className={H2}>
        1. Two separate questions: who chooses, and who pays
      </h2>
      <p className={P}>
        People often merge these, and it causes delay. They are answered by different rules.
      </p>
      <p className={P}>
        <strong>Who chooses.</strong> The{' '}
        <a href={REG_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          published USFK regulation on criminal jurisdiction
        </a>{' '}
        states that people with SOFA status may select a qualified Korean civilian attorney for
        every stage of the proceedings. Your legal office can help with the process of retaining
        one. The choice is yours.
      </p>
      <p className={P}>
        <strong>Who pays.</strong> That is a funding decision made on the U.S. side, described in
        the next section. It does not change who the lawyer works for: a Korean attorney retained
        for you owes their duties to you under Korean law — not to the command, and not to the
        U.S. Government — whoever pays the fee.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full min-w-[560px] border-collapse border border-gray-200 rounded-lg">
          <thead className="bg-slate-50">
            <tr>
              <th className={TH}>Korean side</th>
              <th className={TH}>U.S. side</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr>
              <td className={TD}>
                Police questioning, the prosecutor&rsquo;s decision, and any trial run under
                Korean law. Your Korean lawyer represents you there.
              </td>
              <td className={TD}>
                Whether U.S. funds pay for that lawyer is decided by your command&rsquo;s Staff
                Judge Advocate. Your legal office handles the request.
              </td>
            </tr>
            <tr>
              <td className={TD}>
                Fines, compensation, and any settlement with the victim are set in the Korean
                case.
              </td>
              <td className={TD}>
                Anything your command may do separately is a matter for your legal office and
                military defense counsel — not for a Korean lawyer.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="the-rule" className={H2}>
        2. Where the funding comes from — and who decides
      </h2>
      <p className={P}>
        The legal basis is{' '}
        <a href={USC_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          10 U.S.C. § 1037
        </a>
        , a federal statute on counsel before foreign judicial tribunals. It says the Secretary
        concerned <em>may</em> employ counsel and pay counsel fees and related costs. The word is
        &ldquo;may.&rdquo; The statute creates an authority to pay, and the regulations beneath it
        —{' '}
        <a href={DODI_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          DoD Instruction 5525.01
        </a>{' '}
        and, in Korea, the USFK regulation — set out when that authority is used.
      </p>
      <p className={P}>
        In practice the decision belongs to your command&rsquo;s{' '}
        <strong>Staff Judge Advocate (SJA)</strong>, who decides case by case. Two consequences
        follow. First, no Korean law firm can tell you that you qualify; a firm can only tell you
        what the published rules say. Second, how serious the Korean case looks to you is not the
        test — the regulation&rsquo;s own categories are, and your legal office applies them.
      </p>
      <Callout title="Approval comes from the command">
        <p>
          If you think your case might qualify, tell your legal office early — approval comes from
          the command, not from a law firm.
        </p>
      </Callout>

      <h2 id="by-status" className={H2}>
        3. What the regulation says, by status
      </h2>
      <p className={P}>
        The published regulation does not give one answer for everyone with SOFA status. As of
        its April 2021 edition, it distinguishes three groups in criminal cases:
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full min-w-[560px] border-collapse border border-gray-200 rounded-lg">
          <thead className="bg-slate-50">
            <tr>
              <th className={TH}>Your status</th>
              <th className={TH}>U.S.-funded Korean counsel in a criminal case</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr>
              <td className={TD + ' font-bold text-navy-900'}>Service members</td>
              <td className={TD}>
                May be approved in certain serious cases or official-duty cases, when you request
                it.
              </td>
            </tr>
            <tr>
              <td className={TD + ' font-bold text-navy-900'}>
                Civilian employees and dependents
              </td>
              <td className={TD}>
                May qualify in serious or official-duty cases. In less serious, off-duty cases,
                the regulation says you will generally retain counsel at your own expense.
              </td>
            </tr>
            <tr>
              <td className={TD + ' font-bold text-navy-900'}>
                Invited contractor employees and their dependents
              </td>
              <td className={TD}>
                Not available — the regulation states that U.S. law prohibits it. Lawyer referral
                lists are provided instead.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={P}>
        Those provisions are written for people suspected or accused of an offense. If you are a
        victim or a complainant, expect to retain a Korean lawyer at your own expense, and ask
        your legal office whether any exception applies.
      </p>
      <p className={P}>
        Two cautions about reading this table. Which group you belong to is itself a status
        question — particularly the line between a civilian employee and an invited contractor —
        so confirm your status with your legal office rather than assuming it from your job
        title. And &ldquo;may&rdquo; in every row means what it says: fitting a category makes a
        request possible, not granted.
      </p>

      <h2 id="how-to-ask" className={H2}>
        4. When and how to ask
      </h2>
      <figure className="my-6">
        <Image
          src="/assets/guides/who-pays-request.jpg"
          alt="A plain appointment notebook and a phone on an office desk — raising a request for U.S.-funded Korean counsel with the legal office early"
          width={1600}
          height={900}
          className="rounded-lg"
        />
        <Caption>
          The funding request runs through your legal office, and the Korean case keeps its own
          calendar. Raising the question on day one keeps the two from colliding.
        </Caption>
      </figure>
      <GuideFlow
        steps={[
          {
            title: 'Tell your legal office as soon as Korean authorities are involved',
            body: 'For people with SOFA status, a request to appear usually arrives through U.S. military channels. Whichever way you learn of it, say plainly that you want to ask about U.S.-funded Korean counsel.',
          },
          {
            title: 'Start choosing your Korean lawyer at the same time',
            body: 'The choice is yours and does not wait on the funding answer. Tell the lawyer at the first contact that a funding request is being made, so the fee arrangement can be written with that in mind.',
          },
          {
            title: 'Ask the legal office the timing question directly',
            body: 'Ask what happens to fees for work done before a decision is made. Do not assume that fees already paid will be picked up later; get the answer from the office that decides.',
          },
          {
            title: 'Keep the Korean dates in view',
            body: 'A Korean questioning date is set on the Korean side. If the funding question is still open when that date approaches, raise it with both your legal office and your Korean lawyer rather than attending unprepared.',
          },
        ]}
      />
      <p className={P}>
        If funding is approved, the contract is not between you and the lawyer. Under the joint
        service regulation that the USFK regulation points to (
        <a href={AR_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          AR 27-50 / SECNAVINST 5820.4G
        </a>
        ), the command enters into a written contract, on behalf of the United States, with the
        lawyer you selected. That contract covers the case in the court of first instance only;
        an appeal needs a supplemental agreement. The same regulation says fees should not exceed
        what a Korean client would pay in similar circumstances. So expect the lawyer you choose
        to have registration and payment paperwork to complete with the legal office — and none
        of it changes whose lawyer it is.
      </p>
      <p className={P}>
        This guide does not describe how long a decision takes or how often requests are granted
        — those are not published in a form anyone outside the command can responsibly quote.
        For what the questioning itself involves, see{' '}
        <Link href="/guides/criminal-defense/police-interview-rights-and-interpreters" className={LINK}>
          The Police Interview: Your Rights and Interpreters
        </Link>
        .
      </p>

      <h2 id="not-covered" className={H2}>
        5. What funding does not reach
      </h2>
      <p className={P}>
        Where funding is approved, it is for counsel fees and certain court costs. The published
        U.S. rules on this funding do not extend to <strong>fines</strong> or{' '}
        <strong>damages</strong>.
      </p>
      <p className={P}>
        That matters more in Korea than most newcomers expect, because of{' '}
        <Term ko="합의">hapui</Term> — a private settlement with the victim. A settlement is not
        an admission, and it does not end every case by itself, but Korean criminal practice
        weighs it heavily, and in some offenses the victim&rsquo;s wish decides whether the case
        can continue at all. Settlement money is compensation. Expect it to be your own cost, and
        confirm with your legal office. How settlements work, and what they can and cannot do, is
        covered in{' '}
        <Link href="/guides/criminal-defense/hapui-settlement-in-criminal-cases" className={LINK}>
          Settlement (Hapui) in Criminal Cases
        </Link>
        .
      </p>
      <p className={P}>
        The same goes for a fine imposed by a Korean court, including one that arrives by mail as
        a{' '}
        <Link href="/guides/criminal-defense/summary-orders-and-formal-trial" className={LINK}>
          summary order
        </Link>
        : it is yours to pay.
      </p>
      <Callout variant="warning" title="Don&rsquo;t budget on an assumption">
        A funded lawyer and a funded outcome are different things. Planning a settlement offer
        around money you expect the U.S. Government to provide can leave you unable to complete
        the settlement at the moment it would matter.
      </Callout>

      <h2 id="no-funding" className={H2}>
        6. If funding does not apply
      </h2>
      <p className={P}>
        For many people it will not: a contractor, a dependent in a minor off-duty case, a victim
        filing a complaint, or a service member whose case falls outside the regulation&rsquo;s
        categories. Three things are still true.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>You can still retain a Korean lawyer at your own expense</strong>, and the
          right to choose is the same. Ask for the fee in writing before you sign, including what
          counts as the end of the engagement.
        </li>
        <li>
          <strong>Your legal office remains useful.</strong> It explains your rights under the
          SOFA and the U.S.-side process, and that advice costs you nothing. What it cannot do is
          appear for you before Korean police, prosecutors, or courts.
        </li>
        <li>
          <strong>Korean law has its own court-appointed counsel.</strong> The Criminal Procedure
          Act (art. 33) provides for a{' '}
          <Term ko="국선변호인">court-appointed defense counsel</Term> in certain situations —
          for example, where a defendant is detained, or asks for one because they cannot afford
          a lawyer. It is decided by the Korean court and works in court: at trial, and at
          court hearings on detention. It does not put a lawyer in the room with you while
          investigators question you, whether or not you are detained. If you want a lawyer
          there, you retain one.
        </li>
      </ul>
      <p className={P}>
        Outside criminal cases, the answer is simpler. Leases and deposits, money owed, divorce,
        and compensation claims after an accident run through Korean civil and family courts and
        are generally at your own expense. For a small claim, a lawyer may cost more than the
        dispute is worth — a fact worth hearing before you retain one.
      </p>

      <h2 id="common-mistakes" className={H2}>
        7. Common mistakes
      </h2>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>Waiting for the funding answer before speaking to any lawyer.</strong> Choosing
          a lawyer and asking about funding are separate tracks. Run them together.
        </li>
        <li>
          <strong>Assuming status settles it.</strong> Being a service member does not make a
          case qualify, and being a civilian employee does not rule it out.
        </li>
        <li>
          <strong>Treating the U.S. representative as your adviser.</strong> Under the published
          regulation, the U.S. representative present at Korean questioning is there for the
          command. The person representing you is the Korean lawyer you choose.
        </li>
        <li>
          <strong>Assuming the lawyer answers to whoever pays.</strong> Under Korean law the
          duties run to you.
        </li>
        <li>
          <strong>Counting on U.S. funds for a settlement or a fine.</strong> Plan those as your
          own cost from the start.
        </li>
        <li>
          <strong>Asking a Korean lawyer about the military side.</strong> What your command may
          do is a question for your legal office and military defense counsel.
        </li>
      </ul>

      <h2 className={H2}>Frequently asked questions</h2>
      <GuideFaq
        items={[
          {
            q: 'My spouse is the service member. I’m the one Korean police contacted. Can I ask for a funded lawyer?',
            a: (
              <p>
                The published regulation says dependents may qualify in serious or official-duty
                cases, and that in less serious, off-duty cases you will generally retain counsel
                at your own expense. Ask the legal office directly, and choose your Korean lawyer
                in the meantime.
              </p>
            ),
          },
          {
            q: 'I’m a contractor. Is there really nothing?',
            a: (
              <p>
                For invited contractor employees and their dependents, the regulation states that
                U.S. law prohibits U.S.-funded counsel, and that lawyer referral lists are
                provided. Whether you are an invited contractor is a status question to confirm
                with your legal office. If you are, plan on retaining a Korean lawyer yourself,
                and ask your employer whether it offers any assistance of its own.
              </p>
            ),
          },
          {
            q: 'I already hired a Korean lawyer and paid. Can that be reimbursed?',
            a: (
              <p>
                Ask your legal office before assuming so. Nothing in this guide should be read as
                saying that fees paid before a funding decision will be reimbursed. Bring your
                fee agreement and the dates when you ask.
              </p>
            ),
          },
          {
            q: 'If the U.S. Government pays, does my lawyer report to my command?',
            a: (
              <p>
                A Korean attorney retained for you owes their duties — confidentiality among
                them — to you under Korean law, whoever pays the fee. If a funding arrangement requires the
                lawyer to submit anything to the U.S. side, such as billing records, ask the
                lawyer to explain exactly what is sent before you agree.
              </p>
            ),
          },
          {
            q: 'I was the victim of a crime in Korea. Does any of this help me?',
            a: (
              <p>
                Victims and complainants generally retain a Korean lawyer at their own expense;
                ask your legal office whether any exception applies. Filing a complaint with
                Korean police does not require a lawyer, though one can prepare it and follow the
                investigation for you — useful mainly when the facts are contested or you are
                about to leave Korea.
              </p>
            ),
          },
        ]}
      />

      <p className={P + ' mt-8'}>
        For how the roles fit together — legal office, military defense counsel, the U.S.
        representative, the trial observer, and the Korean lawyer — see our{' '}
        <Link href="/usfk-sofa-legal-matters-korea" className={LINK}>
          page for USFK and SOFA personnel
        </Link>
        . If the case is at its very start, begin with{' '}
        <Link href="/guides/criminal-defense/received-a-police-summons" className={LINK}>
          Received a Police Summons
        </Link>
        , or see how a Korean criminal case runs from start to finish on our{' '}
        <Link href="/practice-areas/criminal-defense" className={LINK}>
          Criminal Defense
        </Link>{' '}
        page.
      </p>

      <p className="text-sm text-gray-600 leading-relaxed mt-8">
        Sources:{' '}
        <a href={REG_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          USFK Regulation 1-44, Criminal Jurisdiction Under Article XXII, Status of Forces
          Agreement (26 April 2021)
        </a>
        ;{' '}
        <a href={USC_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          10 U.S.C. § 1037
        </a>
        ;{' '}
        <a href={DODI_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          DoD Instruction 5525.01
        </a>
        ;{' '}
        <a href={AR_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          AR 27-50 / SECNAVINST 5820.4G, Status of Forces Policies, Procedures, and Information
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
