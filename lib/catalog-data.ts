export type Service = {
  code: string
  title: string
  description?: string
  deliverables?: string[]
  duration: string
  model: string
  price: string
  recurring?: string
}

export type Category = {
  id: string
  letter: string
  title: string
  shortTitle: string
  tagline: string
  services: Service[]
}

export const categories: Category[] = [
  {
    "id": "erp",
    "letter": "A",
    "title": "ERP (Odoo)",
    "shortTitle": "ERP",
    "tagline": "Ventes, achats, stock et facturation réunis au même endroit. Les licences et l’hébergement sont en supplément.",
    "services": [
      {
        "code": "A1",
        "title": "Diagnostic ERP",
        "description": "Nous étudions vos processus pour vous dire si un ERP vous est utile et par où commencer.",
        "deliverables": [
          "Description des processus actuels",
          "Modules recommandés",
          "Budget et planning estimés"
        ],
        "duration": "2 à 3 jours",
        "model": "Forfait",
        "price": "100 – 300 €"
      },
      {
        "code": "A2",
        "title": "Mise en place : ventes, facturation et stock",
        "description": "Vos équipes saisissent une seule fois, et chaque service voit la même information.",
        "deliverables": [
          "Paramétrage des modules",
          "Tests avec vos cas réels",
          "Mise en service"
        ],
        "duration": "15 à 30 jours",
        "model": "Forfait",
        "price": "750 – 3 000 €"
      },
      {
        "code": "A3",
        "title": "Reprise des données",
        "description": "Vos clients, produits et soldes sont nettoyés puis importés, pour démarrer sur une base saine.",
        "deliverables": [
          "Nettoyage des fichiers",
          "Import et contrôle des totaux"
        ],
        "duration": "5 à 10 jours",
        "model": "Forfait",
        "price": "250 – 1 000 €"
      },
      {
        "code": "A4",
        "title": "Module sur mesure",
        "description": "Quand le standard ne couvre pas un besoin précis, nous développons le complément.",
        "deliverables": [
          "Cahier des charges",
          "Module testé et documenté"
        ],
        "duration": "3 à 15 jours",
        "model": "Forfait",
        "price": "150 – 1 500 €"
      },
      {
        "code": "A5",
        "title": "Formation des utilisateurs",
        "description": "Chacun apprend les gestes de son poste sur vos propres données.",
        "deliverables": [
          "Sessions par métier",
          "Fiches pratiques"
        ],
        "duration": "2 jours",
        "model": "Forfait",
        "price": "100 – 200 €"
      },
      {
        "code": "A6",
        "title": "Support ERP",
        "description": "Une aide régulière pour les questions, les corrections et les petites évolutions.",
        "deliverables": [
          "1 à 3 jours d’intervention par mois"
        ],
        "duration": "Mensuel",
        "model": "Mensuel",
        "price": "50 – 300 €",
        "recurring": "/ mois"
      }
    ]
  },
  {
    "id": "conseil",
    "letter": "B",
    "title": "Conseil et stratégie IA",
    "shortTitle": "Conseil",
    "tagline": "Savoir où l’IA vous fait gagner du temps, et où elle ne sert à rien.",
    "services": [
      {
        "code": "B1",
        "title": "Audit de maturité IA et données",
        "description": "État des lieux des processus, des outils et des données de l'entreprise pour identifier où l'IA peut réellement faire gagner du temps ou de l'argent, et où elle n'a pas d'intérêt.",
        "deliverables": [
          "Cartographie des processus et des sources de données",
          "Matrice « effort / gain » des cas d'usage",
          "Rapport de 10 à 15 pages avec recommandations priorisées",
          "Restitution à la direction (1 h)"
        ],
        "duration": "1 à 3 jours",
        "model": "Forfait",
        "price": "50 – 300 €"
      },
      {
        "code": "B2",
        "title": "Atelier de découverte des cas d'usage",
        "description": "Atelier collectif avec la direction et les chefs de service pour faire émerger les cas d'usage concrets : réponses clients, devis, reporting, saisie, relances.",
        "deliverables": [
          "Atelier animé (demi-journée ou journée)",
          "Liste de 10 à 20 cas d'usage classés",
          "Plan d'action à 90 jours"
        ],
        "duration": "0,5 à 1 jour",
        "model": "Forfait",
        "price": "25 – 100 €"
      },
      {
        "code": "B3",
        "title": "Feuille de route IA sur 12 mois",
        "description": "Plan de transformation chiffré : chantiers, ordre, budget, ressources, indicateurs de réussite. Convient aux PME de 20 à 200 personnes, banques, cliniques, groupes.",
        "deliverables": [
          "Roadmap trimestrielle",
          "Budget et retour sur investissement estimé",
          "Indicateurs de suivi (KPI)",
          "Analyse des risques"
        ],
        "duration": "1 à 2 semaines",
        "model": "Forfait",
        "price": "250 – 1 000 €"
      },
      {
        "code": "B4",
        "title": "Charte d'usage de l'IA et gouvernance des données",
        "description": "Règles claires pour les employés : quels outils autorisés, quelles données ne jamais envoyer à un modèle externe, comment vérifier les résultats. Réduit le risque de fuite et d'erreurs.",
        "deliverables": [
          "Charte d'usage (français)",
          "Classification des données (publiques, internes, sensibles)",
          "Liste des outils autorisés",
          "Procédure de validation humaine"
        ],
        "duration": "3 à 5 jours",
        "model": "Forfait",
        "price": "150 – 500 €"
      },
      {
        "code": "B5",
        "title": "Étude de faisabilité et preuve de concept (POC)",
        "description": "Prototype fonctionnel sur un seul cas d'usage, avec les vraies données du client, pour valider le gain avant d'investir dans une solution complète.",
        "deliverables": [
          "Prototype fonctionnel",
          "Mesure de la qualité (taux de bonnes réponses)",
          "Estimation du coût d'exploitation mensuel",
          "Recommandation : poursuivre, corriger ou arrêter"
        ],
        "duration": "2 à 4 semaines",
        "model": "Forfait",
        "price": "500 – 2 000 €"
      }
    ]
  },
  {
    "id": "automatisation",
    "letter": "C",
    "title": "Automatisation intelligente des processus",
    "shortTitle": "Automatisation",
    "tagline": "Vos outils se parlent : e-mails, documents et données circulent sans ressaisie.",
    "services": [
      {
        "code": "C1",
        "title": "Workflow d'automatisation sur mesure (n8n)",
        "description": "Conception d'un scénario automatisé reliant plusieurs outils (formulaire, tableur, CRM, messagerie, base de données) avec étapes de décision et notification.",
        "deliverables": [
          "Workflow documenté et testé",
          "Gestion des erreurs et alertes",
          "Mode d'emploi d'une page",
          "1 mois de garantie"
        ],
        "duration": "2 à 7 jours",
        "model": "Forfait par workflow",
        "price": "100 – 700 €"
      },
      {
        "code": "C2",
        "title": "Automatisation de la facturation et des relances de paiement",
        "description": "Génération des devis et factures, envoi, rappel automatique des impayés par e-mail ou WhatsApp, rapprochement avec les paiements (mobile money, carte, virement).",
        "deliverables": [
          "Modèles de devis et factures",
          "Scénario de relance en 3 étapes",
          "Tableau de suivi des encaissements",
          "Alerte pour les retards importants"
        ],
        "duration": "1 à 3 semaines",
        "model": "Forfait",
        "price": "250 – 1 500 €"
      },
      {
        "code": "C3",
        "title": "Traitement intelligent de documents (OCR et LLM)",
        "description": "Lecture automatique de factures, bons de livraison, CV, contrats, formulaires scannés : extraction des champs, vérification, enregistrement dans la base de données ou le logiciel de gestion.",
        "deliverables": [
          "Pipeline d'extraction",
          "Validation humaine des cas douteux",
          "Export vers base de données ou tableur",
          "Rapport de précision mesuré"
        ],
        "duration": "2 à 5 semaines",
        "model": "Forfait",
        "price": "500 – 2 500 €"
      },
      {
        "code": "C4",
        "title": "Tri et réponse assistée des e-mails",
        "description": "Classement automatique de la boîte de réception, priorisation, brouillons de réponse proposés à l'employé, transfert au bon service, résumé quotidien.",
        "deliverables": [
          "Règles de classement",
          "Modèles de réponses par type de demande",
          "Résumé quotidien",
          "Humain toujours en validation"
        ],
        "duration": "1 à 3 semaines",
        "model": "Forfait",
        "price": "250 – 1 500 €"
      },
      {
        "code": "C5",
        "title": "Reporting automatique et alertes",
        "description": "Rapports hebdomadaires ou mensuels générés tout seuls à partir des données (ventes, stocks, présence, production) avec commentaire rédigé par IA et envoi à la direction.",
        "deliverables": [
          "Rapport PDF ou tableau de bord",
          "Commentaire automatique des écarts",
          "Alertes sur seuils (WhatsApp, e-mail)"
        ],
        "duration": "1 à 3 semaines",
        "model": "Forfait",
        "price": "250 – 1 500 €"
      },
      {
        "code": "C6",
        "title": "Connecteurs et intégrations d'outils",
        "description": "Connexion entre les logiciels du client : site web, CRM, compta, Google Workspace, Microsoft 365, WhatsApp Business, Odoo, logiciel de paie, base de données interne.",
        "deliverables": [
          "Connecteur développé et testé",
          "Journal des échanges",
          "Documentation technique"
        ],
        "duration": "2 à 10 jours",
        "model": "Forfait par connecteur",
        "price": "100 – 1 000 €"
      },
      {
        "code": "C7",
        "title": "Veille et collecte automatisée d'informations",
        "description": "Surveillance automatique de sources (appels d'offres, prix des concurrents, actualités, réglementation) avec synthèse et alerte par IA.",
        "deliverables": [
          "Sources paramétrées",
          "Synthèse hebdomadaire",
          "Alerte sur mots-clés importants"
        ],
        "duration": "1 à 2 semaines",
        "model": "Forfait",
        "price": "250 – 1 000 €"
      },
      {
        "code": "C8",
        "title": "Automatisation des ressources humaines",
        "description": "Pré-tri des candidatures, planning, validation des congés, rappels de pointage, génération de documents RH.",
        "deliverables": [
          "Workflow candidature et congés",
          "Génération automatique de documents",
          "Tableau de bord RH"
        ],
        "duration": "2 à 6 semaines",
        "model": "Forfait",
        "price": "500 – 3 000 €"
      }
    ]
  },
  {
    "id": "agents",
    "letter": "D",
    "title": "Agents IA, chatbots et assistants",
    "shortTitle": "Agents & chatbots",
    "tagline": "Des assistants qui répondent, rédigent, cherchent et agissent à la place d'un employé sur des tâches répétitives.",
    "services": [
      {
        "code": "D1",
        "title": "Chatbot WhatsApp, Messenger et site web",
        "description": "Assistant qui répond aux questions fréquentes, prend des rendez-vous, collecte les demandes de devis et transmet à un humain.",
        "deliverables": [
          "Bot configuré sur 1 à 3 canaux",
          "Base de connaissances de l'entreprise",
          "Passage de relais à un humain",
          "Statistiques de conversations"
        ],
        "duration": "2 à 4 semaines",
        "model": "Forfait + abonnement",
        "price": "500 – 2 000 €",
        "recurring": "+ 30 – 120 € / mois"
      },
      {
        "code": "D2",
        "title": "Assistant interne sur les documents de l'entreprise",
        "description": "Les employés posent leurs questions en français (procédures, contrats, fiches produits) et obtiennent une réponse sourcée (technique RAG).",
        "deliverables": [
          "Indexation des documents",
          "Interface de chat web",
          "Gestion des droits d'accès",
          "Citation des sources"
        ],
        "duration": "3 à 6 semaines",
        "model": "Forfait + abonnement",
        "price": "750 – 3 000 €"
      },
      {
        "code": "D3",
        "title": "Agent commercial : qualification et devis automatique",
        "description": "Qualifie les demandes entrantes, prépare un devis à partir du catalogue et des règles de prix, et soumet au commercial.",
        "deliverables": [
          "Catalogue et règles de prix intégrés",
          "Brouillon de devis en PDF",
          "Suivi des relances",
          "Intégration CRM ou tableur"
        ],
        "duration": "3 à 6 semaines",
        "model": "Forfait",
        "price": "750 – 3 000 €"
      },
      {
        "code": "D4",
        "title": "Agent de support client multicanal",
        "description": "Traite les demandes de support, classe par urgence, propose la réponse et escalade les cas complexes.",
        "deliverables": [
          "Triage automatique",
          "Réponses suggérées",
          "Tableau de bord du support",
          "Rapports de qualité"
        ],
        "duration": "4 à 8 semaines",
        "model": "Forfait + abonnement",
        "price": "1 000 – 4 000 €"
      },
      {
        "code": "D5",
        "title": "Transcription et compte rendu de réunions, appels et dictées",
        "description": "Transcription des réunions et appels, résumé, liste des décisions et des tâches, envoi aux participants.",
        "deliverables": [
          "Pipeline de transcription",
          "Modèle de compte rendu",
          "Envoi automatique",
          "Archivage consultable"
        ],
        "duration": "2 à 4 semaines",
        "model": "Forfait",
        "price": "500 – 2 000 €"
      }
    ]
  },
  {
    "id": "donnees",
    "letter": "E",
    "title": "Bases de données et données vers l'IA",
    "shortTitle": "Données",
    "tagline": "Des données propres et bien rangées, pour décider avec des chiffres fiables.",
    "services": [
      {
        "code": "E1",
        "title": "Audit de qualité et nettoyage des données",
        "duration": "1 à 4 semaines",
        "model": "Forfait",
        "price": "250 – 2 000 €"
      },
      {
        "code": "E2",
        "title": "Base de connaissances pour l'IA (RAG)",
        "duration": "2 à 6 semaines",
        "model": "Forfait",
        "price": "500 – 3 000 €"
      },
      {
        "code": "E3",
        "title": "Interrogation des données en langage naturel (text-to-SQL)",
        "duration": "3 à 6 semaines",
        "model": "Forfait",
        "price": "750 – 3 000 €"
      },
      {
        "code": "E4",
        "title": "Pipelines ETL enrichis par IA",
        "duration": "3 à 8 semaines",
        "model": "Forfait",
        "price": "750 – 4 000 €"
      },
      {
        "code": "E5",
        "title": "Entrepôt de données léger et tableaux de bord",
        "duration": "4 à 8 semaines",
        "model": "Forfait",
        "price": "1 000 – 4 000 €"
      },
      {
        "code": "E6",
        "title": "Sécurité, anonymisation et conformité des données",
        "duration": "1 à 3 semaines",
        "model": "Forfait",
        "price": "250 – 1 500 €"
      },
      {
        "code": "E7",
        "title": "Migration et fusion de bases hétérogènes",
        "duration": "3 à 10 semaines",
        "model": "Forfait",
        "price": "750 – 5 000 €"
      }
    ]
  },
  {
    "id": "developpement",
    "letter": "F",
    "title": "Développement logiciel augmenté par l'IA",
    "shortTitle": "Développement",
    "tagline": "Des applications adaptées à votre métier, développées et testées avec l’aide de l’IA.",
    "services": [
      {
        "code": "F1",
        "title": "Ajout de fonctions IA dans une application existante",
        "duration": "2 à 6 semaines",
        "model": "Forfait",
        "price": "500 – 3 000 €"
      },
      {
        "code": "F2",
        "title": "Application métier avec IA intégrée (sur mesure)",
        "duration": "2 à 6 mois",
        "model": "Forfait par phases",
        "price": "2 000 – 12 000 €"
      },
      {
        "code": "F3",
        "title": "Tests, documentation et revue de code assistés par IA",
        "duration": "1 à 3 semaines",
        "model": "Forfait",
        "price": "250 – 1 500 €"
      },
      {
        "code": "F4",
        "title": "MVP en 4 semaines",
        "duration": "4 semaines",
        "model": "Forfait",
        "price": "1 000 – 2 000 €"
      },
      {
        "code": "F5",
        "title": "Équipe développeur externalisée (régie)",
        "duration": "Mensuel",
        "model": "Régie au jour",
        "price": "50 – 100 €",
        "recurring": "/ jour"
      },
      {
        "code": "F6",
        "title": "Sites et plateformes pilotés par données et IA",
        "duration": "6 à 14 semaines",
        "model": "Forfait",
        "price": "1 500 – 7 000 €"
      }
    ]
  },
  {
    "id": "contenu",
    "letter": "G",
    "title": "Contenu, communication et documents par IA",
    "shortTitle": "Contenu",
    "tagline": "Production de contenus, traductions et documents professionnels accélérée par l'IA, toujours relue par un humain.",
    "services": [
      {
        "code": "G1",
        "title": "Traduction et localisation multilingue",
        "duration": "Selon volume",
        "model": "Forfait ou au mot",
        "price": "Sur devis"
      },
      {
        "code": "G2",
        "title": "Génération de documents professionnels",
        "duration": "1 à 3 semaines",
        "model": "Forfait",
        "price": "250 – 1 500 €"
      },
      {
        "code": "G3",
        "title": "Catalogue produit enrichi et référencement",
        "duration": "1 à 4 semaines",
        "model": "Forfait au volume",
        "price": "250 – 2 000 €"
      }
    ]
  },
  {
    "id": "formation",
    "letter": "H",
    "title": "Formation et accompagnement",
    "shortTitle": "Formation",
    "tagline": "Faire monter vos équipes en compétence, des dirigeants aux développeurs.",
    "services": [
      {
        "code": "H1",
        "title": "Initiation à l'IA pour dirigeants (demi-journée)",
        "duration": "0,5 jour",
        "model": "Forfait par session",
        "price": "25 – 50 €"
      },
      {
        "code": "H2",
        "title": "Formation des équipes aux outils IA",
        "duration": "1 jour",
        "model": "Forfait par groupe",
        "price": "50 – 100 €"
      },
      {
        "code": "H3",
        "title": "Formation à l'automatisation avec n8n",
        "duration": "2 jours",
        "model": "Forfait par groupe",
        "price": "100 – 200 €"
      },
      {
        "code": "H4",
        "title": "Formation des développeurs : APIs de LLMs, RAG et agents",
        "duration": "3 jours",
        "model": "Forfait par groupe",
        "price": "150 – 300 €"
      },
      {
        "code": "H5",
        "title": "Formation SQL et données pour l'ère de l'IA",
        "duration": "2 à 3 jours",
        "model": "Forfait par groupe",
        "price": "100 – 300 €"
      }
    ]
  },
  {
    "id": "exploitation",
    "letter": "I",
    "title": "Exploitation, maintenance et suivi des solutions IA",
    "shortTitle": "Exploitation",
    "tagline": "Garder vos solutions IA fiables, sûres et maîtrisées en coûts dans la durée.",
    "services": [
      {
        "code": "I1",
        "title": "Maintenance et évolution des solutions IA",
        "duration": "Mensuel",
        "model": "Abonnement",
        "price": "50 – 300 €",
        "recurring": "/ mois"
      },
      {
        "code": "I2",
        "title": "Évaluation, tests et sécurité des assistants",
        "duration": "1 à 3 semaines",
        "model": "Forfait",
        "price": "250 – 1 500 €"
      },
      {
        "code": "I3",
        "title": "Hébergement et déploiement géré",
        "duration": "Mensuel",
        "model": "Abonnement",
        "price": "50 – 200 €",
        "recurring": "/ mois"
      }
    ]
  }
]

export const totalServices = categories.reduce(
  (sum, category) => sum + category.services.length,
  0,
)
