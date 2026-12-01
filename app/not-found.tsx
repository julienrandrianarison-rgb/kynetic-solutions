import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Mail } from 'lucide-react'
import { LegalShell } from '@/components/legal-shell'
import { legalInfo } from '@/lib/legal-info'

export const metadata: Metadata = {
  title: 'Page introuvable | Kynetic Solutions',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <LegalShell
      title="Cette page n’existe pas."
      intro="Le lien est peut-être ancien ou l’adresse mal saisie. Retrouvez nos services IA depuis l’accueil, ou écrivez-nous."
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-medium !text-primary-foreground !no-underline transition-opacity hover:opacity-90"
        >
          Retour à l’accueil
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <a
          href={`mailto:${legalInfo.email}`}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border px-7 text-sm font-medium !text-foreground !no-underline transition-colors hover:bg-muted"
        >
          <Mail className="size-4" aria-hidden="true" />
          Nous écrire
        </a>
      </div>
    </LegalShell>
  )
}
