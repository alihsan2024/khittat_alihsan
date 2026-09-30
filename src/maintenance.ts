/** Enable the gate with MAINTENANCE_MODE=true and set the server-only
 * MAINTENANCE_PASSWORD for preview access. A signed, HttpOnly cookie grants
 * access for seven days. Existing preview links remain supported.
 */

export const MAINTENANCE_BYPASS_COOKIE = 'khittat_maintenance_bypass'
export const MAINTENANCE_HEADER = 'x-maintenance'
export const MAINTENANCE_PREVIEW_PARAM = 'preview'
export const MAINTENANCE_PATH = 'maintenance'

/**
 * Header next-intl reads to resolve the locale. The gate rewrites before the
 * next-intl middleware runs, so it has to set this itself.
 */
export const NEXT_INTL_LOCALE_HEADER = 'X-NEXT-INTL-LOCALE'

// A week — long enough to survive a deploy, short enough to expire on its own.
export const MAINTENANCE_BYPASS_MAX_AGE = 60 * 60 * 24 * 7

export const isMaintenanceEnabled = (): boolean =>
  process.env.MAINTENANCE_MODE === 'true'

export const maintenanceBypassToken = (): string =>
  process.env.MAINTENANCE_BYPASS_TOKEN ?? ''

/**
 * Paths that stay reachable while the gate is on: the admin area (it sits
 * behind its own login) plus everything Next.js needs to serve the page.
 */
const EXEMPT_PREFIXES = [
  '/admin',
  '/en/admin',
  '/ar/admin',
  '/api',
  '/_next',
  '/_vercel'
]

export const isExemptPath = (pathname: string): boolean =>
  EXEMPT_PREFIXES.some(
    prefix => pathname === prefix || pathname.startsWith(`${prefix}/`)
  )
