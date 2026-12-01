# Checklist de mise en conformité : Kynetic Solutions (services IA)

Légende : ✅ déjà conforme · ➕ ajouté · 🔧 à faire de votre côté

| # | Point | Statut | Détail |
|---|---|---|---|
| 1 | Conditions générales | ➕ | Page `/conditions-generales` : devis, limites des systèmes d’IA, propriété des livrables, responsabilité. |
| 2 | Clés secrètes hors du front-end | ✅ | Aucune clé ni variable d’environnement dans le code. Rappel : si vous ajoutez un jour un appel à une API d’IA, il doit passer par un route handler serveur. |
| 3 | Forcer le HTTPS | ➕ | `proxy.ts` (redirection 301 en production) + HSTS et autres en-têtes de sécurité. |
| 4 | Bandeau de consentement aux cookies | ➕ | Bandeau « Tout refuser / Tout accepter » ; audience Vercel conditionnée au consentement ; page `/cookies` (mentionne aussi le thème clair/sombre). |
| 5 | Titres et descriptions meta | ✅ ➕ | Titres/descriptions de chaque page déjà présents ; ajout du canonical, Open Graph, Twitter. |
| 6 | Image d’aperçu réseaux sociaux | ➕ | `opengraph-image.png` et `twitter-image.png` 1200×630. |
| 7 | Favicon | ✅ ➕ | Icônes existantes conservées ; ajout de `favicon.ico`. |
| 8 | Sitemap et robots.txt | ➕ | `/sitemap.xml` (8 pages) et `/robots.txt`. |
| 9 | Texte alternatif des images | ✅ | Audit : toutes les images ont un `alt` (images de fond des bandeaux en `alt=""`, décoratives). |
| 10 | Compresser les images | ➕ | 8 images PNG de 1,1 à 1,8 Mo ramenées à 0,4 à 0,8 Mo (mêmes noms). Optimisation Next.js activée (AVIF/WebP). |
| 11 | Vitesse de chargement | ➕ | Images optimisées ; audience chargée seulement après accord. (Lighthouse non mesuré ici.) `kynetic-logo.png` (0,7 Mo) paraît inutilisé : à supprimer si c’est le cas. |
| 12 | Contraste des couleurs | ✅ | Texte/fond 17,4:1, texte discret/fond 5,8:1, bouton 6,2:1 (WCAG AA : 4,5:1). Thème sombre contrôlé par les valeurs de jetons : texte discret ~8:1. |
| 13 | Adapté au mobile | ✅ | Viewport, menu mobile, grilles responsives déjà en place. |
| 14 | Page 404 personnalisée | ➕ | `app/not-found.tsx` avec en-tête et pied de page du site, `noindex`. |
| 15 | Liens cassés | ✅ | Audit automatique : aucun. |
| 16 | Validation des formulaires | ✅ | Pas de formulaire : contacts par `mailto:` ; le champ de recherche du catalogue est un filtre local. |
| 17 | Protection anti-spam | ✅ | Sans objet (aucun formulaire ni serveur). |
| 18 | Mesure d’audience | ✅ ➕ | Vercel Analytics déjà installé, désormais conditionné au consentement. |
| 19 | Un seul appel à l’action clair | 🔧 | Non modifié (consigne). L’accueil propose « Découvrir nos services » **et** « Parler à un consultant », plus « Demander un devis » dans l’en-tête. Recommandation : un seul bouton principal vers le devis. |

## Fichiers existants modifiés (changements minimes, aucune donnée ni structure de page changée)

- `app/layout.tsx` : bandeau cookies, audience conditionnelle, métadonnées sociales et canonical.
- `components/contact-footer.tsx` : ligne de liens légaux ajoutée sous la barre du bas.
- `next.config.mjs` : en-têtes de sécurité, optimisation des images.
- `public/images/*.png` : recompressés, mêmes noms.

## Nouveaux fichiers et pages

- `app/mentions-legales`, `app/confidentialite`, `app/conditions-generales`, `app/cookies`
- `app/not-found.tsx`, `app/sitemap.ts`, `app/robots.ts`
- `components/legal-shell.tsx`, `components/cookie-consent.tsx`
- `lib/legal-info.ts`, `proxy.ts`
- `app/opengraph-image.png`, `app/twitter-image.png`, `app/favicon.ico`

## À faire de votre côté

- Renseigner `lib/legal-info.ts` (raison sociale, NIF/STAT ou équivalent, adresse, directeur, hébergeur).
- **Vérifier le domaine** (`kynetic-solutions.ovh`, déjà utilisé dans `metadataBase`).
- Les chiffres du portfolio (« 40+ projets », « -60 % ») sont des promesses : gardez des preuves à fournir en cas de demande.
- Relire les pages légales avec un juriste (textes adaptés à vos services IA mais génériques sur le plan juridique).
