import type { Metadata } from 'next'
import './globals.css'

import Navbar from '@/components/Navbar/Navbar'
import { EB_Garamond, Inter } from 'next/font/google'

// Scholar theme fonts, exposed as CSS variables for globals.css
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const garamond = EB_Garamond({
  subsets: ['latin'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-eb-garamond',
})

const title = 'Namare Shakib Angkon | HCI and AI researcher'

const description =
  'HCI and AI researcher with a B.Sc. in CSE from United International University. Research in accessibility, computer vision, multimodal learning and code transformers, and open study guides for 13 courses.'

const url = process.env.NEXT_PUBLIC_SITE_URL

export const metadata: Metadata = {
  title,
  description,
  category: 'technology',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),
  alternates: {
    canonical: url,
  },
  openGraph: {
    title,
    description,
    url,
    siteName: 'Namare Shakib Angkon Portfolio',
    type: 'website',
  },
  twitter: {
    title,
    description,
    card: 'summary_large_image',
    creator: '@namare_shakib',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${garamond.variable}`}>
      <body className="font-sans bg-background text-foreground">
        <header>
          <Navbar />
        </header>
        {children}
      </body>
    </html>
  )
}
