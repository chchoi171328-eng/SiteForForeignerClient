// Guide body: JAG's Role in a Korean Case
// Authored via the english-guide-writer skill workflow (usfk-sofa brief PART D-2, small format).
// Focus agreed with the user (2026-11-30): what judge advocates do and do not do in a
// Korean case, rather than the one-line "no". Wording ceiling: references/usfk-sofa.md.
// U.S. rules are described only as what the published regulations say (sources named, no
// paragraph numbers); no prediction of jurisdiction, notification or command action; no
// military-law advice. Regulation text checked against the originals — see REVIEW-GUIDES.md.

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

export default function JagRoleInAKoreanCase() {
  return (
    <>
      <Image
        src="/assets/guides/jag-korean-court-hero.jpg"
        alt="Two chairs on opposite sides of a plain meeting table with two separate folders — what JAG handles and what a Korean attorney handles in a Korean court case"
        width={1600}
        height={900}
        priority
        className="rounded-lg mb-8"
      />

      <GuideSummary>
        <ul className="list-disc pl-5">
          <li>
            <strong>No.</strong> JAG — the Judge Advocate General&rsquo;s Corps, the
            military&rsquo;s own lawyers — cannot represent you before Korean police, prosecutors,
            or courts. Military attorneys are not licensed to appear there.
          </li>
          <li>
            JAG still does real work in a Korean case: explaining your{' '}
            <strong>rights under the SOFA</strong>, helping you{' '}
            <strong>select and retain a Korean attorney</strong>, and handling any request for{' '}
            <strong>U.S.-funded counsel</strong>.
          </li>
          <li>
            Two people from the U.S. side who look like help are <strong>not your lawyers</strong>:
            the U.S. representative at questioning — often introduced as the &ldquo;SOFA
            rep&rdquo; — and the trial observer in court.
          </li>
          <li>
            In the Korean proceeding, the person who speaks and acts for you is the{' '}
            <strong>Korean attorney you choose</strong>. The roles divide the work; they do not
            compete.
          </li>
        </ul>
      </GuideSummary>

      <p className={P}>
        If you have SOFA status and a Korean case has started, the natural first question is
        whether JAG can represent you in a Korean court. &ldquo;JAG&rdquo; is short for the Judge
        Advocate General&rsquo;s Corps; an individual military lawyer is a judge advocate, and
        the ones you can walk in and see work at your installation legal office. The short answer
        is no. The useful answer is longer, because judge advocates are involved in a Korean case
        in several ways — only not as your advocate in the Korean room.
      </p>
      <p className={P}>
        This guide sets out what the published regulations say military lawyers do in a Korean
        case, where the Korean attorney takes over, and which U.S.-side roles are easy to mistake
        for legal help. What it says about U.S. rules is general information as of the April 2021
        edition of the USFK regulation on criminal jurisdiction.
      </p>

      <h2 id="why-not" className={H2}>
        1. Why JAG cannot stand up for you in a Korean court
      </h2>
      <p className={P}>
        A Korean criminal case runs under Korean procedure, in Korean, before Korean police,
        prosecutors, and judges. Acting for a suspect or defendant there is the work of an
        attorney admitted in Korea. Military attorneys are not licensed to appear before Korean
        courts, and the{' '}
        <a href={REG_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          published USFK regulation
        </a>{' '}
        is built on that premise: it says that people with SOFA status are entitled to select
        qualified Korean civilian attorneys to represent them at all stages of the proceedings.
      </p>
      <p className={P}>
        So the question is not JAG <em>or</em> a Korean attorney. Each handles a different part
        of the same problem.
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
                <strong>Your Korean attorney</strong> attends questioning with you, submits
                written opinions, negotiates with the other side, and appears at trial.
              </td>
              <td className={TD}>
                <strong>Your legal office</strong> explains your rights under the SOFA and the
                U.S.-side process, and helps with selecting and retaining Korean counsel.
              </td>
            </tr>
            <tr>
              <td className={TD}>
                Korean police, the prosecutor, and the court decide the Korean case under Korean
                law.
              </td>
              <td className={TD}>
                <strong>Military defense counsel</strong> (Trial Defense Service in the Army, or
                your service&rsquo;s equivalent) defends you in military justice and adverse
                administrative matters. That is a separate track from the Korean case.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="what-jag-does" className={H2}>
        2. What judge advocates do in a Korean case
      </h2>
      <figure className="my-6">
        <Image
          src="/assets/guides/jag-korean-court-corridor.jpg"
          alt="An empty, sunlit courthouse corridor with a wooden bench — the Korean court is where the Korean attorney, not JAG, acts for a person with SOFA status"
          width={1600}
          height={900}
          className="rounded-lg"
        />
        <Caption>
          Judge advocates work around the Korean proceeding — rights, counsel, funding,
          observation. Inside it, the Korean attorney acts for you.
        </Caption>
      </figure>
      <p className={P}>
        The published regulations give military lawyers a defined set of tasks. None of them is
        courtroom advocacy, and all of them are worth using.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>Explaining your rights under the SOFA.</strong> The regulation makes advising
          an accused person of their SOFA rights part of the judge advocate function.
        </li>
        <li>
          <strong>Helping you find and retain a Korean attorney.</strong> The regulation says
          the Office of the Judge Advocate will provide assistance in the selection and
          employment of counsel. The selection itself is yours.
        </li>
        <li>
          <strong>Handling a request for U.S.-funded counsel.</strong> In certain criminal cases
          the U.S. Government may pay for your Korean attorney; the Staff Judge Advocate for your
          command has the authority to approve those funds. How that works is covered in{' '}
          <Link href="/guides/criminal-defense/who-pays-for-a-korean-lawyer-sofa" className={LINK}>
            Who Pays for a Korean Lawyer?
          </Link>
        </li>
        <li>
          <strong>Acting as a military legal advisor.</strong> Where the occasion warrants and
          circumstances permit, a judge advocate may be assigned to assist an accused person
          facing Korean proceedings. Under the{' '}
          <a href={AR_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
            joint service regulation (AR 27-50 / SECNAVINST 5820.4G)
          </a>
          , that advisor&rsquo;s primary function is to make sure you know your rights and
          obligations — and the advisor does not take on the responsibilities of defense counsel.
          Once a Korean attorney has been retained, the USFK regulation says the advisor works in
          conjunction with that attorney.
        </li>
        <li>
          <strong>Observing the trial.</strong> The regulation says trial observers are to be
          judge advocates or civilian attorneys employed by the U.S. Government. They attend the
          Korean trial and report on it. On request, an observer will assist the court and defense counsel in obtaining
          witnesses and evidence available from U.S. Government sources.
        </li>
      </ul>
      <p className={P}>
        That last point is practical. If something your defense needs sits on the U.S. side — a
        witness, a record — your Korean attorney can ask for help through that channel rather
        than treating the U.S. side as closed.
      </p>

      <h2 id="not-your-lawyer" className={H2}>
        3. Two roles that are easy to mistake for your lawyer
      </h2>
      <p className={P}>
        <strong>The U.S. representative at questioning.</strong> This is the person most people
        actually meet, and they will usually introduce themselves as the &ldquo;SOFA rep,&rdquo;
        not as JAG. The regulation requires a U.S. representative to be present whenever Korean authorities question a person with SOFA
        status. It also says who that person is and is not: a military member of grade E-6 or
        above, or a civilian of GS-6 or higher, normally from your own unit — not a lawyer by
        role. In the regulation&rsquo;s words, U.S. representatives represent the command, not
        suspects, and serve as impartial observers, not as advisors. Before questioning, the
        representative should make sure you understand your rights: that you need not make
        incriminating statements, that statements may be used against you, that you have the
        right to legal counsel and to a competent interpreter, and that you should not sign a
        statement written in a language you cannot understand.
      </p>
      <p className={P}>
        <strong>The trial observer.</strong> The observer is a lawyer, and is in the courtroom.
        But the regulation is explicit that trial observers will not be a member of the defense
        team and will not interject themselves into the proceedings. Their report goes to the
        command.
      </p>
      <Callout variant="warning" title="A U.S. face in the room is not a defense">
        Neither the representative nor the observer will object, argue, or negotiate for you.
        Going into Korean questioning on the assumption that &ldquo;someone from the U.S. side
        will be there&rdquo; leaves you without anyone whose job is your defense. What the
        questioning itself involves is covered in{' '}
        <Link href="/guides/criminal-defense/police-interview-rights-and-interpreters" className={LINK}>
          The Police Interview: Your Rights and Interpreters
        </Link>
        .
      </Callout>

      <h2 id="working-together" className={H2}>
        4. Making the two sides work together
      </h2>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>Go to the legal office first, and early.</strong> Its advice costs you nothing,
          and the funding question starts there.
        </li>
        <li>
          <strong>Choose the Korean attorney in parallel</strong>, not afterwards. The Korean
          side keeps its own calendar.
        </li>
        <li>
          <strong>Tell each lawyer that the other exists.</strong> Your Korean attorney should
          know whether a military legal advisor or military defense counsel is involved, so the
          two sides can coordinate rather than work blind.
        </li>
        <li>
          <strong>Keep the questions in the right place.</strong> What Korean police, the
          prosecutor, or the court may do is a question for the Korean attorney. What your
          command may do is a question for your legal office and military defense counsel.
        </li>
      </ul>
      <p className={P}>
        One thing no one on either side can tell you in advance: which country exercises
        jurisdiction in a given case is settled between the two governments under the SOFA.
      </p>

      <h2 className={H2}>Frequently asked questions</h2>
      <GuideFaq
        items={[
          {
            q: 'I’m a family member or a civilian employee. Does any of this apply to me?',
            a: (
              <p>
                The regulation says its provisions on U.S. representatives apply equally to
                military members, civilian component members, invited contractor employees, and
                dependents, and that anyone with SOFA status may select a Korean attorney. What
                differs by status is funding. Which legal office services you can use is a
                question to put to that office directly.
              </p>
            ),
          },
          {
            q: 'Is the “SOFA rep” at my questioning a JAG officer?',
            a: (
              <p>
                Not by role. The regulation describes the representative as a mature military
                member of grade E-6 or above, or a civilian rated GS-6 or higher, normally from
                your unit or your sponsor&rsquo;s, and not related to you. That person observes
                for the command and checks that you know your rights; they do not advise you.
              </p>
            ),
          },
          {
            q: 'Can I rely on the military legal advisor instead of hiring a Korean attorney?',
            a: (
              <p>
                The two are different jobs. Under the joint service regulation, a legal advisor
                makes sure you understand your rights and obligations and does not assume the
                responsibilities of defense counsel. Representation before Korean police,
                prosecutors, and courts is the Korean attorney&rsquo;s work.
              </p>
            ),
          },
          {
            q: 'My Korean case and a command action are running at the same time. Who coordinates?',
            a: (
              <p>
                You do, by keeping both sets of lawyers informed. The Korean attorney handles
                the Korean proceeding; your legal office and military defense counsel handle the
                military side, and nothing in this guide is advice on that side. Ask each lawyer
                what they need from the other before you make a statement in either track.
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
