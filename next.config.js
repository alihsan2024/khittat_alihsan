const createNextIntlPlugin = require('next-intl/plugin')

const withNextIntl = createNextIntlPlugin('./src/i18n.ts')

// Pin the image optimiser to this project's own Supabase host instead of a
// wildcard, so the optimiser can't be used as a proxy for other projects.
const supabaseHost = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  } catch {
    return null
  }
})()

const S3_HOST = 'alihsan.s3.ap-southeast-2.amazonaws.com'

const csp = [
  "default-src 'self'",
  // Next.js injects inline bootstrap/hydration scripts; tightening this to a
  // nonce requires moving header generation into middleware.
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://${S3_HOST}${supabaseHost ? ` https://${supabaseHost}` : ''}`,
  "font-src 'self' data:",
  `connect-src 'self'${supabaseHost ? ` https://${supabaseHost} wss://${supabaseHost}` : ''}`,
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests'
].join('; ')

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
  },
  { key: 'X-DNS-Prefetch-Control', value: 'off' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' }
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: S3_HOST,
        port: '',
        pathname: '/projects/**'
      },
      {
        protocol: 'https',
        hostname: S3_HOST,
        port: '',
        pathname: '/images/**'
      },
      ...(supabaseHost
        ? [
            {
              protocol: 'https',
              hostname: supabaseHost,
              port: '',
              pathname: '/storage/v1/object/public/**'
            }
          ]
        : [])
    ]
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  }
}

module.exports = withNextIntl(nextConfig)
