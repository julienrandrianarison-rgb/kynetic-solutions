/**
 * Informations légales de l'éditeur : à compléter UNE SEULE FOIS ici.
 * Toute valeur laissée vide est automatiquement masquée sur les pages légales.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://kynetic-solutions.ovh'

export const legalInfo = {
  brand: 'Kynetic Solutions',
  email: 'contact@kynetic-solutions.ovh',
  companyName: '', // Raison sociale complète
  legalForm: '', // ex. SARL, SAS, entreprise individuelle
  capital: '',
  nif: '', // Numéro d'identification fiscale
  stat: '', // Numéro statistique
  rcs: '', // Registre du commerce
  address: '', // Adresse du siège
  director: '', // Directeur de la publication
  host: '', // Nom de l'hébergeur
  hostAddress: '', // Adresse de l'hébergeur
  updated: 'décembre 2026',
}

export const legalLinks = [
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/confidentialite', label: 'Politique de confidentialité' },
  { href: '/conditions-generales', label: 'Conditions générales' },
  { href: '/cookies', label: 'Cookies' },
]
