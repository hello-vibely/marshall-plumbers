import type { Metadata } from 'next'
import { Inter, DM_Sans } from 'next/font/google'
import { StickyPhoneCta } from '@/components/layout/StickyPhoneCta'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: "Marshall Plumbers — Auckland's Trusted Family Plumber | Point Chevalier",
  description: "Reliable plumbing services in Auckland. From emergency leaks to bathroom installations, Josh and his team have been looking after Auckland homes for years. Call 0274 806 262.",
  openGraph: {
    title: "Marshall Plumbers — Auckland's Trusted Family Plumber",
    description: "Reliable plumbing services in Auckland. From emergency leaks to bathroom installations. Call 0274 806 262.",
    type: 'website',
    locale: 'en_NZ',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-NZ" className={`${inter.variable} ${dmSans.variable}`}>
      <body>
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>
        {children}
        <StickyPhoneCta
          text="Call Josh — 0274 806 262"
        />
      </body>
    </html>
  )
}
