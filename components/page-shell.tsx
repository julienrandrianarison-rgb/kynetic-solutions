import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { ContactFooter } from "@/components/contact-footer"

type PageHero = {
  heading: React.ReactNode
  description: string
  stats?: { value: string; label: string }[]
}

export function PageShell({
  title,
  hero,
  children,
}: {
  title: string
  hero: PageHero
  children: React.ReactNode
}) {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#1F33C7] text-white">
          <div className="container-wide pb-16 pt-32 lg:pb-24 lg:pt-40">
            <nav aria-label="Fil d'Ariane">
              <ol className="flex items-center gap-1.5 text-sm text-white/60">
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

            <h1 className="mt-6 max-w-4xl text-balance font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              {hero.heading}
            </h1>

            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/70">{hero.description}</p>

            {hero.stats && (
              <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/10 pt-8">
                {hero.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <dt className="order-2 text-sm text-white/60">{stat.label}</dt>
                    <dd className="order-1 font-serif text-4xl tracking-tight">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
        {children}
      </main>
      <ContactFooter />
    </>
  )
}
