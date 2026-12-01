import type { Metadata } from 'next'
import { LegalShell } from '@/components/legal-shell'
import { legalInfo as l } from '@/lib/legal-info'

export const metadata: Metadata = {
  title: 'Conditions générales | Kynetic Solutions',
  description: 'Conditions générales de prestation de Kynetic Solutions : conseil IA, automatisation, agents, données, développement, formation et maintenance.',
  alternates: { canonical: '/conditions-generales' },
}

export default function ConditionsGenerales() {
  return (
    <LegalShell
      title="Conditions générales"
      updated={l.updated}
      intro="Elles encadrent l’utilisation du site et nos prestations d’intelligence artificielle. Chaque projet est précisé par un devis écrit."
    >
      <section>
        <h2>1. Objet</h2>
        <p>
          {l.brand} propose du conseil et de la stratégie IA, de l’automatisation des processus, des agents et assistants, des travaux sur les données, du développement logiciel, de la création de contenu et de documents,
          de la formation et la maintenance de solutions IA. Ces conditions s’appliquent à toute commande, sauf accord écrit contraire.
        </p>
      </section>
      <section>
        <h2>2. Devis et prix</h2>
        <p>
          Les tarifs du catalogue sont indicatifs, exprimés en euros hors taxes, et ajustés après échange selon la taille de votre structure, vos données et votre niveau d’exigence. Le devis écrit précise le périmètre,
          les livrables, le calendrier, le prix et sa durée de validité. Le contrat est formé à l’acceptation écrite du devis. Toute demande hors périmètre fait l’objet d’un avenant chiffré.
        </p>
      </section>
      <section>
        <h2>3. Paiement</h2>
        <p>
          Un acompte peut être demandé au lancement ; le solde est payable aux échéances du devis. Les abonnements (maintenance, studio de contenu) sont facturés à période régulière. Les frais d’usage de services tiers
          (API de modèles, hébergement, licences) sont précisés dans le devis et peuvent varier avec la consommation réelle.
        </p>
      </section>
      <section>
        <h2>4. Nature des solutions d’IA</h2>
        <p>
          Les systèmes d’IA peuvent produire des réponses inexactes ou incomplètes. Nous en documentons les limites et recommandons une validation humaine pour les décisions importantes. Le client reste responsable de l’usage
          qu’il fait des résultats et du respect des règles propres à son secteur. Les gains annoncés dans nos exemples de réalisations sont donnés à titre d’illustration et ne constituent pas un engagement de résultat.
        </p>
      </section>
      <section>
        <h2>5. Obligations du client</h2>
        <ul>
          <li>Fournir à temps les accès, données et interlocuteurs nécessaires.</li>
          <li>Disposer des droits sur les données et contenus qu’il nous confie, et informer les personnes concernées lorsque c’est requis.</li>
          <li>Valider les livrables dans un délai raisonnable ; sans retour sous 10 jours, ils sont réputés acceptés.</li>
        </ul>
      </section>
      <section>
        <h2>6. Propriété intellectuelle</h2>
        <p>
          Les livrables spécifiquement développés pour le client lui sont cédés ou concédés selon les termes du devis, après paiement intégral. Nous conservons nos outils, méthodes et composants réutilisables préexistants.
          Les composants open source et les services tiers restent soumis à leurs licences.
        </p>
      </section>
      <section>
        <h2>7. Confidentialité et données</h2>
        <p>
          Chaque partie garde confidentielles les informations échangées. Le traitement des données personnelles est décrit dans la <a href="/confidentialite">politique de confidentialité</a> ; un accord de traitement
          des données est signé sur demande.
        </p>
      </section>
      <section>
        <h2>8. Responsabilité</h2>
        <p>
          Nous sommes tenus d’une obligation de moyens. Notre responsabilité est limitée aux dommages directs et plafonnée au montant payé pour la prestation concernée ; elle exclut les pertes indirectes et les
          défaillances de services tiers (fournisseurs de modèles, hébergeurs, opérateurs).
        </p>
      </section>
      <section>
        <h2>9. Durée et résiliation</h2>
        <p>
          Les contrats récurrents se renouvellent selon la durée prévue au devis et se résilient par écrit avec le préavis indiqué. En cas de manquement grave non corrigé sous 15 jours après mise en demeure,
          l’autre partie peut y mettre fin. Les prestations réalisées restent dues.
        </p>
      </section>
      <section>
        <h2>10. Droit applicable et litiges</h2>
        <p>
          Les parties recherchent d’abord une solution amiable (<a href={`mailto:${l.email}`}>{l.email}</a>). À défaut, le litige est porté devant les tribunaux compétents selon le droit applicable désigné au devis.
        </p>
      </section>
    </LegalShell>
  )
}
