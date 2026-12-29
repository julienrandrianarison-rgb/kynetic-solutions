import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { Careers } from "@/components/careers"

export const metadata: Metadata = {
  title: "Nous rejoindre | Kynetic Solutions",
  description: "Rejoignez Kynetic Solutions : offres d'emploi et d'alternance en IA, data et développement.",
}

export default function CareersPage() {
  return (
    <PageShell
      title="Nous rejoindre"
      hero={{
        heading: "Venez construire des systèmes qui servent vraiment.",
        description:
          "Ingénieurs, data scientists, développeurs ou alternants : rejoignez une équipe passionnée qui livre des projets IA concrets pour des clients exigeants.",
      }}
    >
      <Careers />
    </PageShell>
  )
}
