import { MetadataRoute } from 'next'
import { PRACTICE_AREAS } from '@/content/practiceAreas'
import { LANDING_PAGES } from '@/content/landingPages'
import { LEGAL_DOCUMENTS } from '@/content/legal'
import { LISTED_GUIDES, guidePath } from '@/content/guides/registry'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.lsfp.co.kr'
  const practiceAreaPages: MetadataRoute.Sitemap = PRACTICE_AREAS.map((area) => ({
    url: `${baseUrl}/practice-areas/${area.slug}`,
    changeFrequency: 'yearly',
    priority: 0.8,
  }))
  const landingPages: MetadataRoute.Sitemap = LANDING_PAGES.map((p) => ({
    url: `${baseUrl}/${p.slug}`,
    changeFrequency: 'monthly',
    priority: 0.9,
  }))
  const legalPages: MetadataRoute.Sitemap = LEGAL_DOCUMENTS.map((doc) => ({
    url: `${baseUrl}/${doc.slug}`,
    changeFrequency: 'yearly',
    priority: 0.3,
  }))
  const guidePages: MetadataRoute.Sitemap = LISTED_GUIDES.map((g) => ({
    url: `${baseUrl}${guidePath(g)}`,
    changeFrequency: 'yearly',
    priority: 0.7,
  }))

  return [
    { url: baseUrl + '/', changeFrequency: 'monthly', priority: 1.0 },
    { url: `${baseUrl}/about`, changeFrequency: 'yearly', priority: 0.8 },
    { url: `${baseUrl}/attorneys/chulho-choi`, changeFrequency: 'yearly', priority: 0.9 },
    { url: `${baseUrl}/practice-areas`, priority: 0.9 },
    ...practiceAreaPages,
    { url: `${baseUrl}/fees`, changeFrequency: 'yearly', priority: 0.8 },
    { url: `${baseUrl}/guides`, changeFrequency: 'weekly', priority: 0.8 },
    ...guidePages,
    ...landingPages,
    { url: `${baseUrl}/korea-legal-matters-from-abroad`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/usfk-sofa-legal-matters-korea`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/location`, priority: 0.7 },
    { url: `${baseUrl}/contact`, priority: 0.8 },
    ...legalPages,
  ]
}
