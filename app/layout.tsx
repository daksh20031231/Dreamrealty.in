import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  metadataBase: new URL('https://dreamrealty.in'),
  title: {
    default: 'Dream Realty | Real Estate Consultants in Bengaluru',
    template: '%s | Dream Realty',
  },
  description:
    'Dream Realty helps Bengaluru owners and tenants with rentals, property management, painting, deep cleaning, agreements, and move-in support. Buyers and sellers can get property marketing, interiors, consultation, Khata, mutation, and BESCOM transfer assistance.',
  applicationName: 'Dream Realty',
  keywords: [
    'Dream Realty',
    'Dreamrealty.in',
    'real estate consultant Bengaluru',
    'property rentals Bengaluru',
    'buy property Bengaluru',
    'sell property Bengaluru',
    'property management Bengaluru',
    'Kanakapura Road properties',
    'Bannerghatta Road properties',
    'Provident Park Square',
    'Prestige Falcon City',
  ],
  authors: [{ name: 'Dream Realty' }],
  creator: 'Dream Realty',
  publisher: 'Dream Realty',
  generator: 'Daksh Sharma',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      {
        url: '/dream-realty-icon.png',
        type: 'image/png',
        sizes: '360x360',
      },
    ],
    apple: [
      {
        url: '/dream-realty-icon.png',
        type: 'image/png',
        sizes: '360x360',
      },
    ],
  },
  openGraph: {
    title: 'Dream Realty | Real Estate Consultants in Bengaluru',
    description:
      'Rental services for Bengaluru owners and tenants, plus buyer and seller support for property marketing, interiors, consultation, Khata, mutation, and BESCOM transfers.',
    url: '/',
    siteName: 'Dream Realty',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/Hero_section_images/Provident Park Square.jpg',
        width: 1200,
        height: 630,
        alt: 'Dream Realty Bengaluru property showcase',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dream Realty | Real Estate Consultants in Bengaluru',
    description:
      'Bengaluru rental, property management, painting, cleaning, buyer and seller, Khata, mutation, and BESCOM support from Dream Realty.',
    images: ['/Hero_section_images/Provident Park Square.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'real estate',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: `window.chtlConfig = { chatbotId: "7518683262" }`}} />
        <Script
          id="chtl-script"
          data-id="7518683262"
          src="https://chatling.ai/js/embed.js"
          strategy="lazyOnload"
        />
      </head>
      <body className={`${geist.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
