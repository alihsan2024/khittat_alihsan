'use client'

import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import { useLocale } from 'next-intl'
import { Link, usePathname } from '@/src/navigation'

export default function LangSwitcher({ locale }: { locale?: string }) {
  const currentLocale = useLocale()
  const activeLocale = locale ?? currentLocale
  const pathname = usePathname()
  const params = useParams<{ slug?: string }>()
  const searchParams = useSearchParams()
  const [hash, setHash] = useState('')

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash)
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [pathname, searchParams])

  const query: Record<string, string | string[]> = {}
  searchParams.forEach((_, key) => {
    const values = searchParams.getAll(key)
    query[key] = values.length === 1 ? values[0] : values
  })
  const href =
    pathname === '/projects/[slug]'
      ? { pathname, params: { slug: params.slug ?? '' }, query, hash }
      : pathname === '/policies/[slug]'
        ? { pathname, params: { slug: params.slug ?? '' }, query, hash }
        : { pathname, query, hash }

  return (
    <nav
      className='language-switcher'
      aria-label={activeLocale === 'ar' ? 'اللغة' : 'Language'}
      dir='ltr'
    >
      {(['en', 'ar'] as const).map((language, index) => (
        <span key={language}>
          {index > 0 && (
            <span className='language-divider' aria-hidden='true'>
              |
            </span>
          )}
          <Link
            href={href}
            locale={language}
            lang={language}
            hrefLang={language}
            aria-current={activeLocale === language ? 'true' : undefined}
            aria-label={
              language === 'en' ? 'Switch to English' : 'التبديل إلى العربية'
            }
            prefetch={false}
          >
            {language === 'en' ? 'EN' : 'العربية'}
          </Link>
        </span>
      ))}
    </nav>
  )
}
