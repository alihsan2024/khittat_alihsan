import type { Project } from './types/project'
import type { CartItem } from './types/cart'
import { campaignTranslations } from './campaign-translations'

const clean = (value?: string | null) => value?.trim() || undefined

export function getCampaignPresentation(project: Project, locale: string) {
  const copy = campaignTranslations[project.slug]
  if (locale !== 'ar')
    return { title: project.title, brief: project.brief_description }
  return {
    title:
      clean(project.title_ar) ||
      clean(project.arabic_title) ||
      copy?.ar ||
      project.title,
    brief:
      clean(project.brief_description_ar) ||
      clean(project.arabic_desc) ||
      copy?.briefAr ||
      project.brief_description
  }
}

export function getCartTitles(project: Project) {
  return {
    projectTitleEn: /[\u0600-\u06ff]/.test(project.title)
      ? campaignTranslations[project.slug]?.en || project.title
      : project.title,
    projectTitleAr: getCampaignPresentation(project, 'ar').title
  }
}

/** Resolve at render time so switching languages also updates persisted baskets. */
export function getCartProjectTitle(item: CartItem, locale: string) {
  const copy = campaignTranslations[item.projectSlug]
  return locale === 'ar'
    ? clean(item.projectTitleAr) || copy?.ar || item.projectTitle
    : clean(item.projectTitleEn) || copy?.en || item.projectTitle
}
