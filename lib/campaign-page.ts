import { getProjectBySlug } from './queries/projects'
import { campaignPageAliases } from './figma-campaigns'

/** Editorial campaign pages use existing active donation campaigns; no extra database campaign is created. */
export async function getCampaignPage(slug: string) {
  const project = await getProjectBySlug(campaignPageAliases[slug] || slug)
  return { project, designSlug: slug }
}
