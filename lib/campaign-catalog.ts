import type { Project } from './types/project'
import { campaignPageAliases, getCampaignDesign } from './figma-campaigns'
import { designMedia } from './design-media'

/** Display-only entries link to the dedicated Figma pages. Checkout still uses their active parent campaign. */
export function getDisplayCampaigns(projects: Project[]): Project[] {
  const featured = [
    'lebanon-community-kitchen',
    'ramadan',
    'winter-appeal'
  ].flatMap((slug, i) => {
    const parent = projects.find(
      project => project.slug === campaignPageAliases[slug]
    )
    const en = getCampaignDesign(slug, 'en')!
    const ar = getCampaignDesign(slug, 'ar')!
    return parent
      ? [
          {
            ...parent,
            id: `${parent.id}-${slug}`,
            slug,
            title: en.title,
            title_ar: ar.title,
            brief_description: en.brief,
            brief_description_ar: ar.brief,
            image_url: designMedia.campaignHeroes[i]
          }
        ]
      : []
  })
  const order = [
    'lebanon-community-kitchen',
    'orphan-sponsorship',
    'health-medical-assistance',
    'food-security',
    'ramadan',
    'winter-appeal',
    'qurbani',
    'zakat-fund',
    'sadaka-jariya'
  ]
  return [...featured, ...projects].sort((a, b) => {
    const ai = order.indexOf(a.slug),
      bi = order.indexOf(b.slug)
    return (ai < 0 ? order.length : ai) - (bi < 0 ? order.length : bi)
  })
}
