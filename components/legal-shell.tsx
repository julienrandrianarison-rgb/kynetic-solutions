import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { ContactFooter } from '@/components/contact-footer'

/** Coque des pages ajoutées (légal, 404) : même en-tête et même pied de page que le reste du site. */
export function LegalShell({
  title,
  intro,
  updated,
  children,
}: {
  title: string
  intro?: string
  updated?: string
  children: React.ReactNode
}) {
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        <section className="relative isolate overflow-hidden bg-[#0b0a1a] text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_20%_40%,black_10%,transparent_65%)]"
          />
          <div className="container-wide pb-14 pt-32 lg:pb-20 lg:pt-40">
            <nav aria-label="Fil d'Ariane">
              <ol className="flex items-center gap-1.5 text-sm text-white/70">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Accueil
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="size-3.5" />
                </li>
                <li aria-current="page" className="font-medium text-white">
                  {title}
                </li>
              </ol>
            </nav>
            <h1 className="mt-8 max-w-4xl text-balance font-serif text-5xl leading-[0.98] tracking-tight sm:text-6xl">{title}</h1>
            {intro && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/75">{intro}</p>}
            {updated && <p className="mt-4 text-sm text-white/60">Dernière mise à jour : {updated}</p>}
          </div>
        </section>

        <div className="container-wide py-14 lg:py-20">
          <div className="flex max-w-3xl flex-col gap-10 leading-relaxed [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:text-lg [&_h3]:font-medium [&_li]:text-muted-foreground [&_p]:text-muted-foreground [&_strong]:text-foreground [&_ul]:mt-3 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5">
            {children}
          </div>
        </div>
      </main>
      <ContactFooter />
    </>
  )
}
