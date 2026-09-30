'use client'

import Image from 'next/image'
import { Link } from '@/src/navigation'
import type { Project } from '@/lib/types/project'
import { useLocale } from 'next-intl'
import { projectMedia } from '@/lib/project-media'
import { getCampaignPresentation } from '@/lib/campaign-localization'
import { getCampaignDesign } from '@/lib/figma-campaigns'
import { getHomeCopy } from '@/lib/site-content'

export default function ProjectCard({ project }: { project: Project }) {
  const image = projectMedia[project.slug]?.heroImage || project.image_url
  const locale = useLocale()
  const c = getHomeCopy(locale)
  const { title, brief } =
    getCampaignDesign(project.slug, locale) ||
    getCampaignPresentation(project, locale)
  return (
    <Link
      className='campaign-card'
      href={{ pathname: '/projects/[slug]', params: { slug: project.slug } }}
    >
      <div className='campaign-image'>
        {image && (
          <Image
            src={image}
            alt={title}
            fill
            sizes='(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw'
            className='object-cover'
          />
        )}
      </div>
      <div className='campaign-copy'>
        <h3>{title}</h3>
        <p>{brief}</p>
        <span className='campaign-cta'>
          {c.explore}
          <span className='direction-arrow' aria-hidden='true'>
            →
          </span>
        </span>
      </div>
    </Link>
  )
}
