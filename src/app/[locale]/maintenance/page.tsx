/* eslint-disable @next/next/no-html-link-for-pages -- Full navigation refreshes the maintenance document locale. */
import type { Metadata } from 'next'
import Image from 'next/image'
import { FiMail, FiPhone, FiArrowUpRight } from 'react-icons/fi'
import { siteContact, siteMedia } from '@/lib/site-content'
import MaintenanceAccess from '../components/MaintenanceAccess'

export const metadata: Metadata = {
  title: 'A fresh chapter is on its way',
  robots: { index: false, follow: false }
}
export default async function MaintenancePage({
  params
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const ar = locale === 'ar'
  return (
    <div className='maintenance-page'>
      <header className='maintenance-top'>
        <Image
          src='/logo_black.png'
          alt='Khittat Al Ihsan'
          width={210}
          height={73}
          priority
        />
        {/* Full navigation also changes the document language and direction. */}
        <nav aria-label={ar ? 'اللغة' : 'Language'}>
          <a href='/en/maintenance' aria-current={!ar ? 'page' : undefined}>
            EN
          </a>
          <a href='/ar/maintenance' aria-current={ar ? 'page' : undefined}>
            العربية
          </a>
        </nav>
      </header>
      <section className='maintenance-layout'>
        <div className='maintenance-copy'>
          <span className='maintenance-status'>
            <i />
            {ar ? 'نعمل على تطوير الموقع' : 'A little work behind the scenes'}
          </span>
          <h1>
            {ar ? 'موقعنا يتجدّد.' : 'A fresh chapter.'}
            <br />
            <em>{ar ? 'وإحسانكم مستمر.' : 'The same commitment.'}</em>
          </h1>
          <p>
            {ar
              ? 'نطوّر موقعنا ليكون أقرب إليكم وإلى الأثر الذي تصنعونه. عملنا في خدمة مجتمعات شمال لبنان مستمر، وفريقنا متاح لمساعدتكم.'
              : 'We’re improving our website to bring you closer to the work your kindness makes possible. Our work across North Lebanon continues, and our team is here to help.'}
          </p>
          <a
            className='site-pill yellow'
            href={siteContact.whatsapp}
            target='_blank'
            rel='noopener noreferrer'
          >
            {ar ? 'تواصل معنا عبر واتساب' : 'Talk to us on WhatsApp'}
            <FiArrowUpRight />
          </a>
          <div className='maintenance-contact'>
            <a href={`mailto:${siteContact.email}`}>
              <FiMail />
              <bdi>{siteContact.email}</bdi>
            </a>
            <a href={siteContact.phoneHref}>
              <FiPhone />
              <bdi>{siteContact.phone}</bdi>
            </a>
          </div>
          <MaintenanceAccess
            locale={locale}
            enabled={Boolean(process.env.MAINTENANCE_PASSWORD)}
          />
        </div>
        <div className='maintenance-photo'>
          <Image
            src={siteMedia.storyImage}
            alt={
              ar
                ? 'فريقنا يحضّر وجبات للمجتمع'
                : 'Our team preparing meals for the community'
            }
            fill
            sizes='(max-width: 767px) 100vw, 45vw'
            priority
          />
          <div>
            <span>
              {ar
                ? 'من شمال لبنان، لأهله.'
                : 'From North Lebanon. For its people.'}
            </span>
            <p>
              {ar
                ? 'حضور محلي. رعاية مستمرة.'
                : 'Local presence. Lasting care.'}
            </p>
          </div>
        </div>
      </section>
      <footer className='maintenance-bottom'>
        <span>
          © {new Date().getFullYear()}{' '}
          {ar ? 'خطة الإحسان' : 'Khittat Al Ihsan'}
        </span>
        <span>
          {ar ? 'جمعية لبنانية مسجّلة' : 'Registered Lebanese NGO'} ·{' '}
          {siteContact.registration}
        </span>
      </footer>
    </div>
  )
}
