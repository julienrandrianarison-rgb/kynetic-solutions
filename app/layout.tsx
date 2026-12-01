import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { CookieConsent, ConsentAnalytics } from '@/components/cookie-consent'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})

export const metadata: Metadata = {
  title: 'Services IA | Kynetic Solutions',
  description:
    "Conseil, automatisation, agents IA, données, développement, formation et maintenance : l'ensemble des services IA de Kynetic Solutions, ESN au service des entreprises à l'international.",
  generator: 'v0.app',
  metadataBase: new URL('https://kynetic-solutions.ovh'),
  alternates: { canonical: '/' },
  applicationName: 'Kynetic Solutions',
  openGraph: {
    type: 'website',
    siteName: 'Kynetic Solutions',
    locale: 'fr_FR',
    url: '/',
    title: 'Services IA | Kynetic Solutions',
    description:
      'Conseil, automatisation, agents IA, données, développement, formation et maintenance : tous les services IA de Kynetic Solutions.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services IA | Kynetic Solutions',
    description: "L'IA qui met votre entreprise en mouvement : conseil, automatisation, agents, données et formation.",
  },
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f8fd' },
    { media: '(prefers-color-scheme: dark)', color: '#0e0c1f' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}
    >
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <CookieConsent />
        <ConsentAnalytics />
      </body>
    </html>
  )
}
