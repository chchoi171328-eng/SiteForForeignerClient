// Guide body: The SOFA Rep at Korean Police Questioning
// Authored via the english-guide-writer skill workflow (usfk-sofa brief PART D-2, small format).
// Topic agreed with the user (2026-11-30): the brief's "Can JAG Represent Me in a Korean
// Court?" duplicated the hub, so this guide covers the person readers actually meet — the
// U.S. representative ("SOFA rep") — and keeps the JAG question to one section.
// Wording ceiling: references/usfk-sofa.md. U.S. rules are described only as what the
// published regulations say (sources named, no paragraph numbers); no prediction of
// jurisdiction, custody, notification or command action; no military-law advice.
// Regulation text checked against the originals — see REVIEW-GUIDES.md.

import Image from 'next/image'
import Link from 'next/link'
import { GuideSummary, Caption, Callout, GuideFaq } from '@/components/guide/GuideComponents'

const H2 = 'text-2xl font-serif font-bold text-navy-900 mt-12 mb-4 scroll-mt-28'
const P = 'text-gray-700 leading-relaxed mb-4'
const TH = 'text-left text-xs font-bold uppercase tracking-wider text-gray-500 px-4 py-3'
const TD = 'px-4 py-3 text-sm text-gray-700 leading-relaxed align-top'
const LINK = 'text-navy-900 underline decoration-gold-400 underline-offset-2 hover:text-gold-600'

// The direct PDF address for Reg 1-44 returns 404; the USFK Publications page lists the current file.
const REG_URL = 'https://www.usfk.mil/Resources/Publications/'
const AR_URL = 'https://armypubs.army.mil/epubs/DR_pubs/DR_a/pdf/web/r27_50.pdf'

export default function SofaRepAtKoreanPoliceQuestioning() {
  return (
    <>
      <Image
        src="/assets/guides/sofa-rep-hero.jpg"
        alt="A plain interview room with a table and three empty chairs, one set slightly apart — the SOFA rep sits in on Korean police questioning as an observer"
        width={1600}
        height={900}
        priority
        className="rounded-lg mb-8"
      />

      <GuideSummary>
        <ul className="list-disc pl-5">
          <li>
            The USFK regulation requires a <strong>U.S. representative</strong> when Korean
            authorities question a person covered by SOFA as a suspect or accused.
          </li>
          <li>
            The SOFA rep <strong>represents the command, not you</strong>. The published USFK
            regulation calls them an impartial observer, not an advisor.
          </li>
          <li>
            What they do for you is narrow but real: before questioning, they make sure you{' '}
            <strong>know your rights</strong> — silence, counsel, an interpreter, and not signing
            what you cannot read.
          </li>
          <li>
            The SOFA representative and a judge advocate have different duties. For representation
            in Korean proceedings, arrange qualified Korean counsel.
          </li>
          <li>
            The one person in the room whose job is your defense is the{' '}
            <strong>Korean lawyer you choose</strong>.
          </li>
        </ul>
      </GuideSummary>

      <p className={P}>
        If you have SOFA status and Korean police want to question you, you will not walk in
        alone. Someone from the U.S. side will be there — the SOFA rep at Korean police
        questioning is a fixed part of the process. It is natural to assume that person is on
        your side of the table. Under the published regulation, they are not on anyone&rsquo;s
        side.
      </p>
      <p className={P}>
        This guide explains who the SOFA rep is, what the regulation tells them to do and not to
        do, how that differs from JAG, and what it leaves for a Korean lawyer. What it says about
        U.S. rules is general information as of the April 2021 edition of the USFK regulation on
        criminal jurisdiction.
      </p>

      <h2 id="who" className={H2}>
        1. Who the SOFA rep is
      </h2>
      <p className={P}>
        &ldquo;SOFA rep&rdquo; is the everyday name. The{' '}
        <a href={REG_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          published USFK regulation
        </a>{' '}
        calls the role the U.S. representative, and says one must be present whenever a person
        with SOFA status who is accused or suspected of an offense is questioned by Korean
        authorities.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>Not a lawyer by role.</strong> The regulation describes a mature military
          member of grade E-6 or above, or a civilian rated GS-6 or higher — normally from your
          own unit, or your sponsor&rsquo;s.
        </li>
        <li>
          <strong>Not connected to you or the investigation.</strong> The representative must not
          be related to you by blood or marriage, and law enforcement personnel involved in
          investigating the matter should not be appointed.
        </li>
        <li>
          <strong>Briefed in advance.</strong> Designated representatives are briefed on their
          duties by the servicing legal office.
        </li>
        <li>
          <strong>Available around the clock.</strong> Commands are to keep enough designated
          representatives for a 24-hour response, with one on the way within an hour of
          notification. If your unit is far away, the nearest U.S. installation appoints one on
          an interim basis.
        </li>
      </ul>
      <p className={P}>
        The regulation says these provisions apply equally to military members, civilian
        component members, invited contractor employees, and dependents. A spouse or a civilian
        employee called in for questioning gets a SOFA rep on the same terms.
      </p>

      <h2 id="does-and-does-not" className={H2}>
        2. What the SOFA rep does — and does not do
      </h2>
      <p className={P}>
        The regulation puts it in one line: U.S. representatives represent the command, not
        suspects, and serve as impartial observers, not as advisors for suspects.
      </p>
      <p className={P}>
        <strong>What they do.</strong> Before questioning starts, the representative should make
        sure you understand that:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>you have the right not to make statements that could incriminate you;</li>
        <li>anything you say or write may be used against you;</li>
        <li>you have the right to legal counsel;</li>
        <li>a U.S. representative must be present for the covered suspect interview,</li>
        <li>you have the right to a competent interpreter if you consider one necessary; and</li>
        <li>you should not sign any statement written in a language you cannot understand.</li>
      </ul>
      <figure className="my-6">
        <Image
          src="/assets/guides/sofa-rep-statement.jpg"
          alt="An unsigned document and a capped pen on an interview table — a person with SOFA status should not sign a Korean-language statement they cannot understand"
          width={1600}
          height={900}
          className="rounded-lg"
        />
        <Caption>
          Your answers are written into a Korean-language statement. The last right on the SOFA
          rep&rsquo;s list is the one that matters most at the end of the session: do not sign
          what you cannot read.
        </Caption>
      </figure>
      <p className={P}>
        <strong>What they do not do.</strong> The regulation says U.S. representatives will
        neither advise the accused nor attempt to interject themselves into or interfere with the
        proceedings, except to the extent necessary to ensure that you are aware of your rights
        and able to exercise them. They will not tell you which questions to answer, correct the
        investigator, or negotiate anything.
      </p>
      <p className={P}>
        One place where the representative can matter is interpretation. Korean authorities
        provide the interpreter, and under the arrangements published with the regulation, if
        you or the U.S. representative objects to a particular interpreter for incompetence or
        prejudice, the Korean authorities will consider using another qualified one. If you
        cannot follow the interpreter, say so in the room.
      </p>
      <Callout variant="warning" title="An observer is not a defense">
        Going into questioning on the assumption that &ldquo;someone from the U.S. side will be
        there&rdquo; leaves you with a witness to the session and no one whose job is to protect
        your position in it.
      </Callout>

      <h2 id="jag" className={H2}>
        3. Is the SOFA rep JAG? Can JAG represent you in a Korean court?
      </h2>
      <p className={P}>
        No, and no. &ldquo;JAG&rdquo; is short for the Judge Advocate General&rsquo;s Corps — the
        military&rsquo;s own lawyers. An individual military lawyer is a judge advocate, and the
        ones you can walk in and see work at your installation legal office. The SOFA rep is not
        one of them by role.
      </p>
      <p className={P}>
        A U.S. military legal appointment alone does not qualify a lawyer to practice before
        Korean courts. Your installation legal office can
        explain your rights under the SOFA and the U.S.-side process, help you select and retain
        a Korean attorney, and handle any request for U.S.-funded counsel — covered in{' '}
        <Link href="/guides/criminal-defense/who-pays-for-a-korean-lawyer-sofa" className={LINK}>
          Who Pays for a Korean Lawyer?
        </Link>{' '}
        Where circumstances permit, a judge advocate may also be assigned as a military legal
        advisor. Under the{' '}
        <a href={AR_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          joint service regulation (AR 27-50 / SECNAVINST 5820.4G)
        </a>
        , that advisor makes sure you know your rights and obligations and does not assume the
        responsibilities of defense counsel.
      </p>
      <p className={P}>
        A third U.S.-side role appears later, if the case goes to trial: the{' '}
        <strong>trial observer</strong>. The regulation says observers are to be judge advocates
        or civilian attorneys employed by the U.S. Government, that they attend and report on the
        trial, and that they will not be a member of the defense team. On request, an observer
        will assist the court and defense counsel in obtaining witnesses and evidence available
        from U.S. Government sources.
      </p>

      <h2 id="korean-lawyer" className={H2}>
        4. What that leaves for the Korean lawyer
      </h2>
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
                <strong>Your Korean lawyer</strong> sits with you in questioning, checks the
                written statement before you sign, submits written opinions, negotiates with the
                other side, and appears at trial.
              </td>
              <td className={TD}>
                <strong>The SOFA rep</strong> observes the questioning for the command and makes
                sure you know your rights.
              </td>
            </tr>
            <tr>
              <td className={TD}>
                Korean police, the prosecutor, and the court decide the Korean case under Korean
                law.
              </td>
              <td className={TD}>
                <strong>Your legal office</strong> explains the SOFA and the U.S.-side process.
                Anything your command may do separately is a matter for the legal office and
                military defense counsel.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={P}>
        The regulation says people with SOFA status are entitled to select a qualified Korean
        civilian attorney for all stages of the proceedings, and the arrangements published with
        it say a suspect has the right to consult confidentially with counsel at any time during
        preliminary investigations. Three practical points follow.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>Use the rights the SOFA rep reads you.</strong> Asking for an interpreter and
          for your lawyer is not obstruction; it is the list.
        </li>
        <li>
          <strong>Have the Korean lawyer in the room, not on call.</strong> The moment that
          decides most is the reading and signing of the statement.
        </li>
        <li>
          <strong>Keep questions in the right place.</strong> What Korean police may do next is
          for the Korean lawyer. What your command may do is for your legal office.
        </li>
      </ul>
      <p className={P}>
        How the questioning itself runs — the record, video recording, time limits — is covered
        in{' '}
        <Link href="/guides/criminal-defense/police-interview-rights-and-interpreters" className={LINK}>
          The Police Interview: Your Rights and Interpreters
        </Link>
        .
      </p>

      <h2 className={H2}>Frequently asked questions</h2>
      <GuideFaq
        items={[
          {
            q: 'I’m a spouse, a civilian employee, or a contractor. Do I get a SOFA rep too?',
            a: (
              <p>
                The regulation says its provisions on U.S. representatives apply equally to
                military members, civilian component members, invited contractor employees, and
                dependents. Whether you hold SOFA status is a question to confirm with your legal
                office rather than assume from your job or relationship.
              </p>
            ),
          },
          {
            q: 'Can I ask the SOFA rep what I should say?',
            a: (
              <p>
                You can ask, but the regulation tells them not to advise you. They can confirm
                your rights — that you may stay silent, have counsel, and have an interpreter —
                and that is where their role stops. Questions about what to say belong with your
                Korean lawyer, before the session.
              </p>
            ),
          },
          {
            q: 'Is what I say in front of the SOFA rep private from my command?',
            a: (
              <p>
                Do not assume so. The representative is there on the command&rsquo;s behalf, as
                an observer. What the command does with anything from the session is a question
                for your legal office, not something this guide can tell you.
              </p>
            ),
          },
          {
            q: 'Questioning is about to start and no SOFA rep has arrived. What do I do?',
            a: (
              <p>
                Say so, plainly and politely, and ask that the representative and your lawyer be
                present before you answer questions about the incident. The regulation requires a
                U.S. representative whenever a person with SOFA status is questioned as a
                suspect, and commands are to have one on the way within an hour of notification.
              </p>
            ),
          },
        ]}
      />

      <p className={P + ' mt-8'}>
        For the full picture of who handles what — and who pays — see our{' '}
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
        Sources:{' '}
        <a href={REG_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          USFK Regulation 1-44, Criminal Jurisdiction Under Article XXII, Status of Forces
          Agreement (26 April 2021)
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
