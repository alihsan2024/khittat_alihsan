import type { Metadata } from 'next'
import AboutContent from '../components/AboutContent'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale })

  const title =
    locale === 'ar'
      ? `${t('About')} | جمعية خطط الإحسان الخيرية`
      : `${t('About')} | Khittat Al Ihsan Charitable Organization`

  return {
    title,
    description: t('About_Description'),
    alternates: {
      languages: {
        en: '/en/about',
        ar: '/ar/about'
      }
    },
    openGraph: {
      title: t('About'),
      description: t('About_Description')
    }
  }
}

export default async function Page({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return <AboutContent locale={locale} />
}
