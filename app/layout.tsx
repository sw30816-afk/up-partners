import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { KakaoFloatingButton } from '@/components/site/kakao-button'
import { JsonLd } from '@/components/site/json-ld'
import { MetaPixel } from '@/components/site/meta-pixel'
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, organizationSchema, websiteSchema } from '@/lib/schema'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `사업자 맞춤 정책자금 · 성장 컨설팅 | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  generator: 'v0.app',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: '/',
    siteName: SITE_NAME,
    title: `사업자 맞춤 정책자금 · 성장 컨설팅 | ${SITE_NAME}`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '업파트너스 정책자금 컨설팅',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `사업자 맞춤 정책자금 · 성장 컨설팅 | ${SITE_NAME}`,
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
  },
  category: 'business',
    verification: {
      google: 'v0eH-nC4Ja6ZR36uf4yhOjmUQyiTon6GTLtPCRpM1TI',
    other: {
      'naver-site-verification': 'f06d462755ef4afaea307845b9cdf2a9bbb4b5ea',
    },
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#14243A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className="bg-background">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
      </head>
      <body className="antialiased">
        <MetaPixel />
        {children}
        <KakaoFloatingButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
