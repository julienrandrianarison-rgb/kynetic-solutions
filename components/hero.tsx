import { categories, totalServices } from "@/lib/catalog-data"

const stats = [
  { value: String(categories.length), label: "domaines d'expertise" },
  { value: String(totalServices), label: "services proposés" },
  { value: "En euros", label: "des tarifs indicatifs affichés" },
]

const journal = [
  ["02:00", "Sauvegarde Odoo contrôlée et mise à l’abri"],
  ["07:30", "Relance d’une facture échue envoyée"],
  ["09:12", "Le client répond : les relances s’arrêtent"],
  ["09:13", "La conversation passe à votre commercial"],
]

export function Hero() {
  return (
    <section className="bg-[#1F33C7] text-white">
      <div className="container-wide grid items-center gap-14 pb-14 pt-32 lg:grid-cols-[1.15fr_1fr] lg:pt-40">
        <div>
          <h1 className="text-balance font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            Vos équipes ont mieux à faire que recopier, relancer et vérifier.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/85">
            Nous confions ces tâches à des automatisations et à l’IA. Vous démarrez petit, vous mesurez, puis vous
            décidez de la suite.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#services" className="inline-flex h-12 items-center rounded bg-[#FFD23F] px-7 font-semibold text-[#0F1A2E] hover:bg-white">
              Voir nos services
            </a>
            <a href="#contact" className="inline-flex h-12 items-center rounded border-2 border-white px-7 font-semibold hover:bg-white hover:text-[#0F1A2E]">
              Parler à un consultant
            </a>
          </div>
        </div>
        <div className="rounded bg-white p-7 text-[#0F1A2E]">
          <h2 className="pb-4 font-semibold">Exemple d’une matinée sans saisie</h2>
          <ol>
            {journal.map(([time, text]) => (
              <li key={time} className="flex gap-5 border-t border-[#C8CFD6] py-4">
                <span className="font-semibold tabular-nums text-[#1F33C7]">{time}</span>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <dl className="container-wide grid gap-6 border-t border-white/30 py-8 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="text-white/80">{stat.label}</dt>
            <dd className="font-serif text-4xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
