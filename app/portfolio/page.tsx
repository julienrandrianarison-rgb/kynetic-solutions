import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { Portfolio } from "@/components/portfolio"

export const metadata: Metadata = {
  title: "Portfolio | Kynetic Solutions",
  description: "Relances de factures, sauvegardes Odoo, prospection B2B : les réalisations de Kynetic Solutions.",
}

export default function PortfolioPage() {
  return (
    <PageShell
      title="Portfolio"
      hero={{
        heading: "Du travail concret, qui tourne pendant que vous faites autre chose.",
        description: "Relances, sauvegardes, prospection, prévisions : voici ce que chaque système fait pour vous.",
        stats: [
          { value: "4", label: "niveaux de relance des impayés" },
          { value: "30 jours", label: "avant la purge des sauvegardes" },
          { value: "1 réponse", label: "suffit à arrêter les messages" },
        ],
      }}
    >
      <Portfolio />
    </PageShell>
  )
}
