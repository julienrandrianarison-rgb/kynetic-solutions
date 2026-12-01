import type { Metadata } from 'next'
import { LegalShell } from '@/components/legal-shell'
import { legalInfo as l } from '@/lib/legal-info'

export const metadata: Metadata = {
  title: 'Mentions légales | Kynetic Solutions',
  description: 'Éditeur, hébergeur et informations légales du site Kynetic Solutions, ESN spécialisée en intelligence artificielle.',
  alternates: { canonical: '/mentions-legales' },
}

export default function MentionsLegales() {
  const rows: [string, string][] = [
    ['Raison sociale', l.companyName || l.brand],
    ['Forme juridique', l.legalForm],
    ['Capital', l.capital],
    ['NIF', l.nif],
    ['STAT', l.stat],
    ['Registre du commerce', l.rcs],
    ['Siège', l.address],
    ['Directeur de la publication', l.director],
    ['E-mail', l.email],
  ]
  return (
    <LegalShell title="Mentions légales" updated={l.updated} intro="Informations sur l’éditeur du site et sur son hébergement.">
      <section>
        <h2>Éditeur du site</h2>
        <ul className="!list-none !pl-0">
          {rows.filter(([, v]) => v).map(([k, v]) => (
            <li key={k}>
              <strong>{k} :</strong> {v}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Hébergement</h2>
        <p>
          {l.host
            ? `Le site est hébergé par ${l.host}${l.hostAddress ? `, ${l.hostAddress}` : ''}.`
            : 'Les informations sur l’hébergeur du site sont communiquées sur simple demande par e-mail.'}
        </p>
      </section>
      <section>
        <h2>Propriété intellectuelle</h2>
        <p>
          Les textes, visuels, logos et l’ensemble des éléments du site sont la propriété de {l.brand} ou utilisés avec l’autorisation de leurs titulaires. Toute reproduction sans accord écrit
          préalable est interdite. Les marques et outils cités (n8n, PostgreSQL, WhatsApp, Teams, etc.) appartiennent à leurs propriétaires respectifs.
        </p>
      </section>
      <section>
        <h2>Responsabilité</h2>
        <p>
          Les informations du site, y compris les tarifs, délais et exemples de réalisations, sont indicatives. Seul un devis écrit accepté engage les parties. Les résultats chiffrés présentés
          dépendent du contexte de chaque projet et ne constituent pas une garantie de résultat. Le site peut renvoyer vers des services tiers dont nous ne maîtrisons pas le contenu.
        </p>
      </section>
      <section>
        <h2>Données personnelles et cookies</h2>
        <p>
          Voir la <a href="/confidentialite">politique de confidentialité</a> et la page <a href="/cookies">Cookies</a>.
        </p>
      </section>
      <section>
        <h2>Droit applicable</h2>
        <p>Le site est soumis au droit applicable à l’éditeur. En cas de litige, une solution amiable est recherchée en priorité avant toute action devant les tribunaux compétents.</p>
      </section>
    </LegalShell>
  )
}
