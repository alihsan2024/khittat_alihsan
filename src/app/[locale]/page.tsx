import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { getAllProjects } from '@/lib/queries/projects'
import type { Project } from '@/lib/types/project'
import HomeSections from './components/HomeSections'

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale })

  const title =
    locale === 'ar'
      ? 'الرئيسية | جمعية خطط الإحسان الخيرية'
      : 'Home | Khittat Al Ihsan Charitable Organization'
  const description = t('Subheading')

  return {
    title,
    description,
    alternates: {
      languages: {
        en: '/en',
        ar: '/ar'
      }
    },
    openGraph: {
      title: t('Heading'),
      description,
      images: [
        {
          url: 'https://alihsan.s3.ap-southeast-2.amazonaws.com/projects/1708467504622-alihsan-coverImage.png',
          width: 1200,
          height: 630,
          alt: 'Khittat Al Ihsan Charitable Organization'
        }
      ]
    }
  }
}

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  let projects: Project[] = []
  try {
    projects = await getAllProjects()
  } catch {
    console.error('Homepage: unable to load active campaigns')
  }
  return <HomeSections locale={locale} projects={projects} />
}
