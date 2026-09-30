import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { getProjectBySlug } from '@/lib/queries/projects'
import { notFound } from 'next/navigation'
import ProjectTemplate from '../components/ProjectTemplate'

const ORPHAN_BANNER_IMAGE =
  'https://edtqeahcijnyzultlcbc.supabase.co/storage/v1/object/public/banners/banners/1772174147112-txdc4bumhif.jpeg'

const content = {
  en: {
    title: 'Details of the Orphan Child Sponsorship Project',
    intro: [
      'Because we have worked with children in orphanages and lived their suffering, and because we found that despite the care they receive, these children suffer from family disintegration, we decided to work in the opposite direction. We have strived to keep the orphaned child within his or her family and to care for the child in his natural environment.',
      'If a child loses his father, why should he also be deprived of his mother, siblings, home, and surroundings?',
      'Providing financial sponsorship helps the mother and enables her to keep her child under her care. No matter how much we try, we will never find anyone better than a mother to nurture and protect her child.'
    ],
    followUpTitle: 'Follow-up of the Sponsored Child',
    followUp: [
      "The field assessment team conducts regular visits to the sponsored child's family to check on their conditions and follow up on the child's situation.",
      "If it is found that the family's living conditions have improved due to the mother's remarriage, the sponsor is informed and has the sole choice to:"
    ],
    followUpList: [
      'Continue the sponsorship,',
      'Stop it,',
      'Or replace the child with another who is more in need.'
    ],
    followUpEnd:
      "At the end of each academic year, the sponsor is informed of the child's school results and the changes that occurred in his or her life during the year, in addition to receiving a recent photo of the child with his family, so that the sponsor can follow the child's development through different stages of growth.",
    sponsorshipAmountTitle: 'Sponsorship Amount',
    sponsorshipAmount: [
      'The minimum monthly sponsorship amount is USD 80 or 120 AUD.',
      'Families of sponsored children also benefit from in-kind donations received regularly by the association. In addition, orphaned children are offered many recreational activities throughout the year to bring joy and happiness to their hearts.'
    ],
    conditionsTitle: 'Conditions for Sponsorship',
    conditions: [
      'The child must be an orphan (with or without a guardian).',
      'The child must remain enrolled in school; if he drops out, the sponsorship is automatically discontinued.',
      "Sponsorship continues until the completion of the child's university education."
    ],
    additionalSupportTitle: 'Additional Support in Orphan Sponsorship',
    additionalSupport:
      'The sponsor may pay the monthly amount on special occasions and may also provide additional assistance such as:',
    additionalSupportList: [
      'School registration fees,',
      'Purchasing books,',
      'Eid clothing,',
      'Sending toys and sweets,',
      'Providing food parcels during the month of Ramadan.'
    ],
    terminationTitle: 'Termination of Sponsorship',
    termination:
      'The sponsor has the right to stop the sponsorship at any time, provided that the association is informed at least one month in advance, so that another sponsor can be secured for the child.',
    closing: 'May Allah accept your good deeds and reward you abundantly.',
    cta: 'Sponsor an Orphan',
    ctaLink: '/projects/orphan-sponsorship'
  },
  ar: {
    title: 'تفاصيل مشروع كفالة الطفل اليتيم',
    intro: [
      'لأننا عملنا مع أطفال في دور الأيتام وعشنا معاناتهم، ولأننا وجدنا أن هؤلاء الأطفال رغم الرعاية التي يتلقونها يعانون من تفكك أسري، قررنا العمل في الاتجاه المعاكس. سعينا إلى إبقاء الطفل اليتيم في أسرته ورعايته في بيئته الطبيعية.',
      'إذا فقد الطفل أباه، فلماذا يُحرم أيضاً من أمه وإخوته وبيته ومحيطه؟',
      'تقديم الكفالة المالية يساعد الأم ويمكّنها من الإبقاء على طفلها في رعايتها. ومهما بذلنا من جهد، فلن نجد أفضل من الأم لتربية طفلها وحمايته.'
    ],
    followUpTitle: 'متابعة الطفل المكفول',
    followUp: [
      'يقوم فريق التقييم الميداني بزيارات دورية لأسرة الطفل المكفول للاطلاع على أوضاعهم ومتابعة وضع الطفل.',
      'إذا تبين أن أوضاع الأسرة المعيشية قد تحسنت بسبب زواج الأم مرة أخرى، يُعلم الكافل وله الخيار الوحيد في:'
    ],
    followUpList: [
      'متابعة الكفالة،',
      'إيقافها،',
      'أو استبدال الطفل بآخر أكثر احتياجاً.'
    ],
    followUpEnd:
      'في نهاية كل عام دراسي، يُعلم الكافل بنتائج الطفل المدرسية والتغييرات التي طرأت على حياته خلال العام، بالإضافة إلى استلام صورة حديثة للطفل مع أسرته، حتى يتمكن الكافل من متابعة تطور الطفل عبر مراحل النمو المختلفة.',
    sponsorshipAmountTitle: 'مبلغ الكفالة',
    sponsorshipAmount: [
      'الحد الأدنى للكفالة الشهرية هو 80 دولاراً أمريكياً أو 120 دولاراً أسترالياً.',
      'أسر الأطفال المكفولين تستفيد أيضاً من التبرعات العينية التي تتلقاها الجمعية بانتظام. بالإضافة إلى ذلك، يُقدّم للأطفال الأيتام العديد من الأنشطة الترفيهية على مدار العام لزرع الفرح والسعادة في قلوبهم.'
    ],
    conditionsTitle: 'شروط الكفالة',
    conditions: [
      'أن يكون الطفل يتيماً (مع وصي أو بدونه).',
      'أن يبقى الطفل مسجلاً في المدرسة؛ فإن تسرب منها تُوقف الكفالة تلقائياً.',
      'تستمر الكفالة حتى إتمام تعليم الطفل الجامعي.'
    ],
    additionalSupportTitle: 'الدعم الإضافي في كفالة الأيتام',
    additionalSupport:
      'يجوز للكافل دفع المبلغ الشهري في مناسبات خاصة كما يجوز له تقديم مساعدات إضافية مثل:',
    additionalSupportList: [
      'رسوم التسجيل المدرسي،',
      'شراء الكتب،',
      'ملابس العيد،',
      'إرسال ألعاب وحلويات،',
      'توفير طرود غذائية خلال شهر رمضان.'
    ],
    terminationTitle: 'إنهاء الكفالة',
    termination:
      'يحق للكافل إيقاف الكفالة في أي وقت، شريطة إبلاغ الجمعية قبل شهر واحد على الأقل، حتى يتم تأمين كافل آخر للطفل.',
    closing: 'تقبل الله منكم طيب الأعمال ووفاكم أجره.',
    cta: 'اكفل يتيماً',
    ctaLink: '/projects/orphan-sponsorship'
  }
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const c = content[locale === 'ar' ? 'ar' : 'en']
  const title =
    locale === 'ar'
      ? `${c.title} | جمعية خطط الإحسان الخيرية`
      : `${c.title} | Khittat Al Ihsan Charitable Organization`
  return {
    title,
    description: c.intro[0],
    alternates: {
      languages: {
        en: '/en/orphan-child-sponsorship',
        ar: '/ar/orphan-child-sponsorship'
      }
    },
    openGraph: {
      title: c.title,
      description: c.intro[0],
      images: [
        { url: ORPHAN_BANNER_IMAGE, width: 1200, height: 630, alt: c.title }
      ]
    }
  }
}

export default async function OrphanChildSponsorshipPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const isArabic = locale === 'ar'
  const c = content[isArabic ? 'ar' : 'en']

  const project = await getProjectBySlug('orphan-sponsorship').catch(() => null)
  if (!project) notFound()
  const projectContent = {
    intro: c.intro.join('\n\n'),
    followUp: {
      title: c.followUpTitle,
      content: c.followUp,
      items: c.followUpList,
      closing: c.followUpEnd
    },
    amount: { title: c.sponsorshipAmountTitle, content: c.sponsorshipAmount },
    conditions: { title: c.conditionsTitle, items: c.conditions },
    support: {
      title: c.additionalSupportTitle,
      content: c.additionalSupport,
      items: c.additionalSupportList
    },
    termination: { title: c.terminationTitle, content: c.termination },
    callToAction: c.closing
  }
  return (
    <ProjectTemplate
      project={{
        ...project,
        title: c.title,
        title_ar: isArabic ? c.title : project.title_ar,
        image_url: ORPHAN_BANNER_IMAGE
      }}
      locale={locale}
      content={projectContent}
    />
  )
}
