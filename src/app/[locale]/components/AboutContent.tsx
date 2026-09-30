import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { getHomeCopy, siteMedia, siteContact } from '@/lib/site-content'

export default async function AboutContent({ locale }: { locale: string }) {
  const t = await getTranslations({ locale })
  const ar = locale === 'ar'
  const c = getHomeCopy(locale)
  return (
    <div className='info-page'>
      <section className='info-hero site-container'>
        <div>
          <p className='eyebrow'>{ar ? 'من نحن' : 'About Khittat Al Ihsan'}</p>
          <h1>
            {c.aboutTitle}
            <br />
            <em>{c.aboutAccent}.</em>
          </h1>
          <p>{c.storyDescription}</p>
          <Link
            href={`/${locale}/partner-with-us`}
            className='site-pill yellow'
          >
            {c.partner}
            <span aria-hidden='true'>↗</span>
          </Link>
        </div>
        <div className='info-hero-photo'>
          <Image
            src={siteMedia.heroImage}
            alt={
              ar
                ? 'فريق خطة الإحسان في لبنان'
                : 'The Khittat Al Ihsan team in Lebanon'
            }
            fill
            priority
            sizes='(max-width: 767px) 100vw, 50vw'
          />
        </div>
      </section>
      <div className='info-proof site-container'>
        <div>
          <strong>2018</strong>
          <span>{ar ? 'بداية عملنا' : 'Founded in Tripoli'}</span>
        </div>
        <div>
          <strong>{siteContact.registration}</strong>
          <span>{ar ? 'علم وخبر' : 'Lebanese NGO registration'}</span>
        </div>
        <div>
          <strong>{ar ? 'شمال لبنان' : 'North Lebanon'}</strong>
          <span>
            {ar ? 'المجتمعات التي نخدمها' : 'The communities we serve'}
          </span>
        </div>
      </div>
      <section className='info-section site-container info-story'>
        <div>
          <p className='eyebrow'>{c.aboutEyebrow}</p>
          <h2>{t('Who_We_Are')}</h2>
        </div>
        <div className='info-prose'>{t('Who_We_Are_Description')}</div>
      </section>
      <section className='info-soft'>
        <div className='site-container info-values'>
          {[
            ['01', t('Vision'), t('Vision_Description')],
            ['02', t('Mission'), t('Mission_Description')]
          ].map(([n, title, body]) => (
            <article key={n}>
              <span>{n}</span>
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className='info-section site-container'>
        <p className='eyebrow'>{c.how}</p>
        <h2>
          {ar ? 'من التقييم إلى الأثر' : 'From assessment to lasting support'}
        </h2>
        <div className='info-method'>
          {c.pillars.map((p, i) => (
            <article key={p.title}>
              <span>0{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className='info-callout'>
        <div className='site-container'>
          <div>
            <p className='eyebrow'>{c.partnerEyebrow}</p>
            <h2>{c.partnerTitle}</h2>
            <p>{c.partnerDescription}</p>
          </div>
          <Link
            className='site-pill yellow'
            href={`/${locale}/partner-with-us`}
          >
            {c.partner}
            <span aria-hidden='true'>↗</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
