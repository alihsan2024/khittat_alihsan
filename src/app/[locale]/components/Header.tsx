'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiMenu, FiX, FiSearch, FiPhone } from 'react-icons/fi'
import { getHomeCopy, siteContact } from '@/lib/site-content'
import CartSidebar from './CartSidebar'
import LangSwitcher from './LangSwitcher'
import CurrencySwitcher from './CurrencySwitcher'

export function Header({ locale }: { locale: string }) {
  const c = getHomeCopy(locale)
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  const links = [
    { href: `/${locale}/projects`, label: c.campaigns },
    {
      href: `/${locale}/projects?q=${encodeURIComponent('Zakat')}`,
      label: c.zakat
    },
    { href: `/${locale}/partner-with-us`, label: c.partner },
    { href: `/${locale}/#approach`, label: c.approach },
    { href: `/${locale}/#reports`, label: c.impact },
    { href: `/${locale}/about`, label: c.about }
  ]
  return (
    <header className='site-header'>
      <a className='skip-link' href='#main-content'>
        {locale === 'ar' ? 'انتقل إلى المحتوى' : 'Skip to content'}
      </a>
      <div className='utility-bar'>
        <div className='site-container utility-inner'>
          <a className='utility-contact' href={siteContact.phoneHref}>
            <FiPhone aria-hidden='true' />
            <bdi>{siteContact.phone}</bdi>
          </a>
          <p>{c.utility}</p>
          <div className='utility-preferences'>
            <LangSwitcher locale={locale} />
            <CurrencySwitcher locale={locale} />
          </div>
        </div>
      </div>
      <div className='site-container main-nav'>
        <Link
          href={`/${locale}`}
          className='brand'
          aria-label={
            locale === 'ar'
              ? 'خطط الإحسان — الرئيسية'
              : 'Khittat Al Ihsan — Home'
          }
        >
          <Image
            src='/logo_black.png'
            alt=''
            width={840}
            height={290}
            sizes='180px'
            priority
          />
        </Link>
        <nav
          className='desktop-nav'
          aria-label={locale === 'ar' ? 'القائمة الرئيسية' : 'Main navigation'}
        >
          {links.map(link => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <form
          action={`/${locale}/projects`}
          className='nav-search'
          role='search'
        >
          <input
            type='search'
            name='q'
            aria-label={c.search}
            placeholder={c.search}
          />
          <button type='submit' aria-label={locale === 'ar' ? 'بحث' : 'Search'}>
            <FiSearch aria-hidden='true' />
          </button>
        </form>
        <div className='nav-actions'>
          <a
            className='whatsapp-link'
            href={siteContact.whatsapp}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='WhatsApp'
          >
            <Image
              src='/images/brand/whatsapp.svg'
              width={38}
              height={38}
              alt=''
            />
          </a>
          <CartSidebar isArabic={locale === 'ar'} />
          <Link
            href={`/${locale}/partner-with-us`}
            className='site-pill yellow nav-partner'
          >
            {c.partner}
            <span className='direction-arrow' aria-hidden='true'>
              →
            </span>
          </Link>
          <button
            ref={toggle}
            type='button'
            className='mobile-menu-toggle'
            aria-expanded={open}
            aria-controls='mobile-navigation'
            aria-label={locale === 'ar' ? 'القائمة' : 'Menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id='mobile-navigation'
          className='mobile-navigation'
          aria-label={locale === 'ar' ? 'قائمة الهاتف' : 'Mobile navigation'}
        >
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
