import type { Metadata } from 'next'
import PartnerContent from '../components/PartnerContent'
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  return {
    title: locale === 'ar' ? 'كن شريكاً معنا' : 'Partner With Us',
    description:
      locale === 'ar'
        ? 'شريككم للتنفيذ الإنساني في شمال لبنان، من تخطيط المشروع إلى التوثيق والتقارير.'
        : 'Your humanitarian delivery partner in North Lebanon, from project planning to field implementation and reporting.',
    alternates: {
      languages: { en: '/en/partner-with-us', ar: '/ar/partner-with-us' }
    }
  }
}
export default async function PartnerPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return <PartnerContent locale={locale} />
}
