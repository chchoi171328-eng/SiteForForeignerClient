// Guide body: Traffic Accidents in Korea — The Criminal Side
// Authored via the english-guide-writer skill workflow (usfk-sofa brief PART D-5).
// Written as a general guide for foreign residents with one SOFA section, as the brief
// directs; a drunk-driving accident is left to the DUI guide.
// Statutes read in the originals on law.go.kr (2026-12): Act on Special Cases Concerning
// the Settlement of Traffic Accidents arts. 3–4, Road Traffic Act arts. 54, 94, 96, 148,
// 151, 154, Act on Aggravated Punishment of Specific Crimes arts. 5-3, 5-13.
// No outcome is predicted for insurance handling, fault ratios or sentencing.
// SOFA section: wording ceiling is the skill's references/usfk-sofa.md — see REVIEW-GUIDES.md.

import Image from 'next/image'
import Link from 'next/link'
import {
  GuideSummary,
  GuideToc,
  Term,
  Caption,
  Callout,
  GuideFlow,
  GuideDeadlines,
  GuideFaq,
} from '@/components/guide/GuideComponents'

const H2 = 'text-2xl font-serif font-bold text-navy-900 mt-12 mb-4 scroll-mt-28'
const P = 'text-gray-700 leading-relaxed mb-4'
const TH = 'text-left text-xs font-bold uppercase tracking-wider text-gray-500 px-4 py-3'
const TD = 'px-4 py-3 text-sm text-gray-700 leading-relaxed align-top'
const LINK = 'text-navy-900 underline decoration-gold-400 underline-offset-2 hover:text-gold-600'

export default function TrafficAccidentsTheCriminalSide() {
  return (
    <>
      <Image
        src="/assets/guides/traffic-accident-hero.jpg"
        alt="A car key, a phone and blank insurance paperwork on a desk in morning light — sorting out the criminal side of a traffic accident in Korea"
        width={1600}
        height={900}
        priority
        className="rounded-lg mb-8"
      />

      <GuideSummary>
        <ul className="list-disc pl-5">
          <li>
            In Korea, injuring someone in a traffic accident is{' '}
            <strong>a crime by default</strong> — up to 5 years&rsquo; imprisonment or a fine of
            up to ₩20 million.
          </li>
          <li>
            Two statutory shields stop most cases from being prosecuted: the{' '}
            <strong>victim&rsquo;s express wish</strong> not to have you punished, and{' '}
            <strong>comprehensive insurance</strong> on the vehicle.
          </li>
          <li>
            The shields fall away in defined cases: <strong>12 serious violations</strong>,
            leaving the scene, refusing a breath test, and — for the insurance shield — serious
            injury. <strong>A death is never covered.</strong>
          </li>
          <li>
            <strong>Do not leave.</strong> Stop, help, identify yourself, report. Leaving after
            someone is hurt is a separate offense with far heavier penalties.
          </li>
          <li>
            Driving <strong>without a valid license or international permit</strong> is one of
            the 12 — the one foreign drivers most often overlook.
          </li>
        </ul>
      </GuideSummary>

      <p className={P}>
        Most people treat a traffic accident in Korea as an insurance matter: exchange details,
        call the insurer, wait for the repair bill. Then a police officer calls and asks you to
        come in as a suspect. That call is not a mistake. Under Korean law, a collision that
        injures someone is a criminal offense first, and it is a set of statutory exceptions
        that keeps most drivers out of court.
      </p>
      <p className={P}>
        The statute is the Act on Special Cases Concerning the Settlement of Traffic Accidents{' '}
        <span lang="ko">(교통사고처리 특례법)</span>, read together with the Road Traffic Act{' '}
        <span lang="ko">(도로교통법)</span>. This guide covers the criminal side only — not
        compensation amounts, and not drunk driving, which has its own rules in{' '}
        <Link href="/guides/criminal-defense/dui-in-korea" className={LINK}>
          DUI in Korea
        </Link>
        .
      </p>
      <p className={P}>
        What matters is which side of the exceptions your accident falls on. The sections below
        set out the default rule, the two shields, the cases where they do not apply, what you
        must do at the scene, and how insurance and settlement relate to the criminal case.
      </p>

      <GuideToc
        items={[
          { href: '#default', label: '1. Why a crash can be a criminal case' },
          { href: '#shields', label: '2. The two shields: the victim’s wish and insurance' },
          { href: '#exceptions', label: '3. When the shields fall away' },
          { href: '#at-the-scene', label: '4. At the scene: four duties' },
          { href: '#three-tracks', label: '5. Insurance, settlement, and the criminal case' },
          { href: '#sofa', label: '6. SOFA-status drivers' },
          { href: '#common-mistakes', label: '7. Common mistakes' },
        ]}
      />

      <h2 id="default" className={H2}>
        1. Why a crash can be a criminal case
      </h2>
      <p className={P}>
        A driver who kills or injures someone through negligence commits an offense punishable
        by up to 5 years of imprisonment without labor or a fine of up to ₩20 million (Act on
        Special Cases art. 3(1)). Damaging another person&rsquo;s property by careless driving
        is a separate, lighter offense — up to 2 years or ₩5 million (Road Traffic Act art. 151).
      </p>
      <p className={P}>
        So when someone is hurt, the police open a file as a matter of course, work out which
        driver&rsquo;s negligence caused the injury, and question that driver as a suspect. Being
        questioned does not mean you will be prosecuted. It means the police have to establish
        whether one of the exceptions in the next two sections applies. If you have been asked
        to attend, start with{' '}
        <Link href="/guides/criminal-defense/received-a-police-summons" className={LINK}>
          Received a Police Summons
        </Link>
        .
      </p>

      <h2 id="shields" className={H2}>
        2. The two shields: the victim&rsquo;s wish and insurance
      </h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full min-w-[640px] border-collapse border border-gray-200 rounded-lg">
          <thead className="bg-slate-50">
            <tr>
              <th className={TH}>Shield</th>
              <th className={TH}>What it does</th>
              <th className={TH}>Basis</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr>
              <td className={TD + ' font-bold text-navy-900'}>The victim&rsquo;s wish</td>
              <td className={TD}>
                For injury (not death) and for property damage, you cannot be prosecuted against
                the victim&rsquo;s express wish.
              </td>
              <td className={TD}>Act on Special Cases art. 3(2)</td>
            </tr>
            <tr>
              <td className={TD + ' font-bold text-navy-900'}>Comprehensive insurance</td>
              <td className={TD}>
                If the vehicle is covered by qualifying insurance, you cannot be prosecuted for
                those same offenses — whether or not you and the victim have agreed on
                compensation.
              </td>
              <td className={TD}>Act on Special Cases art. 4(1), (2)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={P}>
        The first shield is why a{' '}
        <Term ko="처벌불원서">statement of no desire for punishment</Term> from the victim
        matters so much in traffic cases. The second is why most insured drivers never see a
        courtroom.
      </p>
      <p className={P}>
        &ldquo;Qualifying&rdquo; is the important word. The statute defines the insurance that
        counts as cover that ultimately pays the <strong>full amount</strong> of the damages
        owed (art. 4(2)) — what Koreans call{' '}
        <Term ko="종합보험">comprehensive insurance (jonghap boheom)</Term>. Compulsory
        liability-only cover, which pays up to fixed limits, is not the same thing. The cover is
        proved by a written certificate from the insurer (art. 4(3)), which goes to the police. If you drive a rented or borrowed car, check that the policy covers you as
        the driver before you rely on it.
      </p>

      <h2 id="exceptions" className={H2}>
        3. When the shields fall away
      </h2>
      <p className={P}>
        The exceptions are a closed list in the statute. In these cases the criminal case goes
        ahead even if you are fully insured and the victim has forgiven you.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>Leaving the scene</strong> without helping the injured person, or moving the
          person and abandoning them (art. 3(2) proviso).
        </li>
        <li>
          <strong>Refusing or obstructing a breath test</strong> after the accident (art. 3(2)
          proviso). Asking for or agreeing to a blood test instead is not a refusal.
        </li>
        <li>
          <strong>One of the 12 listed violations caused the accident</strong> (art. 3(2)
          items 1–12): running a signal, or disobeying a no-entry or stop sign; crossing the center
          line, or U-turning or reversing on an expressway; exceeding the limit by more than
          20 km/h; unlawful overtaking or cutting in; a railway-crossing
          violation; failing to protect a pedestrian on a crosswalk; driving without a license;
          driving under the influence of alcohol or drugs; driving onto a sidewalk; failing to
          prevent a passenger from falling; injuring a child in a school zone; and failing to
          secure cargo.
        </li>
        <li>
          <strong>Serious injury.</strong> Where the victim&rsquo;s life was endangered, or the
          victim is left with a disability or an incurable or hard-to-cure condition, insurance
          alone no longer protects you (art. 4(1) item 2). The victim&rsquo;s wish still can.
        </li>
        <li>
          <strong>The insurer has no duty to pay</strong> — the policy is void, cancelled, or an
          exclusion applies (art. 4(1) item 3).
        </li>
        <li>
          <strong>Death.</strong> Both shields are written for injury and property damage. A
          fatal accident is prosecutable regardless of insurance or settlement.
        </li>
      </ul>
      <Callout title="The license item, for foreign drivers">
        <p>
          Item 7 covers driving without a Korean license <em>or without holding an international
          driving permit</em>, and treats a suspended license as no license. An international
          permit or a mutually recognized foreign license is valid for driving in Korea for one
          year from the date you entered (Road Traffic Act art. 96(1)). Driving after that year
          has run, without a Korean license, puts an otherwise ordinary insured accident among
          the 12.
        </p>
      </Callout>
      <p className={P}>
        A school-zone accident that injures a child under 13 is also punished under a separate,
        heavier provision: 1 to 15 years&rsquo; imprisonment or a fine of ₩5 million to
        ₩30 million for injury, and life or at least 3 years for death (Act on Aggravated
        Punishment of Specific Crimes art. 5-13).
      </p>

      <h2 id="at-the-scene" className={H2}>
        4. At the scene: four duties
      </h2>
      <figure className="my-6">
        <Image
          src="/assets/guides/traffic-accident-roadside.jpg"
          alt="A red warning triangle on an empty road shoulder beside a guardrail — after a traffic accident in Korea the driver must stop, help, identify themselves and report"
          width={1600}
          height={900}
          className="rounded-lg"
        />
        <Caption>
          Stopping is the first legal duty, not a courtesy. Everything that protects you later —
          insurance, settlement, the statutory shields — assumes you stayed.
        </Caption>
      </figure>
      <GuideFlow
        steps={[
          {
            title: 'Stop immediately',
            body: 'The duty applies to any accident that injures a person or damages property (Road Traffic Act art. 54(1)).',
          },
          {
            title: 'Help anyone who is hurt',
            body: 'Take the necessary measures to aid the injured — in practice, call 119 (art. 54(1) item 1).',
          },
          {
            title: 'Give the other side your details',
            body: 'Name, phone number, and address (art. 54(1) item 2).',
          },
          {
            title: 'Report to the police without delay',
            body: 'To an officer at the scene, or otherwise to the nearest police office (call 112): where it happened, how many are hurt and how badly, what was damaged, and what you have done. A report is not required where it is clear that only vehicles were damaged and you have dealt with the hazard to traffic (art. 54(2)).',
          },
        ]}
      />
      <p className={P}>
        The penalties show how seriously these duties are taken. Failing to stop and take the
        required measures: up to 5 years or ₩15 million (art. 148). Failing to report: a fine of
        up to ₩300,000 or short detention (art. 154). And if someone was injured and you left
        without helping, the offense becomes{' '}
        <Term ko="도주치상">fleeing the scene of an injury accident</Term>: at least 1
        year&rsquo;s imprisonment or a fine of ₩5 million to ₩30 million — and life or at least 5
        years if the victim dies (Act on Aggravated Punishment of Specific Crimes art. 5-3).
      </p>
      <Callout variant="warning" title="Do not &ldquo;come back later&rdquo;">
        Do not leave to move the car somewhere quieter, to fetch a Korean speaker, or because the
        other person said they were fine. Whether leaving counts as fleeing is judged on the
        facts afterward, and the gap in penalty is too large to gamble on. If language is the
        problem, call 112 anyway and stay where you are.
      </Callout>

      <h2 id="three-tracks" className={H2}>
        5. Insurance, settlement, and the criminal case
      </h2>
      <p className={P}>
        Three separate things start after an accident, and they answer different questions.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>The insurance claim</strong> decides compensation. The fault percentage the
          insurers assign is a civil allocation between the parties. It is not the criminal
          finding, and a driver assigned the smaller share can still be a suspect.
        </li>
        <li>
          <strong>The criminal case</strong> decides whether an offense was committed and whether
          a shield applies. The police investigate and, if the case is not closed, send it to the
          prosecutor.
        </li>
        <li>
          <strong>The license</strong> is an administrative matter handled by the police
          agency, with its own suspension and revocation rules. An objection must be filed
          within 60 days of the disposition (Road Traffic Act art. 94).
        </li>
      </ul>
      <p className={P}>
        Where a shield does not apply, the insurer&rsquo;s payment does not end the criminal
        case. That is where a separate{' '}
        <Term ko="형사합의">criminal settlement (hyeongsa hapui)</Term> comes in: an agreement
        with the victim, often with a payment on top of what insurance covers. In a
        12-violation case it cannot stop the prosecution, but it is weighed in how the case
        ends; no one can promise you a particular result from it. The mechanics are in{' '}
        <Link href="/guides/criminal-defense/hapui-settlement-in-criminal-cases" className={LINK}>
          Settlement (Hapui) in Criminal Cases
        </Link>
        . Where such a case ends in a fine issued on the papers, the next step is in{' '}
        <Link href="/guides/criminal-defense/summary-orders-and-formal-trial" className={LINK}>
          Summary Orders and Formal Trial
        </Link>
        .
      </p>
      <p className={P}>
        <strong>Do you need a lawyer?</strong> Often not, and it is worth saying so.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full min-w-[560px] border-collapse border border-gray-200 rounded-lg">
          <thead className="bg-slate-50">
            <tr>
              <th className={TH}>Your situation</th>
              <th className={TH}>Lawyer?</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr>
              <td className={TD}>
                Property damage only, or a minor injury, with comprehensive insurance and none of
                the exceptions
              </td>
              <td className={TD}>
                Rarely. Your insurer handles compensation, and the statute bars prosecution.
              </td>
            </tr>
            <tr>
              <td className={TD}>
                The police say one of the 12 violations applies and you dispute it — the signal,
                the speed, the crosswalk
              </td>
              <td className={TD}>
                Worth a consultation. Which side of the list you are on decides whether there is
                a criminal case at all.
              </td>
            </tr>
            <tr>
              <td className={TD}>
                Serious injury or death, an allegation that you left the scene, no qualifying
                insurance, or a license problem
              </td>
              <td className={TD}>Yes, before you are questioned.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="sofa" className={H2}>
        6. SOFA-status drivers
      </h2>
      <p className={P}>
        If you hold SOFA status — as a service member, a civilian employee, a contractor, or a
        family member — everything above applies to you: the Korean statutes set duties for
        drivers, not for nationalities. What is added is the U.S. side. What follows about U.S.
        rules is general information as of the April 2021 edition of the published USFK
        regulation on criminal jurisdiction.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>Korean side.</strong> When Korean police question you as a suspect, a U.S.
          representative — the &ldquo;SOFA rep&rdquo; — is
          present as an observer, not as your adviser. See{' '}
          <Link href="/guides/criminal-defense/sofa-rep-at-korean-police-questioning" className={LINK}>
            The SOFA Rep at Police Questioning
          </Link>
          .
        </li>
        <li>
          <strong>U.S. side.</strong> Tell your legal office about the accident at once. If it
          happened while you were on duty, say so plainly: how that question is handled runs
          through your command and the legal office, not through a Korean lawyer.
        </li>
        <li>
          <strong>Your lawyer.</strong> You may choose your own Korean lawyer, and in certain
          serious or official-duty cases the U.S. Government may pay for one — a decision made
          case by case by your command&rsquo;s Staff Judge Advocate. Details are in{' '}
          <Link href="/guides/criminal-defense/who-pays-for-a-korean-lawyer-sofa" className={LINK}>
            Who Pays for a Korean Lawyer?
          </Link>
        </li>
        <li>
          <strong>Money.</strong> That funding does not extend to fines or damages. Compensation
          beyond what your insurance pays, and any criminal settlement, should be planned as
          your own cost; confirm with your legal office.
        </li>
        <li>
          <strong>Your license.</strong> The one-year international permit rule in section 3 is
          the general rule for foreign drivers. Licensing for people with SOFA status follows
          separate arrangements — confirm with your legal office what applied to you.
        </li>
      </ul>
      <p className={P}>
        Which country exercises jurisdiction in a given case is settled between the two
        governments under the SOFA. Your legal office is the authority on the U.S. side; nothing
        here is advice on military law. For who handles which part, see our{' '}
        <Link href="/usfk-sofa-legal-matters-korea" className={LINK}>
          page for USFK and SOFA personnel
        </Link>
        .
      </p>

      <h2 id="common-mistakes" className={H2}>
        7. Common mistakes
      </h2>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
        <li>
          <strong>Leaving because it looked minor.</strong> The duties in section 4 do not depend
          on how bad it looked.
        </li>
        <li>
          <strong>Assuming insurance settles everything.</strong> It settles compensation. In an
          excepted case the criminal file stays open.
        </li>
        <li>
          <strong>Conceding one of the 12 violations in passing.</strong> &ldquo;I may have been
          a little fast&rdquo; or &ldquo;the light might have changed&rdquo; goes into the
          written record, and that one fact can decide whether you are prosecuted. State what you
          know; do not guess.
        </li>
        <li>
          <strong>Driving on an expired international permit.</strong> It converts an ordinary
          accident into a license case.
        </li>
        <li>
          <strong>Paying the victim privately with nothing in writing.</strong> A payment helps
          the criminal case only if it is documented and the victim&rsquo;s statement reaches the
          file.
        </li>
        <li>
          <strong>Signing a Korean-language statement you cannot read.</strong> Ask for it to be
          read back through the interpreter, and for corrections, before you sign — see{' '}
          <Link href="/guides/criminal-defense/police-interview-rights-and-interpreters" className={LINK}>
            The Police Interview: Your Rights and Interpreters
          </Link>
          .
        </li>
      </ul>

      <GuideDeadlines
        items={[
          {
            when: 'Immediately',
            what: 'Stop, help the injured, and give your name, phone number and address to the other side (Road Traffic Act art. 54(1)).',
          },
          {
            when: 'Without delay',
            what: 'Report the accident to the police, unless it is clear that only vehicles were damaged and the hazard has been dealt with (art. 54(2)).',
          },
          {
            when: '7 days from receipt',
            what: 'If the case ends in a summary order — the window to demand a formal trial (Criminal Procedure Act art. 453).',
          },
          {
            when: '60 days',
            what: 'From a license suspension or revocation — the objection to the provincial police agency (Road Traffic Act art. 94).',
          },
        ]}
      />
      <p className={P}>
        Start by checking two documents: the insurance certificate for the vehicle you were
        driving, and the license or permit you were driving on. Between them they decide which
        half of this guide applies to you.
      </p>

      <h2 className={H2}>Frequently asked questions</h2>
      <GuideFaq
        items={[
          {
            q: 'The other driver was mostly at fault. Why am I being questioned as a suspect?',
            a: (
              <p>
                Because the criminal question is whether your own negligence contributed to
                someone&rsquo;s injury, not who carries the larger share. Both drivers can be
                suspects in the same accident. The insurers&rsquo; fault ratio is a separate,
                civil allocation, and the police are not bound by it.
              </p>
            ),
          },
          {
            q: 'I was driving a rental or a friend’s car. Does the insurance shield still cover me?',
            a: (
              <p>
                Only if the policy on that vehicle covers you as the driver and is the kind that
                pays damages in full. If the insurer has no duty to pay — for example because
                you fall outside the drivers the policy covers — the shield does not apply
                (art. 4(1) item 3), and the victim&rsquo;s wish becomes the one that matters.
                Ask the rental company or the owner for the certificate before you assume.
              </p>
            ),
          },
          {
            q: 'I was the one who was hurt. What is my role in the criminal case?',
            a: (
              <p>
                Compensation comes through the insurance claim. In the criminal case, where the
                victim&rsquo;s wish matters, the decision whether to sign a statement that you do
                not want the driver punished is yours alone. There is no obligation to sign one, and
                it is reasonable to wait until your treatment and compensation are clear.
              </p>
            ),
          },
          {
            q: 'My spouse has SOFA status as a dependent and was driving. Does section 6 apply?',
            a: (
              <p>
                Yes. The published regulation applies its provisions equally to military members,
                civilian component members, invited contractor employees, and dependents. What
                differs by status is funding for a lawyer — see{' '}
                <Link href="/guides/criminal-defense/sofa-family-civilians-contractors-korean-police" className={LINK}>
                  SOFA Families, Civilians, and Contractors
                </Link>
                .
              </p>
            ),
          },
          {
            q: 'Will a traffic accident case affect my visa or my stay in Korea?',
            a: (
              <p>
                A criminal outcome can affect your stay in Korea and later applications, so
                factor it in from the start rather than after a fine arrives. A case that ends
                under one of the shields is not a conviction. Have your own status assessed
                specifically before deciding how to respond.
              </p>
            ),
          },
          {
            q: 'Can I leave Korea while the case is open?',
            a: (
              <p>
                Travel can be restricted during a criminal investigation, and a pending case does
                not pause because you have a flight. Ask before you book — the mechanism is
                explained in{' '}
                <Link href="/guides/criminal-defense/exit-bans-during-investigation" className={LINK}>
                  Exit Bans During Investigation
                </Link>
                .
              </p>
            ),
          },
        ]}
      />

      <p className={P + ' mt-8'}>
        How a Korean criminal case runs from the first call to the final decision is set out on
        our{' '}
        <Link href="/practice-areas/criminal-defense" className={LINK}>
          Criminal Defense
        </Link>{' '}
        page.
      </p>

      <p className="text-sm text-gray-600 leading-relaxed mt-8">
        Source for section 6:{' '}
        <a
          href="https://www.usfk.mil/Resources/Publications/"
          target="_blank"
          rel="noopener noreferrer"
          className={LINK}
        >
          USFK Regulation 1-44, Criminal Jurisdiction Under Article XXII, Status of Forces
          Agreement (26 April 2021)
        </a>
        .
      </p>
      <p className="text-sm text-gray-600 leading-relaxed mt-4">
        SOL &amp; LUNA is an independent Korean law firm and is not affiliated with, endorsed by,
        or officially connected to USFK or any U.S. Government agency.
      </p>

      <p className="text-sm text-gray-500 leading-relaxed mt-10">
        Written by Attorney Chulho Choi (SOL &amp; LUNA / Law Firm Myeong, KBA-registered specialist
        in Civil and Criminal Law). Reviewed as of December 2026. Updated when laws change.
      </p>
    </>
  )
}
