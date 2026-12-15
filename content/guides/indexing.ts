// Preserve these existing URLs without inferring approval. Keep this list fixed.
// New guides need approved: true. Explicit false blocks a legacy URL as well.
const existingPaths = new Set([
  'civil-litigation/certified-content-mail',
  'divorce-family-law/child-custody-in-international-marriages',
  'divorce-family-law/child-support-how-amounts-are-set',
  'divorce-family-law/consensual-vs-mediated-divorce',
  'divorce-family-law/divorce-in-korea-consensual-vs-judicial',
  'divorce-family-law/divorcing-a-korean-spouse-from-abroad',
  'criminal-defense/dui-in-korea',
  'debt-collection/enforcing-a-judgment',
  'criminal-defense/exit-bans-during-investigation',
  'criminal-defense/filing-a-criminal-complaint-from-abroad',
  'real-estate-lease-disputes/getting-your-housing-deposit-back',
  'criminal-defense/hapui-settlement-in-criminal-cases',
  'real-estate-lease-disputes/jeonse-explained',
  'real-estate-lease-disputes/lease-registration-order',
  'criminal-defense/left-korea-with-a-case-still-open',
  'real-estate-lease-disputes/left-korea-without-your-deposit',
  'real-estate-lease-disputes/move-out-checklist-and-deadlines',
  'divorce-family-law/paternity-and-child-support-from-abroad',
  'civil-litigation/payment-orders',
  'criminal-defense/police-interview-rights-and-interpreters',
  'divorce-family-law/property-division-basics',
  'debt-collection/provisional-attachment',
  'real-estate-lease-disputes/reading-a-korean-lease-before-signing',
  'criminal-defense/received-a-police-summons',
  'civil-litigation/served-with-a-korean-lawsuit-while-abroad',
  'labor-employment/severance-pay-who-qualifies',
  'criminal-defense/sofa-family-civilians-contractors-korean-police',
  'criminal-defense/sofa-rep-at-korean-police-questioning',
  'debt-collection/someone-owes-you-money-in-korea',
  'civil-litigation/statutes-of-limitations',
  'criminal-defense/summary-orders-and-formal-trial',
  'real-estate-lease-disputes/tenant-stopped-paying-rent-from-abroad',
  'labor-employment/the-unfair-dismissal-standard',
  'criminal-defense/traffic-accidents-the-criminal-side',
  'labor-employment/unpaid-wages-after-leaving-korea',
  'labor-employment/unpaid-wages-labor-office-vs-lawsuit',
  'civil-litigation/what-litigation-costs',
  'divorce-family-law/which-countrys-court-international-divorce',
  'criminal-defense/who-pays-for-a-korean-lawyer-sofa',
  'civil-litigation/youve-been-served-first-30-days',
])

export function canIndexGuide(g: { field: string; slug: string; approved?: boolean }): boolean {
  if (g.approved !== undefined) return g.approved === true
  return existingPaths.has(g.field + '/' + g.slug)
}
