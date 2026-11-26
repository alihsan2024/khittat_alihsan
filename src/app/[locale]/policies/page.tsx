import type { Metadata } from 'next'
import Link from 'next/link'
import { FiArrowUpRight, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import { policies, policyHubCopy } from '@/lib/policy-content'
import { siteContact } from '@/lib/site-content'

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const ar = locale === 'ar'
  const c = ar ? policyHubCopy.ar : policyHubCopy.en

  return {
    title: {
      absolute: ar
        ? `${c.title} | جمعية خطط الإحسان الخيرية`
        : `${c.title} | Khittat Al Ihsan Charitable Organization`
    },
    description: c.description,
    alternates: {
      canonical: `/${locale}/policies`,
      languages: {
        en: '/en/policies',
        ar: '/ar/policies'
      }
    },
    openGraph: {
      title: c.title,
      description: c.description
    }
  }
}

export default async function PoliciesPage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const ar = locale === 'ar'
  const c = ar ? policyHubCopy.ar : policyHubCopy.en

  return (
    <div className='info-page policy-page'>
      <section className='policy-intro site-container'>
        <p className='eyebrow'>{c.eyebrow}</p>
        <h1>
          {c.title}
          <br />
          <em>{c.accent}</em>
        </h1>
        <p>{c.description}</p>
        <p className='policy-standards'>{c.standardsNote}</p>
      </section>

      <section
        className='site-container policy-grid'
        aria-label={c.title}
      >
        {policies.map(policy => (
          <Link
            key={policy.slug}
            href={`/${locale}/policies/${policy.slug}`}
            className='policy-card'
          >
            <span>{ar ? policy.eyebrow.ar : policy.eyebrow.en}</span>
            <h2>{ar ? policy.title.ar : policy.title.en}</h2>
            <p>{ar ? policy.summary.ar : policy.summary.en}</p>
            <small>
              {c.read}
              <FiArrowUpRight aria-hidden='true' />
            </small>
          </Link>
        ))}
      </section>

      <section className='info-callout'>
        <div className='site-container'>
          <div>
            <p className='eyebrow'>{c.contactHeading}</p>
            <h2>{c.contactBody}</h2>
          </div>
          <Link href={`/${locale}/contact`} className='site-pill yellow'>
            {ar ? 'تواصل معنا' : 'Contact us'}
            <FiArrowUpRight aria-hidden='true' />
          </Link>
        </div>
      </section>

      <section className='site-container policy-contact'>
        <h2>{ar ? 'قنوات الإبلاغ' : 'Reporting channels'}</h2>
        <div className='policy-contact-grid'>
          <a href={`mailto:${siteContact.email}`}>
            <FiMail aria-hidden='true' />
            <span>{ar ? 'البريد الإلكتروني' : 'Email'}</span>
            <strong>
              <bdi>{siteContact.email}</bdi>
            </strong>
          </a>
          <a href={siteContact.phoneHref}>
            <FiPhone aria-hidden='true' />
            <span>{ar ? 'الهاتف' : 'Phone'}</span>
            <strong>
              <bdi>{siteContact.phone}</bdi>
            </strong>
          </a>
          <a
            href={siteContact.whatsapp}
            target='_blank'
            rel='noopener noreferrer'
          >
            <FiPhone aria-hidden='true' />
            <span>{ar ? 'واتساب' : 'WhatsApp'}</span>
            <strong>
              <bdi>+961 76 482 281</bdi>
            </strong>
          </a>
          <div>
            <FiMapPin aria-hidden='true' />
            <span>{ar ? 'مكتبنا' : 'Our office'}</span>
            <strong>
              {ar
                ? 'طرابلس، شارع المئتين، بناية المنتزه، الطابق الأرضي'
                : 'Meetien Street, Al-Mohntazah Building, Ground Floor, Tripoli'}
            </strong>
          </div>
        </div>
      </section>
    </div>
  )
}
