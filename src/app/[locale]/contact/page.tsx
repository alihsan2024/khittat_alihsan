import type { Metadata } from 'next'
import ContactContent from '../components/ContactContent'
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
      ? `${t('Contact_Title')} | جمعية خطط الإحسان الخيرية`
      : `${t('Contact_Title')} | Khittat Al Ihsan Charitable Organization`

  return {
    title,
    description: t('Contact_Description'),
    alternates: {
      languages: {
        en: '/en/contact',
        ar: '/ar/contact'
      }
    },
    openGraph: {
      title: t('Contact_Title'),
      description: t('Contact_Description')
    }
  }
}

export default async function Page({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return <ContactContent locale={locale} />
}
