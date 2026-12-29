import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Figtree } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { CookieConsent, ConsentAnalytics } from '@/components/cookie-consent'
import './globals.css'

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage' })
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' })

export const metadata: Metadata = {
  title: 'Automatisation et IA | Kynetic Solutions',
  description:
    "Conseil, automatisation, agents IA, données, développement, formation et maintenance : l'ensemble des services IA de Kynetic Solutions, ESN au service des entreprises à l'international.",
  metadataBase: new URL('https://kynetic-solutions.ovh'),
  alternates: { canonical: '/' },
  applicationName: 'Kynetic Solutions',
  openGraph: {
    type: 'website',
    siteName: 'Kynetic Solutions',
    locale: 'fr_FR',
    url: '/',
    title: 'Automatisation et IA | Kynetic Solutions',
    description:
      'Conseil, automatisation, agents IA, données, développement, formation et maintenance : tous les services IA de Kynetic Solutions.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Automatisation et IA | Kynetic Solutions',
    description: "Relances, saisie, sauvegardes : confiez les tâches répétitives à des automatisations.",
  },
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1f33c7' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1322' },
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
      className={`${bricolage.variable} ${figtree.variable}`}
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
