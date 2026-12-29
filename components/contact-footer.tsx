import { KyneticLogo } from "@/components/kynetic-logo"
import Link from "next/link"
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react"
import { legalLinks } from "@/lib/legal-info"

const contacts = [
  {
    href: "mailto:contact@kynetic-solutions.ovh?subject=Demande%20de%20devis%20IA",
    icon: Mail,
    label: "E-mail",
    value: "contact@kynetic-solutions.ovh",
  },
  {
    href: "mailto:contact@kynetic-solutions.ovh?subject=Planifier%20un%20appel%20d%C3%A9couverte",
    icon: MessageCircle,
    label: "Visio · WhatsApp · Teams",
    value: "Planifier un appel découverte",
  },
]

export function ContactFooter() {
  return (
    <footer id="contact" className="relative isolate overflow-hidden bg-[#0F1A2E] text-white">

      <div className="container-wide flex min-h-[85svh] flex-col justify-center py-24">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 className="mt-4 text-balance font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Quelle tâche aimeriez-vous ne plus jamais refaire ?
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/75">
              Décrivez-la-nous. Nous vous dirons si elle peut être automatisée, et aussi quand cela n’en vaut pas la peine. Les tarifs sont ajustés après échange.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {contacts.map((contact) => (
              <a
                key={contact.value}
                href={contact.href}
                className="group flex items-center justify-between rounded-3xl bg-white/10 px-6 py-5 ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-white hover:text-[#0F1A2E]"
              >
                <span className="flex items-center gap-4">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-white/15 group-hover:bg-[#0F1A2E]/10">
                    <contact.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs opacity-70">{contact.label}</span>
                    <span className="text-lg font-medium">{contact.value}</span>
                  </span>
                </span>
                <ArrowUpRight
                  className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-wide flex flex-col gap-2 py-6 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2.5">
            <KyneticLogo className="size-6" />
            {"© 2026 Kynetic Solutions · kynetic-solutions.ovh"}
          </p>
          <p>Tarifs indicatifs hors taxes, exprimés en euros (€).</p>
        </div>
        <div className="container-wide pb-6 text-sm text-white/70">
          <nav aria-label="Informations légales">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
