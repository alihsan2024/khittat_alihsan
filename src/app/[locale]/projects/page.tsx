import Image from 'next/image'
import Link from 'next/link'
import { getDisplayCampaigns } from '@/lib/campaign-catalog'
import { getCampaignDesign } from '@/lib/figma-campaigns'
import { siteMedia } from '@/lib/site-content'
import { getCampaignPresentation } from '@/lib/campaign-localization'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { getAllProjects } from '@/lib/queries/projects'
import type { Project } from '@/lib/types/project'
import { getHomeCopy } from '@/lib/site-content'
import ProjectCard from '../components/ProjectCard'
import LinkButton from '../components/LinkButton'

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale })

  const title =
    locale === 'ar'
      ? `${t('Projects_Title')} | جمعية خطط الإحسان الخيرية`
      : `${t('Projects_Title')} | Khittat Al Ihsan Charitable Organization`

  return {
    title,
    description: t('Projects_Description'),
    alternates: {
      languages: {
        en: '/en/projects',
        ar: '/ar/projects'
      }
    },
    openGraph: {
      title: t('Projects_Title'),
      description: t('Projects_Description')
    }
  }
}

export default async function ProjectsPage({
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ q?: string | string[] }>
}) {
  const { locale } = await params
  const { q } = await searchParams
  const query = (typeof q === 'string' ? q : '').trim().slice(0, 200)
  const c = getHomeCopy(locale)
  const t = await getTranslations()
  let projects: Project[] = []
  let failed = false
  try {
    projects = getDisplayCampaigns(await getAllProjects())
  } catch {
    failed = true
  }
  const matches = projects.filter(
    project =>
      !query ||
      [
        getCampaignDesign(project.slug, 'en')?.title,
        getCampaignDesign(project.slug, 'ar')?.title,
        getCampaignPresentation(project, 'ar').title,
        getCampaignPresentation(project, 'ar').brief,
        project.title,
        project.title_ar,
        project.arabic_title,
        project.brief_description,
        project.brief_description_ar,
        project.arabic_desc
      ]
        .filter(Boolean)
        .join(' ')
        .toLocaleLowerCase()
        .includes(query.toLocaleLowerCase())
  )
  return (
    <div className='project-page campaigns-page'>
      <section className='campaigns-banner'>
        <Image src={siteMedia.heroImage} alt='' fill priority sizes='100vw' />
        <div className='site-container'>
          <p className='eyebrow'>{c.programmes}</p>
          <h1>
            {c.heroTitle}
            <br />
            <em>{c.heroAccent}</em>
          </h1>
          <p>{c.heroDescription}</p>
          <div className='project-actions'>
            <a href='#campaigns' className='site-pill yellow'>
              {locale === 'ar' ? 'استكشف الحملات' : 'Explore campaigns'} ↓
            </a>
            <Link
              href={`/${locale}/partner-with-us`}
              className='site-pill outline'
            >
              {c.partner} →
            </Link>
          </div>
        </div>
      </section>
      <div id='campaigns' className='site-container projects-shell'>
        <p className='eyebrow'>{c.programmes}</p>
        <h1>{t('Projects_Title')}</h1>
        <p className='section-intro'>{t('Projects_Description')}</p>
        <nav
          className='campaign-collection-links'
          aria-label={
            locale === 'ar' ? 'البرامج الرئيسية' : 'Featured programmes'
          }
        >
          {[
            'lebanon-community-kitchen',
            'orphan-sponsorship',
            'health-medical-assistance',
            'ramadan',
            'winter-appeal'
          ].map(slug => (
            <Link key={slug} href={`/${locale}/projects/${slug}`}>
              {getCampaignDesign(slug, locale)?.title}
            </Link>
          ))}
        </nav>
        <form action={`/${locale}/projects`} className='projects-search'>
          <label htmlFor='campaign-search' className='sr-only'>
            {c.search}
          </label>
          <input
            id='campaign-search'
            type='search'
            name='q'
            defaultValue={query}
            placeholder={c.search}
          />
          <button className='site-pill yellow' type='submit'>
            {c.searchResults}
          </button>
          {query && (
            <LinkButton href='/projects' variant='secondary'>
              {c.clear}
            </LinkButton>
          )}
        </form>
        {matches.length ? (
          <div className='programme-grid'>
            {matches.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className='content-note' role='status'>
            <p>{failed || !projects.length ? c.noProjects : c.noResults}</p>
            <LinkButton href='/contact' variant='primary' className='mt-4'>
              {c.contact}
            </LinkButton>
          </div>
        )}
      </div>
    </div>
  )
}
