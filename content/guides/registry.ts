// Legal Guides registry (single source of truth).
//
// Guides are evergreen documents, not dated posts: they carry a `reviewed`
// month only — no publish date anywhere in the UI. Each guide belongs to one
// of the six practice-area fields and its URL is /guides/{field}/{slug}.
//
// IMPORTANT: guide content itself is authored via the english-guide-writer
// skill workflow (per claude-code-guide-production.md); do not hand-write
// guide bodies outside that workflow. This file only registers finished guides.

import { canIndexGuide } from './indexing'
import type { ComponentType } from 'react'
import GettingYourHousingDepositBack from './bodies/getting-your-housing-deposit-back'
import JeonseExplained from './bodies/jeonse-explained'
import ReceivedAPoliceSummons from './bodies/received-a-police-summons'
import HapuiSettlementInCriminalCases from './bodies/hapui-settlement-in-criminal-cases'
import DuiInKorea from './bodies/dui-in-korea'
import DivorceInKoreaConsensualVsJudicial from './bodies/divorce-in-korea-consensual-vs-judicial'
import WhichCountrysCourtInternationalDivorce from './bodies/which-countrys-court-international-divorce'
import UnpaidWagesLaborOfficeVsLawsuit from './bodies/unpaid-wages-labor-office-vs-lawsuit'
import SeverancePayWhoQualifies from './bodies/severance-pay-who-qualifies'
import LeaseRegistrationOrder from './bodies/lease-registration-order'
import PropertyDivisionBasics from './bodies/property-division-basics'
import ChildCustodyInInternationalMarriages from './bodies/child-custody-in-international-marriages'
import ChildSupportHowAmountsAreSet from './bodies/child-support-how-amounts-are-set'
import PoliceInterviewRightsAndInterpreters from './bodies/police-interview-rights-and-interpreters'
import SummaryOrdersAndFormalTrial from './bodies/summary-orders-and-formal-trial'
import MoveOutChecklistAndDeadlines from './bodies/move-out-checklist-and-deadlines'
import ReadingAKoreanLeaseBeforeSigning from './bodies/reading-a-korean-lease-before-signing'
import TheUnfairDismissalStandard from './bodies/the-unfair-dismissal-standard'
import YouveBeenServedFirst30Days from './bodies/youve-been-served-first-30-days'
import CertifiedContentMail from './bodies/certified-content-mail'
import PaymentOrders from './bodies/payment-orders'
import StatutesOfLimitations from './bodies/statutes-of-limitations'
import WhatLitigationCosts from './bodies/what-litigation-costs'
import SomeoneOwesYouMoneyInKorea from './bodies/someone-owes-you-money-in-korea'
import ProvisionalAttachment from './bodies/provisional-attachment'
import EnforcingAJudgment from './bodies/enforcing-a-judgment'
import ExitBansDuringInvestigation from './bodies/exit-bans-during-investigation'
import TenantStoppedPayingRentFromAbroad from './bodies/tenant-stopped-paying-rent-from-abroad'
import FilingACriminalComplaintFromAbroad from './bodies/filing-a-criminal-complaint-from-abroad'
import LeftKoreaWithoutYourDeposit from './bodies/left-korea-without-your-deposit'
import LeftKoreaWithACaseStillOpen from './bodies/left-korea-with-a-case-still-open'
import ServedWithAKoreanLawsuitWhileAbroad from './bodies/served-with-a-korean-lawsuit-while-abroad'
import UnpaidWagesAfterLeavingKorea from './bodies/unpaid-wages-after-leaving-korea'
import PaternityAndChildSupportFromAbroad from './bodies/paternity-and-child-support-from-abroad'
import ConsensualVsMediatedDivorce from './bodies/consensual-vs-mediated-divorce'
import DivorcingAKoreanSpouseFromAbroad from './bodies/divorcing-a-korean-spouse-from-abroad'
import WhoPaysForAKoreanLawyerSofa from './bodies/who-pays-for-a-korean-lawyer-sofa'
import SofaRepAtKoreanPoliceQuestioning from './bodies/sofa-rep-at-korean-police-questioning'
import SofaFamilyCiviliansContractorsKoreanPolice from './bodies/sofa-family-civilians-contractors-korean-police'
import TrafficAccidentsTheCriminalSide from './bodies/traffic-accidents-the-criminal-side'

/** The six field keys — identical to the core practice-area slugs. */
export const GUIDE_FIELDS = [
  'criminal-defense',
  'civil-litigation',
  'real-estate-lease-disputes',
  'debt-collection',
  'divorce-family-law',
  'labor-employment',
] as const

export type GuideField = (typeof GUIDE_FIELDS)[number]

/** Short labels for filter chips and cards. */
export const FIELD_LABELS: Record<GuideField, string> = {
  'criminal-defense': 'Criminal Defense',
  'civil-litigation': 'Civil Litigation',
  'real-estate-lease-disputes': 'Real Estate & Lease',
  'debt-collection': 'Debt Collection',
  'divorce-family-law': 'Divorce & Family',
  'labor-employment': 'Labor & Employment',
}

export type Guide = {
  /** URL segment under the field, e.g. 'getting-your-housing-deposit-back'. */
  slug: string
  field: GuideField
  /** Card/listing title (skill-defined listingTitle). */
  listingTitle: string
  /** <title> for the guide page; falls back to listingTitle. */
  metaTitle?: string
  metaDescription: string
  /** Review month, shown as "Reviewed {YYYY-MM}". No publish dates. */
  reviewed: string
  /** Set true only after attorney approval. A review month alone is insufficient. */
  approved?: boolean
  /** Listing thumbnail (the guide's hero image), 16:9, under /assets/guides. */
  thumbnail: string
  /** Slugs of related guides (same or other fields). */
  related?: string[]
  /**
   * Cross-field audience tags (from-abroad brief §1-6 / §3). A tagged guide is
   * listed automatically by TaggedGuides on the matching situation page.
   */
  tags?: string[]
  /** The guide body, composed from components/guide primitives. */
  body: ComponentType
}

/** Serializable guide fields — safe to pass into client components (no body). */
export type GuideMeta = Omit<Guide, 'body'>

export function toGuideMeta({ body: _body, ...meta }: Guide): GuideMeta {
  return meta
}

/** Registered guides, in listing order within each field. */
export const GUIDES: Guide[] = [
  {
    slug: 'getting-your-housing-deposit-back',
    field: 'real-estate-lease-disputes',
    listingTitle: 'Getting Your Housing Deposit Back',
    metaTitle: 'How to Get Your Housing Deposit Back in Korea',
    metaDescription:
      'Check notice deadlines, what to do before moving out, how a lease registration order works and when to consider a claim against your landlord.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/deposit-back-hero.jpg',
    related: ['jeonse-explained', 'lease-registration-order', 'move-out-checklist-and-deadlines', 'left-korea-without-your-deposit'],
    body: GettingYourHousingDepositBack,
  },
  {
    slug: 'jeonse-explained',
    field: 'real-estate-lease-disputes',
    listingTitle: 'Jeonse, Explained',
    metaTitle:
      "Jeonse, Explained — How Korea's Lump-Sum Deposit Lease Works and How to Protect Your Money",
    metaDescription:
      "What jeonse (전세) is, how Korea's lump-sum deposit lease compares to wolse, and the steps that keep your deposit safe — explained for foreign residents.",
    reviewed: '2026-08',
    thumbnail: '/assets/guides/jeonse-hero.jpg',
    related: ['getting-your-housing-deposit-back', 'reading-a-korean-lease-before-signing', 'tenant-stopped-paying-rent-from-abroad'],
    body: JeonseExplained,
  },
  {
    slug: 'received-a-police-summons',
    field: 'criminal-defense',
    listingTitle: 'Received a Police Summons',
    metaTitle: 'Police Summons in Korea: How to Prepare',
    metaDescription:
      'Contacted by Korean police? Learn how to check whether you are a witness or a suspect, what to bring and how to prepare for questioning.',
    reviewed: '2026-11',
    thumbnail: '/assets/guides/police-summons-hero.jpg',
    related: ['police-interview-rights-and-interpreters', 'hapui-settlement-in-criminal-cases', 'dui-in-korea'],
    body: ReceivedAPoliceSummons,
  },
  {
    slug: 'hapui-settlement-in-criminal-cases',
    field: 'criminal-defense',
    listingTitle: 'Settlement (합의) in Criminal Cases',
    metaTitle:
      'Hapui (합의): How Settlement Works in Korean Criminal Cases — Timing, Terms, and Limits',
    metaDescription:
      'How hapui (합의), the Korean criminal settlement, actually works: when it ends a case, when it only helps, the deadline, and the mistakes to avoid.',
    reviewed: '2026-11',
    thumbnail: '/assets/guides/hapui-hero.jpg',
    related: ['received-a-police-summons', 'dui-in-korea', 'exit-bans-during-investigation', 'filing-a-criminal-complaint-from-abroad'],
    body: HapuiSettlementInCriminalCases,
  },
  {
    slug: 'dui-in-korea',
    field: 'criminal-defense',
    listingTitle: 'DUI in Korea',
    metaTitle:
      'DUI in Korea — The 0.03% Limit, Penalties by Level, and What Happens to Your License',
    metaDescription:
      "Korea's DUI limit is 0.03% BAC. Penalties by blood alcohol level, license suspension and revocation, test refusal, and the appeal deadlines that follow.",
    reviewed: '2026-11',
    thumbnail: '/assets/guides/dui-hero.jpg',
    related: ['received-a-police-summons', 'hapui-settlement-in-criminal-cases'],
    body: DuiInKorea,
  },
  {
    slug: 'divorce-in-korea-consensual-vs-judicial',
    field: 'divorce-family-law',
    listingTitle: 'Divorce in Korea: Consensual vs. Judicial',
    metaTitle:
      'Divorce in Korea for Foreigners — Consensual vs. Judicial, Step by Step',
    metaDescription:
      'The two routes to divorce in Korea — the consensual process and its cooling-off period, the six judicial grounds, mediation, and the deadlines around money.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/divorce-hero.jpg',
    related: ['consensual-vs-mediated-divorce', 'which-countrys-court-international-divorce', 'property-division-basics', 'child-custody-in-international-marriages'],
    body: DivorceInKoreaConsensualVsJudicial,
  },
  {
    slug: 'which-countrys-court-international-divorce',
    field: 'divorce-family-law',
    listingTitle: "Which Country's Court?",
    metaTitle:
      "International Divorce: Which Country's Court — and Which Law — Applies in Korea",
    metaDescription:
      "When Korean courts can hear an international divorce, which country's law applies under the statutory ladder, and how foreign divorces are recognized in Korea.",
    reviewed: '2026-08',
    thumbnail: '/assets/guides/jurisdiction-hero.jpg',
    related: ['divorce-in-korea-consensual-vs-judicial', 'divorcing-a-korean-spouse-from-abroad', 'paternity-and-child-support-from-abroad'],
    body: WhichCountrysCourtInternationalDivorce,
  },
  {
    slug: 'unpaid-wages-labor-office-vs-lawsuit',
    field: 'labor-employment',
    listingTitle: 'Unpaid Wages: Labor Office vs. Lawsuit',
    metaTitle:
      'Unpaid Wages in Korea — Labor Office Complaint vs. Lawsuit, and How to Actually Get Paid',
    metaDescription:
      'What to do about unpaid wages in Korea: the 14-day rule, the labor office complaint, the government wage fund (대지급금), free legal aid, and the 3-year deadline.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/unpaid-wages-hero.jpg',
    related: ['severance-pay-who-qualifies', 'the-unfair-dismissal-standard', 'unpaid-wages-after-leaving-korea'],
    body: UnpaidWagesLaborOfficeVsLawsuit,
  },
  {
    slug: 'severance-pay-who-qualifies',
    field: 'labor-employment',
    listingTitle: 'Severance Pay: Who Qualifies',
    metaTitle: 'Severance Pay in Korea: Eligibility and Calculation',
    metaDescription:
      'Check who qualifies for Korean severance pay (퇴직금), how average wages affect the calculation and what to know about freelancers, IRP accounts and E-9 insurance.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/severance-hero.jpg',
    related: ['unpaid-wages-labor-office-vs-lawsuit', 'the-unfair-dismissal-standard', 'unpaid-wages-after-leaving-korea'],
    body: SeverancePayWhoQualifies,
  },
  {
    slug: 'the-unfair-dismissal-standard',
    field: 'labor-employment',
    listingTitle: 'The Unfair Dismissal Standard',
    metaTitle:
      'Unfair Dismissal in Korea — Just Cause, Written Notice, and the 3-Month Labor Relations Commission Deadline',
    metaDescription:
      'Unfair dismissal in Korea: the just-cause rule, the written-notice rule, the 3-month Labor Relations Commission deadline, and the under-5-employee exception.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/unfair-dismissal-hero.jpg',
    related: ['unpaid-wages-labor-office-vs-lawsuit', 'severance-pay-who-qualifies'],
    body: TheUnfairDismissalStandard,
  },
  {
    slug: 'youve-been-served-first-30-days',
    field: 'civil-litigation',
    listingTitle: "You've Been Served: First 30 Days",
    metaTitle:
      'Served with a Korean Lawsuit — What the Papers Mean, the 30-Day Answer, and What Happens If You Ignore It',
    metaDescription:
      'Served with Korean court papers? How to tell a complaint from a payment order, the 30-day answer, the 2-week objection windows, and how default judgments happen.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/served-hero.jpg',
    related: ['certified-content-mail', 'payment-orders', 'statutes-of-limitations', 'served-with-a-korean-lawsuit-while-abroad'],
    body: YouveBeenServedFirst30Days,
  },
  {
    slug: 'certified-content-mail',
    field: 'civil-litigation',
    listingTitle: 'Certified Content Mail (내용증명)',
    metaTitle:
      "Certified Content Mail in Korea (내용증명) — What It Does, What It Can't, and How to Write One",
    metaDescription:
      'What Korean certified content mail (내용증명) actually does: proof of content and date, the 6-month escalation rule, how to write one, and when to skip it.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/content-mail-hero.jpg',
    related: ['youve-been-served-first-30-days', 'payment-orders', 'statutes-of-limitations'],
    body: CertifiedContentMail,
  },
  {
    slug: 'payment-orders',
    field: 'civil-litigation',
    listingTitle: 'Payment Orders (지급명령)',
    metaTitle:
      'Payment Orders in Korea (지급명령) — The Fast Track for Undisputed Money Claims, and Its One Weakness',
    metaDescription:
      "Korea's payment order (지급명령): a fast, cheap court order for undisputed money claims — how it works, the 2-week objection, and when a lawsuit is better.",
    reviewed: '2026-08',
    thumbnail: '/assets/guides/payment-order-hero.jpg',
    related: ['youve-been-served-first-30-days', 'statutes-of-limitations', 'what-litigation-costs'],
    body: PaymentOrders,
  },
  {
    slug: 'statutes-of-limitations',
    field: 'civil-litigation',
    listingTitle: 'Statutes of Limitations',
    metaTitle:
      'Statutes of Limitations in Korea — How Long You Have to Claim, and What Stops the Clock',
    metaDescription:
      'Korean limitation periods: 10 years by default, 5 for commercial claims, 3 for wages, 1 for some debts — when the clock starts, what interrupts it, and what happens after it expires.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/limitations-hero.jpg',
    related: ['youve-been-served-first-30-days', 'payment-orders', 'what-litigation-costs'],
    body: StatutesOfLimitations,
  },
  {
    slug: 'what-litigation-costs',
    field: 'civil-litigation',
    listingTitle: 'What Litigation Costs in Korea',
    metaTitle:
      'What Litigation Costs in Korea — Filing Fees, Deposits, and What "The Loser Pays" Really Covers',
    metaDescription:
      'Korean litigation costs explained: the filing-fee formula with worked examples, service deposits, appraisal expenses, the loser-pays rule and its ceiling, and litigation aid.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/litigation-costs-hero.jpg',
    related: ['youve-been-served-first-30-days', 'payment-orders', 'statutes-of-limitations'],
    body: WhatLitigationCosts,
  },
  {
    slug: 'someone-owes-you-money-in-korea',
    field: 'debt-collection',
    listingTitle: 'Someone Owes You Money in Korea',
    metaTitle:
      'Someone Owes You Money in Korea — The Recovery Map, from Demand Letter to Asset Disclosure',
    metaDescription:
      "Recovering a debt in Korea: the demand-to-enforcement sequence, court-ordered asset disclosure under oath, bank and registry searches, the defaulters' list, and the fraud question.",
    reviewed: '2026-08',
    thumbnail: '/assets/guides/owed-money-hero.jpg',
    related: ['provisional-attachment', 'enforcing-a-judgment', 'payment-orders'],
    body: SomeoneOwesYouMoneyInKorea,
  },
  {
    slug: 'provisional-attachment',
    field: 'debt-collection',
    listingTitle: 'Provisional Attachment (가압류)',
    metaTitle:
      "Provisional Attachment (가압류) in Korea — Freezing a Debtor's Assets Before the Lawsuit",
    metaDescription:
      "How a Korean provisional attachment freezes bank accounts and property before judgment — requirements, security deposits, the 2-week execution window, and how to respond if you're frozen.",
    reviewed: '2026-09',
    thumbnail: '/assets/guides/attachment-hero.jpg',
    related: ['someone-owes-you-money-in-korea', 'enforcing-a-judgment', 'payment-orders'],
    body: ProvisionalAttachment,
  },
  {
    slug: 'enforcing-a-judgment',
    field: 'debt-collection',
    listingTitle: 'Enforcing a Judgment (강제집행)',
    metaTitle:
      'Enforcing a Judgment in Korea (강제집행) — Turning a Court Title into Money, Asset by Asset',
    metaDescription:
      'How compulsory execution works in Korea: the enforceable title, seizing bank accounts and wages, collection vs. assignment orders, real-estate auctions, and debtor protections.',
    reviewed: '2026-09',
    thumbnail: '/assets/guides/enforcement-hero.jpg',
    related: ['someone-owes-you-money-in-korea', 'provisional-attachment', 'payment-orders'],
    body: EnforcingAJudgment,
  },
  {
    slug: 'exit-bans-during-investigation',
    field: 'criminal-defense',
    listingTitle: 'Exit Bans During Investigation',
    metaTitle:
      'Exit Bans in Korea (출국정지) — Who Can Be Stopped from Leaving, for How Long, and What You Can Do',
    metaDescription:
      'How Korean exit bans and departure suspensions work for foreigners: the statutory grounds, time limits, why notice can be withheld, the 10-day objection, and what private debt cannot do.',
    reviewed: '2026-11',
    thumbnail: '/assets/guides/exit-ban-hero.jpg',
    related: ['received-a-police-summons', 'police-interview-rights-and-interpreters', 'hapui-settlement-in-criminal-cases', 'left-korea-with-a-case-still-open'],
    body: ExitBansDuringInvestigation,
  },
  {
    slug: 'tenant-stopped-paying-rent-from-abroad',
    field: 'real-estate-lease-disputes',
    listingTitle: "Your Tenant Stopped Paying — and You're Abroad",
    metaTitle:
      "Your Tenant in Korea Stopped Paying Rent — and You're Abroad: Termination, Eviction, and Collection Without Flying In",
    metaDescription:
      "What a landlord abroad can do about a non-paying tenant in Korea: the two-months' rent termination rule, the eviction lawsuit and bailiff, collecting arrears, and what truly needs you there.",
    reviewed: '2026-10',
    thumbnail: '/assets/guides/rent-abroad-hero.jpg',
    related: ['getting-your-housing-deposit-back', 'lease-registration-order', 'left-korea-without-your-deposit'],
    tags: ['from-abroad'],
    body: TenantStoppedPayingRentFromAbroad,
  },
  {
    slug: 'left-korea-without-your-deposit',
    field: 'real-estate-lease-disputes',
    listingTitle: 'You Left Korea Without Your Deposit',
    metaTitle:
      'You Left Korea Without Your Deposit — What Survives Your Departure, and How to Collect From Abroad',
    metaDescription:
      'Left Korea with your housing deposit unpaid? The claim survives for 10 years. What leverage you lost, how a lease registration order still helps, and how to collect from abroad.',
    reviewed: '2026-10',
    thumbnail: '/assets/guides/deposit-abroad-hero.jpg',
    related: ['getting-your-housing-deposit-back', 'lease-registration-order', 'tenant-stopped-paying-rent-from-abroad'],
    tags: ['from-abroad'],
    body: LeftKoreaWithoutYourDeposit,
  },
  {
    slug: 'left-korea-with-a-case-still-open',
    field: 'criminal-defense',
    listingTitle: 'Coming Back With a Case Still Open',
    metaTitle:
      'You Left Korea With a Case Still Open — What Happened to the File, and Whether You Can Come Back',
    metaDescription:
      'Left Korea with a police matter open? The file is suspended, not closed; the limitation clock can stop; the file may carry a warrant or a notice. What the border does, and what to do before you fly.',
    reviewed: '2026-11',
    thumbnail: '/assets/guides/case-open-hero.jpg',
    related: ['exit-bans-during-investigation', 'received-a-police-summons', 'hapui-settlement-in-criminal-cases'],
    tags: ['from-abroad'],
    body: LeftKoreaWithACaseStillOpen,
  },
  {
    slug: 'served-with-a-korean-lawsuit-while-abroad',
    field: 'civil-litigation',
    listingTitle: 'Served With a Korean Lawsuit While Abroad',
    metaTitle:
      'Served With a Korean Lawsuit While Abroad — Service by Public Notice, the Default Judgment Risk, and the Late Appeal',
    metaDescription:
      'How a Korean civil case proceeds against a defendant abroad: service through consulates, service by public notice and its 2-week/2-month effect, what the judgment can reach, and the 30-day late appeal.',
    reviewed: '2026-10',
    thumbnail: '/assets/guides/served-abroad-hero.jpg',
    related: ['youve-been-served-first-30-days', 'payment-orders', 'what-litigation-costs'],
    tags: ['from-abroad'],
    body: ServedWithAKoreanLawsuitWhileAbroad,
  },
  {
    slug: 'unpaid-wages-after-leaving-korea',
    field: 'labor-employment',
    listingTitle: 'Unpaid Wages After Leaving Korea',
    metaTitle:
      'Unpaid Wages After Leaving Korea — The 3-Year Claim, the 1-Year Wage-Fund Clock, and How to Collect From Abroad',
    metaDescription:
      'Left Korea with wages or severance unpaid? The claim lasts 3 years, but the wage fund needs a complaint within 1 year. Filing through a representative, E-9 departure insurance, and what needs you in Korea.',
    reviewed: '2026-10',
    thumbnail: '/assets/guides/wages-abroad-hero.jpg',
    related: ['unpaid-wages-labor-office-vs-lawsuit', 'severance-pay-who-qualifies', 'the-unfair-dismissal-standard'],
    tags: ['from-abroad'],
    body: UnpaidWagesAfterLeavingKorea,
  },
  {
    slug: 'paternity-and-child-support-from-abroad',
    field: 'divorce-family-law',
    listingTitle: 'Paternity and Child Support From Abroad',
    metaTitle:
      'Paternity and Child Support in Korea When You Live Abroad — Jurisdiction, the DNA Order, and How Support Is Enforced',
    metaDescription:
      'Living abroad with a child whose Korean father pays nothing? Korean courts have jurisdiction, can declare paternity and order DNA testing, and enforce support through wage deductions and sanctions. What needs a trip.',
    reviewed: '2026-10',
    thumbnail: '/assets/guides/paternity-abroad-hero.jpg',
    related: ['child-support-how-amounts-are-set', 'which-countrys-court-international-divorce', 'child-custody-in-international-marriages'],
    tags: ['from-abroad'],
    body: PaternityAndChildSupportFromAbroad,
  },
  {
    slug: 'consensual-vs-mediated-divorce',
    field: 'divorce-family-law',
    listingTitle: 'Consensual vs. Mediated Divorce',
    metaTitle:
      'Consensual Divorce vs. Mediated Divorce in Korea — What Each Settles, and What Only Mediation Enforces',
    metaDescription:
      'Both routes need agreement. Consensual divorce confirms the divorce after a cooling-off period; mediated divorce records property, support and custody in one enforceable document, with no waiting period.',
    reviewed: '2026-11',
    thumbnail: '/assets/guides/mediated-divorce-hero.jpg',
    related: ['divorce-in-korea-consensual-vs-judicial', 'divorcing-a-korean-spouse-from-abroad', 'property-division-basics', 'child-support-how-amounts-are-set'],
    body: ConsensualVsMediatedDivorce,
  },
  {
    slug: 'divorcing-a-korean-spouse-from-abroad',
    field: 'divorce-family-law',
    listingTitle: 'Divorcing a Korean Spouse From Abroad',
    metaTitle:
      'Divorcing a Korean Spouse While You Live Abroad — Why Mediation Works From a Distance, and What to Put in the Record',
    metaDescription:
      'Living abroad with a spouse in Korea? Consensual divorce needs you in court twice. Mediated or judicial divorce runs through counsel, and the mediation record can settle property, support and cross-border visitation in one enforceable document.',
    reviewed: '2026-11',
    thumbnail: '/assets/guides/divorce-abroad-hero.jpg',
    related: ['consensual-vs-mediated-divorce', 'which-countrys-court-international-divorce', 'child-custody-in-international-marriages'],
    tags: ['from-abroad'],
    body: DivorcingAKoreanSpouseFromAbroad,
  },
  {
    slug: 'filing-a-criminal-complaint-from-abroad',
    field: 'criminal-defense',
    listingTitle: 'Filing a Criminal Complaint From Abroad',
    metaTitle:
      'Filing a Criminal Complaint in Korea From Abroad — Who Can File, Where It Goes, and What Follows',
    metaDescription:
      'How to file a Korean criminal complaint from abroad: filing through a representative, the police investigation, the 3-month and 30-day review deadlines, compensation orders, and what needs you in Korea.',
    reviewed: '2026-11',
    thumbnail: '/assets/guides/complaint-abroad-hero.jpg',
    related: ['hapui-settlement-in-criminal-cases', 'received-a-police-summons', 'summary-orders-and-formal-trial'],
    tags: ['from-abroad'],
    body: FilingACriminalComplaintFromAbroad,
  },
  {
    slug: 'lease-registration-order',
    field: 'real-estate-lease-disputes',
    listingTitle: 'Lease Registration Order (임차권등기명령)',
    metaTitle:
      'The Lease Registration Order (임차권등기명령) — Keeping Your Deposit Rights After You Move Out',
    metaDescription:
      'How to get a lease registration order in Korea: when you qualify, filing step by step (self-filing included), costs recoverable from the landlord, and what to verify before moving out.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/lease-registration-hero.jpg',
    related: ['getting-your-housing-deposit-back', 'jeonse-explained', 'tenant-stopped-paying-rent-from-abroad'],
    body: LeaseRegistrationOrder,
  },
  {
    slug: 'property-division-basics',
    field: 'divorce-family-law',
    listingTitle: 'Property Division Basics',
    metaTitle:
      'Property Division in a Korean Divorce — What Gets Divided, How Shares Are Set, and the 2-Year Deadline',
    metaDescription:
      'How property division works in a Korean divorce: what counts as marital property, how contribution sets shares, pensions, hidden assets, and the 2-year limit.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/property-division-hero.jpg',
    related: ['divorce-in-korea-consensual-vs-judicial', 'consensual-vs-mediated-divorce', 'which-countrys-court-international-divorce'],
    body: PropertyDivisionBasics,
  },
  {
    slug: 'child-custody-in-international-marriages',
    field: 'divorce-family-law',
    listingTitle: 'Child Custody in International Marriages',
    metaTitle:
      'Child Custody in Korea for International Families — How Courts Decide, Visitation, and the Hague Rules',
    metaDescription:
      'How Korean courts decide custody in international families: the welfare standard, custody vs. parental authority, cross-border visitation, and the Hague rules.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/custody-hero.jpg',
    related: ['divorce-in-korea-consensual-vs-judicial', 'child-support-how-amounts-are-set'],
    body: ChildCustodyInInternationalMarriages,
  },
  {
    slug: 'child-support-how-amounts-are-set',
    field: 'divorce-family-law',
    listingTitle: 'Child Support: How Amounts Are Set',
    metaTitle:
      "Child Support in Korea — The Court Guidelines Table, Enforcement, and Cross-Border Cases",
    metaDescription:
      "How Korean child support is set: the court guidelines table, the income-ratio split, changing the amount, and the enforcement ladder from salary deduction to exit bans.",
    reviewed: '2026-08',
    thumbnail: '/assets/guides/child-support-hero.jpg',
    related: ['divorce-in-korea-consensual-vs-judicial', 'child-custody-in-international-marriages', 'paternity-and-child-support-from-abroad'],
    body: ChildSupportHowAmountsAreSet,
  },
  {
    slug: 'police-interview-rights-and-interpreters',
    field: 'criminal-defense',
    listingTitle: 'The Police Interview: Your Rights and Interpreters',
    metaTitle:
      'The Korean Police Interview — Your Rights, the Written Record, and How Interpretation Works',
    metaDescription:
      'Inside a Korean police interview: silence and counsel rights, the record you sign, interpreter rules for foreigners, video recording, and the time limits.',
    reviewed: '2026-11',
    thumbnail: '/assets/guides/police-interview-hero.jpg',
    related: ['received-a-police-summons', 'hapui-settlement-in-criminal-cases', 'exit-bans-during-investigation'],
    body: PoliceInterviewRightsAndInterpreters,
  },
  {
    slug: 'summary-orders-and-formal-trial',
    field: 'criminal-defense',
    listingTitle: 'Summary Orders (약식명령) and Formal Trial',
    metaTitle:
      'The Korean Summary Order (약식명령) — The Fine in the Mail, the 7-Day Choice, and Formal Trial',
    metaDescription:
      'What a Korean summary order is, the 7-day window to demand a formal trial, whether the fine can rise if you contest, and what happens if you pay — or do nothing.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/summary-order-hero.jpg',
    related: ['received-a-police-summons', 'dui-in-korea', 'hapui-settlement-in-criminal-cases'],
    body: SummaryOrdersAndFormalTrial,
  },
  {
    slug: 'who-pays-for-a-korean-lawyer-sofa',
    field: 'criminal-defense',
    listingTitle: 'Who Pays for a Korean Lawyer?',
    metaTitle:
      "Who Pays for a Korean Lawyer in a SOFA Criminal Case — U.S.-Funded Counsel, Who Qualifies, and What It Doesn't Cover",
    metaDescription:
      'In a Korean criminal case under SOFA, the U.S. Government may pay for your Korean lawyer. Who may qualify by status, who decides, and what it never covers.',
    reviewed: '2026-11',
    thumbnail: '/assets/guides/who-pays-hero.jpg',
    related: ['received-a-police-summons', 'hapui-settlement-in-criminal-cases', 'police-interview-rights-and-interpreters'],
    tags: ['usfk-sofa'],
    body: WhoPaysForAKoreanLawyerSofa,
  },
  {
    slug: 'sofa-rep-at-korean-police-questioning',
    field: 'criminal-defense',
    listingTitle: 'The SOFA Rep at Police Questioning',
    metaTitle:
      'The SOFA Rep at Korean Police Questioning — Who They Are, What They Do, and Why They Are Not Your Lawyer (or JAG)',
    metaDescription:
      'When Korean police question someone with SOFA status, a U.S. representative sits in. Who the SOFA rep is, what they do, why you still need a Korean lawyer.',
    reviewed: '2026-11',
    thumbnail: '/assets/guides/sofa-rep-hero.jpg',
    related: ['police-interview-rights-and-interpreters', 'who-pays-for-a-korean-lawyer-sofa', 'received-a-police-summons'],
    tags: ['usfk-sofa'],
    body: SofaRepAtKoreanPoliceQuestioning,
  },
  {
    slug: 'sofa-family-civilians-contractors-korean-police',
    field: 'criminal-defense',
    listingTitle: 'SOFA Families, Civilians, and Contractors',
    metaTitle:
      'Military Spouses, DoD Civilians, and Contractors Under SOFA — When Korean Police Contact You, and What Differs by Status',
    metaDescription:
      'Under SOFA but not in uniform? How a Korean police request reaches a military spouse, DoD civilian or contractor, who to call first, and what differs.',
    reviewed: '2026-11',
    thumbnail: '/assets/guides/sofa-family-hero.jpg',
    related: ['sofa-rep-at-korean-police-questioning', 'who-pays-for-a-korean-lawyer-sofa', 'police-interview-rights-and-interpreters'],
    tags: ['usfk-sofa'],
    body: SofaFamilyCiviliansContractorsKoreanPolice,
  },
  {
    slug: 'traffic-accidents-the-criminal-side',
    field: 'criminal-defense',
    listingTitle: 'Traffic Accidents: The Criminal Side',
    metaTitle:
      'Traffic Accidents in Korea — When a Crash Becomes a Criminal Case, What Insurance Changes, and Where Settlement Fits',
    metaDescription:
      'When a traffic accident in Korea becomes a criminal case: the insurance rule, the 12 violations that remove it, leaving the scene, and settlement.',
    reviewed: '2026-12',
    thumbnail: '/assets/guides/traffic-accident-hero.jpg',
    related: ['dui-in-korea', 'hapui-settlement-in-criminal-cases', 'received-a-police-summons', 'summary-orders-and-formal-trial'],
    tags: ['usfk-sofa'],
    body: TrafficAccidentsTheCriminalSide,
  },
  {
    slug: 'move-out-checklist-and-deadlines',
    field: 'real-estate-lease-disputes',
    listingTitle: 'Move-Out Checklist and Deadlines',
    metaTitle:
      "Moving Out of a Korean Lease — The Checklist, the Deadlines, and the Money You're Owed",
    metaDescription:
      'Moving out of a Korean lease: notice deadlines, the deposit-first order of operations, repair-reserve refunds, utility settlement, and the 15-day address rule.',
    reviewed: '2026-08',
    thumbnail: '/assets/guides/move-out-hero.jpg',
    related: ['getting-your-housing-deposit-back', 'lease-registration-order', 'jeonse-explained'],
    body: MoveOutChecklistAndDeadlines,
  },
  {
    slug: 'reading-a-korean-lease-before-signing',
    field: 'real-estate-lease-disputes',
    listingTitle: 'Reading a Korean Lease Before Signing',
    metaTitle:
      "Reading a Korean Lease Before You Sign — The Register, the Special Clauses, and the Landlord's Finances",
    metaDescription:
      "How to read a Korean lease before signing: matching the register, the special clauses (특약) that decide disputes, the landlord's tax certificates, and the agent's duties.",
    reviewed: '2026-08',
    thumbnail: '/assets/guides/reading-lease-hero.jpg',
    related: ['jeonse-explained', 'getting-your-housing-deposit-back', 'move-out-checklist-and-deadlines'],
    body: ReadingAKoreanLeaseBeforeSigning,
  },
]

// Direct URLs remain available for review.
export const LISTED_GUIDES = GUIDES.filter(canIndexGuide)

export function getGuide(field: string, slug: string): Guide | undefined {
  return GUIDES.find((g) => g.field === field && g.slug === slug)
}

export function getGuidesByField(field: GuideField): Guide[] {
  return LISTED_GUIDES.filter((g) => g.field === field)
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug)
}

export function guidePath(g: Pick<Guide, 'field' | 'slug'>): string {
  return `/guides/${g.field}/${g.slug}`
}
