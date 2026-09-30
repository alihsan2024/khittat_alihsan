import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCampaignPage } from '@/lib/campaign-page'
import { getCampaignDesign } from '@/lib/figma-campaigns'
import {
  getProjectContent,
  getProjectPresentation
} from '@/lib/project-content'
import ProjectTemplate from '../../components/ProjectTemplate'

type Props = { params: Promise<{ locale: string; slug: string }> }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  try {
    const { project } = await getCampaignPage(slug)
    const { title, brief: description } =
      getCampaignDesign(slug, locale) ||
      getProjectPresentation(
        project,
        locale,
        getProjectContent(project, locale)
      )
    return {
      title,
      description,
      alternates: {
        languages: { en: `/en/projects/${slug}`, ar: `/ar/projects/${slug}` }
      },
      openGraph: {
        title,
        description,
        images: project.image_url
          ? [{ url: project.image_url, alt: title }]
          : []
      }
    }
  } catch {
    return { title: 'Project not found' }
  }
}
export default async function ProjectDetailPage({ params }: Props) {
  const { locale, slug } = await params
  const page = await getCampaignPage(slug).catch(() => null)
  if (!page) notFound()
  const { project } = page
  return (
    <ProjectTemplate
      project={project}
      designSlug={slug}
      locale={locale}
      content={getProjectContent(project, locale)}
    />
  )
}
