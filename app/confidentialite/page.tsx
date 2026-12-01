import type { Metadata } from 'next'
import { LegalShell } from '@/components/legal-shell'
import { legalInfo as l } from '@/lib/legal-info'

export const metadata: Metadata = {
  title: 'Politique de confidentialité | Kynetic Solutions',
  description:
    'Comment Kynetic Solutions protège vos données dans ses projets d’intelligence artificielle : documents, bases de données, agents IA, automatisation et candidatures.',
  alternates: { canonical: '/confidentialite' },
}

export default function Confidentialite() {
  return (
    <LegalShell
      title="Politique de confidentialité"
      updated={l.updated}
      intro="Nos projets IA manipulent souvent des données sensibles. Voici ce que nous collectons, ce que nous faisons de vos données et comment nous les protégeons."
    >
      <section>
        <h2>1. Qui est responsable ?</h2>
        <p>
          {l.companyName || l.brand}{l.address ? `, ${l.address}` : ''}. Contact pour toute question sur vos données : <a href={`mailto:${l.email}`}>{l.email}</a>.
        </p>
      </section>

      <section>
        <h2>2. Données collectées sur ce site</h2>
        <ul>
          <li>
            <strong>Demandes de devis et appels découverte :</strong> le site ne contient pas de formulaire. Les boutons ouvrent votre messagerie : nous recevons uniquement ce que vous écrivez (nom, société,
            coordonnées, description du besoin).
          </li>
          <li>
            <strong>Candidatures :</strong> les offres de la page « Nous rejoindre » vous renvoient vers votre messagerie. Nous recevons votre e-mail, votre CV et les informations que vous joignez.
          </li>
          <li>
            <strong>Mesure d’audience (uniquement si vous acceptez) :</strong> pages vues, type d’appareil, pays, origine de la visite, de façon agrégée et sans publicité.
          </li>
          <li>
            <strong>Préférences :</strong> votre choix sur les cookies (6 mois) et votre thème clair ou sombre sont mémorisés sur votre appareil.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Pourquoi et sur quelle base ?</h2>
        <ul>
          <li>Répondre à vos demandes et préparer un devis (mesures précontractuelles).</li>
          <li>Réaliser les prestations commandées et assurer la facturation (contrat, obligations légales).</li>
          <li>Étudier les candidatures reçues (mesures précontractuelles, puis votre accord pour un éventuel vivier).</li>
          <li>Mesurer la fréquentation du site (votre consentement).</li>
          <li>Sécuriser le site et nos échanges (intérêt légitime).</li>
        </ul>
      </section>

      <section>
        <h2>4. Vos projets d’intelligence artificielle</h2>
        <p>
          Chatbots, assistants sur vos documents, traitement d’e-mails ou de factures, transcription d’appels, bases de connaissances (RAG), prédiction : ces projets traitent des données de vos
          clients, collaborateurs ou fournisseurs. <strong>Vous restez responsable de ces données ; nous agissons pour votre compte</strong>, sur vos instructions écrites. Nos engagements :
        </p>
        <ul>
          <li>
            <strong>Minimisation :</strong> nous ne traitons que les données nécessaires au cas d’usage, et proposons l’anonymisation ou la pseudonymisation avant tout envoi vers un modèle.
          </li>
          <li>
            <strong>Pas d’entraînement sans accord :</strong> vos données ne servent jamais à entraîner ou améliorer un modèle d’IA destiné à d’autres clients, ni à nos propres produits, sans votre accord écrit.
          </li>
          <li>
            <strong>Choix du fournisseur de modèle :</strong> si un service d’IA tiers (API de modèle de langage, transcription, OCR) est utilisé, il est identifié dans le devis, avec sa localisation de traitement.
            Pour les données sensibles, nous proposons un hébergement local ou privé du modèle.
          </li>
          <li>
            <strong>Supervision humaine :</strong> nous documentons les limites de chaque solution (erreurs possibles) et prévoyons une validation humaine pour les décisions importantes.
          </li>
          <li>
            <strong>Accès restreints :</strong> comptes nominatifs, droits limités, journalisation, confidentialité contractuelle de l’équipe ; accord de traitement des données signé sur demande.
          </li>
          <li>
            <strong>Fin de mission :</strong> restitution ou suppression des données, jeux d’essai et accès, avec confirmation écrite.
          </li>
          <li>
            <strong>Incident :</strong> information sans délai en cas de violation de données vous concernant.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Qui reçoit vos données ?</h2>
        <p>
          L’équipe de {l.brand} et, pour certains projets, des sous-traitants techniques liés par une obligation de confidentialité. Le site s’appuie sur Vercel (hébergement et mesure d’audience si vous
          l’acceptez). Ces prestataires peuvent se situer hors de votre pays, notamment aux États-Unis ; nous veillons à des garanties contractuelles appropriées (clauses contractuelles types ou équivalent).
          Nous ne vendons ni ne louons vos données.
        </p>
      </section>

      <section>
        <h2>6. Durée de conservation</h2>
        <ul>
          <li>Demandes sans suite : 3 ans maximum après le dernier échange.</li>
          <li>Données clients : durée du contrat puis durées légales (comptabilité, facturation).</li>
          <li>Candidatures non retenues : 2 ans maximum, sauf demande de suppression plus tôt.</li>
          <li>Préférence cookies : 6 mois.</li>
        </ul>
      </section>

      <section>
        <h2>7. Vos droits</h2>
        <p>
          Vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou la portabilité de vos données, vous opposer à un traitement et retirer votre consentement à tout moment, en écrivant à{' '}
          <a href={`mailto:${l.email}`}>{l.email}</a>. Nous répondons sous 30 jours. Si vous êtes dans l’Union européenne, le RGPD s’applique et vous pouvez saisir votre autorité de protection des données ;
          à Madagascar, vous pouvez saisir la Commission malagasy de l’informatique et des libertés (CMIL).
        </p>
      </section>

      <section>
        <h2>8. Cookies et modifications</h2>
        <p>
          Voir la page <a href="/cookies">Cookies</a>. Cette politique peut évoluer : la date de mise à jour figure en haut de page.
        </p>
      </section>
    </LegalShell>
  )
}
