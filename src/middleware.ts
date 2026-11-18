import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'
import { locales } from './i18n'
import { localePrefix } from './navigation'

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale: 'en',
  localePrefix
})

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (pathname === '/api' || pathname.startsWith('/api/'))
    return NextResponse.next()
  return intlMiddleware(req)
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
}
