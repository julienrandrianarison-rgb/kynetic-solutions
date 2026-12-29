const projects = [
  {
    sector: "Factures impayées",
    title: "Vos relances partent, même les jours chargés",
    text: "Chaque jour, les factures échues sont repérées dans Odoo et relancées selon 4 niveaux, sans doublon. Votre suivi reste à jour.",
    tags: ["n8n", "Odoo", "JavaScript", "SMTP", "API REST"],
  },
  {
    sector: "Sauvegarde Odoo",
    title: "Une copie contrôlée chaque nuit, loin de vos serveurs",
    text: "La taille est comparée aux archives précédentes avant l’envoi SFTP. Les fichiers de plus de 30 jours sont purgés, avec une rétention mensuelle et des alertes par e-mail.",
    tags: ["n8n", "Odoo", "SFTP", "JavaScript", "SMTP"],
  },
  {
    sector: "Fichiers de prospection",
    title: "Vos commerciaux vendent au lieu de chercher",
    text: "Ciblage par secteur et par zone, sources tracées, contacts sensibles ou opposés filtrés : un fichier exploitable, encadré par le RGPD.",
    tags: ["Python", "Selenium", "BeautifulSoup", "PostgreSQL", "Supabase"],
  },
  {
    sector: "Relation client",
    title: "Des relances qui savent s’arrêter",
    text: "Des messages adaptés au métier, envoyés aux heures ouvrées, avec désabonnement simple. Dès qu’un prospect répond, un commercial prend le relais.",
    tags: ["n8n", "LLM", "SMTP", "Webhook", "CRM"],
  },
  {
    sector: "ERP et prévisions",
    title: "Vos achats s’appuient sur la demande à venir",
    text: "Un modèle de prévision branché sur l’ERP alimente un tableau de bord partagé avec les équipes achats. Tout le monde décide à partir des mêmes chiffres.",
    tags: ["ERP", "Data", "Machine learning", "BI"],
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="py-24">
      <div className="container-wide">
        <h2 id="portfolio-title" className="text-balance font-serif text-4xl leading-[1.05] sm:text-6xl">
          Cinq problèmes, cinq systèmes
        </h2>
        <ul className="mt-14 grid gap-12 lg:grid-cols-2">
          {projects.map((project) => (
            <li key={project.title}>
              <article className="flex h-full flex-col border-t-4 border-foreground pt-6">
                <p className="font-semibold text-primary">{project.sector}</p>
                <h3 className="mt-2 text-balance font-serif text-3xl">{project.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{project.text}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Technologies">
                  {project.tags.map((tag) => (
                    <li key={tag} className="rounded border px-3 py-1 text-sm text-muted-foreground">
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
