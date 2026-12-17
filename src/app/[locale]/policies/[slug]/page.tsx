import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FiArrowLeft, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import {
  getPolicy,
  policies,
  policyHubCopy,
  type PolicyBlock
} from '@/lib/policy-content'
import { locales } from '@/src/i18n'
import { siteContact } from '@/lib/site-content'

export function generateStaticParams() {
  return locales.flatMap(locale =>
    policies.map(policy => ({ locale, slug: policy.slug }))
  )
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const policy = getPolicy(slug)
  if (!policy) return {}

  const ar = locale === 'ar'
  const title = ar ? policy.title.ar : policy.title.en
  const description = ar ? policy.summary.ar : policy.summary.en

  return {
    title: {
      absolute: ar
        ? `${title} | جمعية خطط الإحسان الخيرية`
        : `${title} | Khittat Al Ihsan Charitable Organization`
    },
    description,
    alternates: {
      canonical: `/${locale}/policies/${slug}`,
      languages: {
        en: `/en/policies/${slug}`,
        ar: `/ar/policies/${slug}`
      }
    },
    openGraph: { title, description }
  }
}

function Block({ block, ar }: { block: PolicyBlock; ar: boolean }) {
  if (block.type === 'p') {
    return <p>{ar ? block.ar : block.en}</p>
  }
  if (block.type === 'h3') {
    return <h3>{ar ? block.ar : block.en}</h3>
  }
  const items = ar ? block.ar : block.en
  if (block.type === 'steps') {
    return (
      <ol className='policy-steps'>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ol>
    )
  }
  return (
    <ul className='policy-list'>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

export default async function PolicyPage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const policy = getPolicy(slug)
  if (!policy) notFound()

  const ar = locale === 'ar'
  const c = ar ? policyHubCopy.ar : policyHubCopy.en
  const related = policies.filter(p => p.slug !== policy.slug).slice(0, 4)

  return (
    <div className='info-page policy-page'>
      <article className='policy-article site-container'>
        <Link href={`/${locale}/policies`} className='policy-back'>
          <FiArrowLeft aria-hidden='true' />
          {c.backToPolicies}
        </Link>

        <p className='eyebrow'>{ar ? policy.eyebrow.ar : policy.eyebrow.en}</p>
        <h1>{ar ? policy.title.ar : policy.title.en}</h1>
        <p className='policy-reviewed'>
          {policy.reviewed
            ? ar
              ? policy.reviewed.ar
              : policy.reviewed.en
            : c.lastReviewed}
        </p>

        <div className='policy-body'>
          {policy.intro.map((block, i) => (
            <Block key={`intro-${i}`} block={block} ar={ar} />
          ))}

          {policy.sections.map((section, i) => (
            <section key={i} className='policy-section'>
              <h2>{ar ? section.heading.ar : section.heading.en}</h2>
              {section.blocks.map((block, j) => (
                <Block key={j} block={block} ar={ar} />
              ))}
            </section>
          ))}
        </div>

        <div className='policy-contact-box'>
          <h2>{c.contactHeading}</h2>
          <p>{c.contactBody}</p>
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
        </div>

        <nav className='policy-related' aria-label={c.relatedHeading}>
          <h2>{c.relatedHeading}</h2>
          <div>
            {related.map(item => (
              <Link
                key={item.slug}
                href={`/${locale}/policies/${item.slug}`}
              >
                {ar ? item.title.ar : item.title.en}
              </Link>
            ))}
          </div>
        </nav>
      </article>
    </div>
  )
}
