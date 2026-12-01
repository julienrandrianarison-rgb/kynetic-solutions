import type { Metadata } from 'next'
import { LegalShell } from '@/components/legal-shell'
import { CookieSettingsButton } from '@/components/cookie-consent'
import { legalInfo as l } from '@/lib/legal-info'

export const metadata: Metadata = {
  title: 'Cookies | Kynetic Solutions',
  description: 'Les cookies et traceurs utilisés par le site Kynetic Solutions, et comment gérer votre consentement.',
  alternates: { canonical: '/cookies' },
}

export default function Cookies() {
  return (
    <LegalShell
      title="Cookies et traceurs"
      updated={l.updated}
      intro="Le site fonctionne sans cookie publicitaire. Vous choisissez si la mesure d’audience anonyme est activée."
    >
      <section>
        <h2>Ce que nous utilisons</h2>
        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
            <thead className="bg-muted text-foreground">
              <tr>
                <th className="p-3 font-medium">Nom</th>
                <th className="p-3 font-medium">Finalité</th>
                <th className="p-3 font-medium">Durée</th>
                <th className="p-3 font-medium">Consentement</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-t">
                <td className="p-3 font-mono">cookie-consent</td>
                <td className="p-3">Mémoriser votre choix sur les cookies</td>
                <td className="p-3">6 mois</td>
                <td className="p-3">Non requis (technique)</td>
              </tr>
              <tr className="border-t">
                <td className="p-3 font-mono">theme</td>
                <td className="p-3">Mémoriser votre thème clair ou sombre (stockage local)</td>
                <td className="p-3">Jusqu’à effacement</td>
                <td className="p-3">Non requis (préférence d’affichage)</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">Vercel Web Analytics</td>
                <td className="p-3">Mesure d’audience agrégée : pages vues, pays, appareil</td>
                <td className="p-3">Aucun cookie déposé</td>
                <td className="p-3">Oui : chargé seulement si vous acceptez</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4">Aucun cookie publicitaire, aucun suivi entre sites, aucun réseau social intégré.</p>
      </section>

      <section>
        <h2>Modifier votre choix</h2>
        <p>Vous pouvez accepter ou refuser à tout moment. Refuser n’a aucune conséquence sur l’accès au site.</p>
        <div className="mt-4">
          <CookieSettingsButton />
        </div>
      </section>

      <section>
        <h2>Paramétrer votre navigateur</h2>
        <p>Vous pouvez aussi bloquer ou supprimer les cookies depuis votre navigateur ; le bandeau réapparaîtra à votre prochaine visite.</p>
      </section>
    </LegalShell>
  )
}
