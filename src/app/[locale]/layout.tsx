import { ThemeProvider } from '@/src/app/[locale]/components/ThemeProvider'
import { ReduxProvider } from '@/src/app/[locale]/components/ReduxProvider'
import { CartProvider } from '@/src/app/[locale]/components/CartContext'
import { Toaster } from '@/components/ui/toaster'
import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { headers } from 'next/headers'
import localFont from 'next/font/local'
import NextTopLoader from 'nextjs-toploader'
import { MAINTENANCE_HEADER } from '@/src/maintenance'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import './globals.css'
import './revamp.css'
import './site-chrome.css'
import './project-page.css'
import './info-pages.css'
import { CurrencyProvider } from './components/CurrencyContext'

const inter = localFont({
  src: [
    { path: '../../../public/fonts/Inter-400.ttf', weight: '400' },
    { path: '../../../public/fonts/Inter-500.ttf', weight: '500' },
    { path: '../../../public/fonts/Inter-600.ttf', weight: '600' },
    { path: '../../../public/fonts/Inter-700.ttf', weight: '700' }
  ],
  variable: '--font-inter',
  display: 'swap'
})
const cairo = localFont({
  src: [
    { path: '../../../public/fonts/Cairo-400.ttf', weight: '400' },
    { path: '../../../public/fonts/Cairo-500.ttf', weight: '500' },
    { path: '../../../public/fonts/Cairo-600.ttf', weight: '600' },
    { path: '../../../public/fonts/Cairo-700.ttf', weight: '700' }
  ],
  variable: '--font-cairo',
  display: 'swap'
})

const avenir = localFont({
  src: [
    {
      path: '../../../public/fonts/Avenir Regular.ttf',
      weight: '400',
      style: 'normal'
    },
    {
      path: '../../../public/fonts/Avenir Medium.ttf',
      weight: '500',
      style: 'normal'
    },
    {
      path: '../../../public/fonts/Avenir Heavy.ttf',
      weight: '700',
      style: 'normal'
    },
    {
      path: '../../../public/fonts/Avenir Black.ttf',
      weight: '900',
      style: 'normal'
    }
  ],
  variable: '--font-avenir',
  display: 'swap'
})
export const metadata: Metadata = {
  title: {
    template: '%s | Khittat Al Ihsan Charitable Organization',
    default: 'Khittat Al Ihsan Charitable Organization'
  },
  description:
    'Founded in 2018 in Tripoli, Lebanon. A charity serving with dignity, compassion, and integrity. Standing with those in need.',
  keywords: [
    'charity',
    'humanitarian aid',
    'Tripoli Lebanon',
    'Al-Ihsan',
    'relief work',
    'social assistance'
  ],
  authors: [{ name: 'Khittat Al Ihsan Charitable Organization' }],
  creator: 'Khittat Al Ihsan Charitable Organization',
  publisher: 'Khittat Al Ihsan Charitable Organization',
  metadataBase: new URL('https://khittatalihsan.com'),
  alternates: {
    canonical: '/',
    languages: {
      en: '/en',
      ar: '/ar'
    }
  },
  openGraph: {
    title: 'Khittat Al Ihsan Charitable Organization',
    description:
      'Founded in 2018 in Tripoli, Lebanon. A charity serving with dignity, compassion, and integrity.',
    url: 'https://khittatalihsan.com',
    siteName: 'Khittat Al Ihsan Charitable Organization',
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Khittat Al Ihsan Charitable Organization',
    description:
      'Founded in 2018 in Tripoli, Lebanon. A charity serving with dignity, compassion, and integrity.',
    creator: '@khittatalihsan'
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg'
  },
  robots: {
    index: true,
    follow: true
  }
}

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const messages = await getMessages()
  // Set by the middleware when the maintenance gate is on: the page is served
  // on its own, without the site chrome.
  const isMaintenance = (await headers()).get(MAINTENANCE_HEADER) === '1'
  return (
    <html
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className={`${avenir.variable} ${inter.variable} ${cairo.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className='flex min-h-screen flex-col'>
        <ReduxProvider>
          <CartProvider>
            <ThemeProvider
              enableSystem={false}
              attribute='class'
              defaultTheme='light'
              forcedTheme='light'
              themes={['light', 'dark']}
            >
              <NextIntlClientProvider locale={locale} messages={messages}>
                <CurrencyProvider>
                  <NextTopLoader
                    initialPosition={0.08}
                    crawlSpeed={200}
                    height={3}
                    crawl={true}
                    easing='ease'
                    speed={200}
                    shadow='0 0 10px #2299DD,0 0 5px #2299DD'
                    color='var(--primary)'
                    showSpinner={false}
                  />
                  {!isMaintenance && <Header locale={locale} />}
                  <main
                    id='main-content'
                    className={
                      isMaintenance
                        ? 'w-full flex-1'
                        : 'site-main w-full flex-1'
                    }
                  >
                    {children}
                  </main>
                  {!isMaintenance && <Footer />}
                  <Toaster />
                </CurrencyProvider>
              </NextIntlClientProvider>
            </ThemeProvider>
          </CartProvider>
        </ReduxProvider>
      </body>
    </html>
  )
}
