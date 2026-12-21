// Legal fee data (single source of truth for the /fees page).
//
// Amounts MUST match the firm's Korean-language /fees page. Retainer figures are
// exclusive of VAT (10%); the consultation fee (see CONSULTATION in constants)
// includes VAT. Keep KRW only — the sole USD figures allowed are the
// consultation fee's approx. US$110 and its reduced tier's approx. US$70.

export type RetainerRange = {
  area: string
  href?: string
  range: string
  dependsOn: string
}

export const RETAINER_RANGES: RetainerRange[] = [
  {
    area: 'Criminal defense',
    href: '/practice-areas/criminal-defense',
    range: '₩4–12 million',
    dependsOn: 'stage of the case and factual complexity',
  },
  {
    area: 'Divorce & family',
    href: '/practice-areas/divorce-family-law',
    range: '₩4–7 million',
    dependsOn: 'property division and custody issues',
  },
  {
    area: 'Civil disputes',
    href: '/practice-areas/civil-litigation',
    range: 'From ₩3 million',
    dependsOn: 'claim amount and difficulty of proof in loan and contract disputes',
  },
  {
    area: 'Real estate & leases',
    href: '/practice-areas/real-estate-lease-disputes',
    range: 'From ₩3 million',
    dependsOn: 'type of dispute and the amount in issue',
  },
  {
    area: 'Labor & employment',
    href: '/practice-areas/labor-employment',
    range: 'From ₩3 million',
    dependsOn: 'the route chosen and the complexity of the dispute',
  },
]

export const FLAT_FEES = [
  { area: 'Inheritance renunciation', range: '₩100,000' },
  { area: 'Qualified acceptance', range: '₩1,000,000' },
]

// Source: the firm's Korean fee guide. Advisory work is separate from litigation.
export const ADVISORY_FEE = { area: 'Hourly rate', range: '₩250,000' }
