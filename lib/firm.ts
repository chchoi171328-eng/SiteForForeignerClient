import { ATTORNEY, CONTACT_INFO } from '@/constants'

// The Korean and English sites describe one firm, but each has its own WebSite.
export const FIRM = {
  '@id': `${CONTACT_INFO.KOREAN_SITE}/#organization`,
  name: ATTORNEY.firmEn,
  url: 'https://www.lsfp.co.kr',
} as const

export const FIRM_PUBLISHER = { '@type': 'Organization', ...FIRM }
