import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Great_Vibes, Jost } from 'next/font/google'
import { HER_NAME, YOUR_NAME } from '@/lib/config'
import './globals.css'

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
})
const script = Great_Vibes({ subsets: ['latin'], weight: '400', variable: '--font-script' })
const body = Jost({ subsets: ['latin'], variable: '--font-body' })

export const metadata: Metadata = {
  title: `Happy Birthday, ${HER_NAME} ❤️`,
  description: `A little world made just for ${HER_NAME}, with endless love from ${YOUR_NAME}.`,
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: '#F8DDE3',
  colorScheme: 'light',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${script.variable} ${body.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
