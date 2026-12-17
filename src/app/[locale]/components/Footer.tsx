'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FiPhone, FiMail, FiMapPin, FiArrowUpRight } from 'react-icons/fi'
import LangSwitcher from './LangSwitcher'
import { useLocale } from 'next-intl'
import { getHomeCopy, siteContact } from '@/lib/site-content'

export function Footer() {
  const locale = useLocale()
  const c = getHomeCopy(locale)
  const groups = [
    {
      title: c.campaigns,
      links: c.programmeNames.slice(0, 6).map((name, i) => ({
        name,
        href: `/${locale}/projects/${['lebanon-community-kitchen', 'orphan-sponsorship', 'health-medical-assistance', 'food-security', 'ramadan', 'qurbani'][i]}`
      }))
    },
    {
      title: c.ways,
      links: [
        { name: c.donate, href: `/${locale}/#donate` },
        { name: c.checkout, href: `/${locale}/checkout` },
        {
          name: c.zakat,
          href: `/${locale}/projects?q=${encodeURIComponent('Zakat')}`
        },
        { name: c.faq, href: `/${locale}/faq` }
      ]
    },
    {
      title: c.partner,
      links: [
        { name: c.partner, href: `/${locale}/partner-with-us` },
        {
          name: c.partnerPack,
          href: `mailto:${siteContact.email}?subject=${encodeURIComponent(c.partnerPack)}`
        },
        {
          name: c.requestFootage,
          href: `mailto:${siteContact.email}?subject=${encodeURIComponent(c.requestFootage)}`
        }
      ]
    },
    {
      title: c.about,
      links: [
        { name: c.readStory, href: `/${locale}/about` },
        { name: c.approach, href: `/${locale}/#approach` },
        { name: c.impact, href: `/${locale}/#reports` },
        {
          name: locale === 'ar' ? 'سياساتنا' : 'Our policies',
          href: `/${locale}/policies`
        },
        { name: c.contact, href: `/${locale}/contact` }
      ]
    }
  ]
  const legalLinks = [
    {
      name: locale === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy',
      href: `/${locale}/policies/privacy-policy`
    },
    {
      name: locale === 'ar' ? 'الشروط والأحكام' : 'Terms & Conditions',
      href: `/${locale}/policies/terms-and-conditions`
    },
    {
      name: locale === 'ar' ? 'الشحن والتسليم' : 'Shipping & Delivery',
      href: `/${locale}/policies/shipping-and-delivery-policy`
    },
    {
      name:
        locale === 'ar'
          ? 'ردّ الأموال والإلغاء والاستبدال'
          : 'Refunds, Cancellation & Exchange',
      href: `/${locale}/policies/refund-policy`
    },
    {
      name: locale === 'ar' ? 'حماية الطفل' : 'Child Protection',
      href: `/${locale}/policies/child-protection`
    },
    {
      name: locale === 'ar' ? 'الشكاوى' : 'Complaints',
      href: `/${locale}/policies/complaints-whistleblower`
    }
  ]
  return (
    <footer className='site-footer'>
      <div className='site-container'>
        <div className='footer-invitation'>
          <div>
            <p>
              {locale === 'ar'
                ? 'معاً نصنع الفرق'
                : 'Make a difference, together'}
            </p>
            <h2>
              {locale === 'ar'
                ? 'إحسانك يصل. وأثره يبقى.'
                : 'Your kindness reaches further.'}
            </h2>
          </div>
          <Link href={`/${locale}/#donate`} className='site-pill yellow'>
            {c.donate}
            <FiArrowUpRight aria-hidden='true' />
          </Link>
        </div>
        <div className='footer-grid'>
          <div className='footer-brand'>
            <Link href={`/${locale}`} className='brand'>
              <Image
                src='/logo_black.png'
                alt='Khittat Al Ihsan'
                width={840}
                height={290}
                sizes='220px'
              />
            </Link>
            <p>{c.footerDescription}</p>
            <address className='footer-contact'>
              <span>
                <FiMapPin aria-hidden='true' />
                {c.location}
              </span>
              <a href={siteContact.phoneHref}>
                <FiPhone aria-hidden='true' />
                <bdi>{siteContact.phone}</bdi>
              </a>
              <a href={`mailto:${siteContact.email}`}>
                <FiMail aria-hidden='true' />
                <bdi>{siteContact.email}</bdi>
              </a>
            </address>
          </div>
          {groups.map(group => (
            <div key={group.title} className='footer-links'>
              <h2>{group.title}</h2>
              {group.links.map(link => (
                <Link key={link.name} href={link.href}>
                  {link.name}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className='footer-payment'>
          <span>Wise</span>
          <p>{c.transferNote}</p>
        </div>
        <nav
          className='footer-policies'
          aria-label={locale === 'ar' ? 'السياسات' : 'Policies'}
        >
          {legalLinks.map(link => (
            <Link key={link.href} href={link.href}>
              {link.name}
            </Link>
          ))}
        </nav>
        <div className='footer-legal'>
          <p>
            © {new Date().getFullYear()}{' '}
            {locale === 'ar' ? 'خطط الإحسان' : 'Khittat Al Ihsan'} ·{' '}
            {c.registered} {siteContact.registration} · {c.rights}
          </p>
          <LangSwitcher locale={locale} />
        </div>
      </div>
    </footer>
  )
}
