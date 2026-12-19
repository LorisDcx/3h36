export type PageRoute =
  | "/services"
  | "/strategie-digitale-savoie"
  | "/one-page"
  | "/site-vitrine"
  | "/site-acquisition"
  | "/solutions-metiers"
  | "/accompagnement"
  | "/realisations"
  | "/methode"
  | "/a-propos"
  | "/mentions-legales"
  | "/conditions-generales-vente"
  | "/politique-confidentialite"
  | "/cookies";

export type PageSection = Readonly<{
  heading: string;
  body: string;
  bullets?: readonly string[];
}>;

export type PageCta = Readonly<{
  label: string;
  href: string;
}>;

export type PageContent = Readonly<{
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  seo: Readonly<{
    title: string;
    description: string;
  }>;
  sections: readonly PageSection[];
  cta?: PageCta;
}>;

export const pageContentByRoute: Record<PageRoute, PageContent> = {
  "/services": {
    slug: "services",
    eyebrow: "Les expertises 3h36 Agency",
    title: "Stratégie digitale, sites web, SEO et Google Ads",
    description:
      "Nous cadrons vos priorités, construisons les sites et outils utiles à votre activité, puis pilotons le référencement et les campagnes Google Ads.",
    seo: {
      title: "Stratégie digitale, sites web, SEO et SEA",
      description:
        "Découvrez les services de 3h36 Agency en Savoie : stratégie et pilotage, création de sites et d’outils digitaux, référencement SEO et gestion Google Ads.",
    },
    sections: [
      {
        heading: "Par quel levier commencer ?",
        body:
          "Quand l’offre ou les priorités sont encore floues, commencez par le cadrage. Si vos prospects ne trouvent pas les bonnes informations ou ne vous contactent pas, travaillez le site et le parcours. Google Ads peut capter une demande existante lorsque le site et le suivi permettent de qualifier les contacts.",
        bullets: [
          "Clarifier une offre ou prioriser les investissements",
          "Transformer les visites en devis, appels ou rendez-vous",
          "Améliorer la visibilité locale sur Google",
          "Réduire les tâches répétitives et les doubles saisies",
        ],
      },
      {
        heading: "Quatre offres, quatre niveaux d’ambition",
        body:
          "Les offres partagent la même exigence de clarté, de performance et d’accompagnement. Leur différence tient au niveau de stratégie, de mesure et de personnalisation nécessaire.",
        bullets: [
          "One page — une page claire et rapide pour présenter une activité, à partir de 600 € HT",
          "Site vitrine — jusqu’à 5 pages, SEO technique de base et mesure d’audience, à partir de 1 200 € HT",
          "Site acquisition — 8 à 10 pages, SEO local, tracking complet et parcours de conversion, à partir de 2 500 € HT",
          "Outil métier — outil ou workflow conçu autour de vos processus, sur devis",
        ],
      },
      {
        heading: "Choisir sans surdimensionner",
        body:
          "Un site vitrine convient pour présenter clairement une activité. Un site d’acquisition ajoute les pages, les formulaires et la mesure nécessaires pour générer des demandes. Une solution métier intervient quand le besoin dépasse le site public et touche aux opérations internes.",
        bullets: [
          "Design responsive : inclus pour les sites, adapté au projet pour les outils métiers",
          "SEO : socle technique en vitrine, travail local avancé en acquisition",
          "Tracking : mesure de base en vitrine, suivi complet des conversions en acquisition",
          "Automatisation : en option avec l’acquisition, au cœur des solutions métiers",
        ],
      },
      {
        heading: "Continuer à améliorer après la mise en ligne",
        body:
          "Maintenance, SEO local, tracking et Google Ads peuvent faire l’objet d’un accompagnement mensuel. Ces forfaits sont proposés comme un choix d’évolution, jamais comme des frais cachés obligatoires.",
      },
    ],
    cta: {
      label: "Discuter de votre projet",
      href: "/contact",
    },
  },

  "/strategie-digitale-savoie": {
    slug: "strategie-digitale-savoie",
    eyebrow: "Stratégie & pilotage",
    title: "Stratégie digitale et pilotage de projet en Savoie",
    description:
      "Depuis Chambéry, nous aidons les entreprises à décider quoi lancer, quoi reprendre et où investir entre site, outils métiers, référencement et Google Ads.",
    seo: {
      title: "Stratégie digitale et pilotage en Savoie",
      description:
        "Audit de l’existant, feuille de route, budget et suivi des décisions pour vos projets web et d’acquisition à Chambéry et en Savoie.",
    },
    sections: [
      {
        heading: "Un état des lieux pour décider",
        body:
          "Nous examinons vos offres, vos publics, vos outils et la manière dont arrivent les demandes. Si des données d’audience ou de campagne sont disponibles, elles servent à repérer les points de blocage et à éviter de refaire ce qui fonctionne déjà.",
      },
      {
        heading: "Une feuille de route chiffrable",
        body:
          "Le cadrage définit les livrables, les responsabilités, les validations et l’ordre des actions. Vous savez ce qui peut être testé rapidement et ce qui demande un chantier plus long.",
        bullets: [
          "Actions classées selon l’impact attendu, l’effort et les prérequis",
          "Budget de mise en œuvre, coûts récurrents et budget média séparés",
          "Indicateurs définis avant de lancer les actions : demandes, qualité des contacts ou temps gagné",
        ],
      },
      {
        heading: "Un suivi qui aide à arbitrer",
        body:
          "Lors de points convenus, nous comparons les résultats aux objectifs et ajustons les priorités. Par exemple, si Google Ads génère des contacts hors secteur, la zone, les requêtes et la page d’arrivée sont revues avant d’augmenter le budget.",
      },
    ],
    cta: { label: "Parler de votre stratégie", href: "/contact?sujet=strategy" },
  },

  "/one-page": {
    slug: "one-page",
    eyebrow: "Une présence rapide et ciblée",
    title: "Une page qui va droit à l’essentiel",
    description:
      "À partir de 600 € HT, une page claire pour présenter une activité, une offre ou un lancement et faciliter le premier contact.",
    seo: {
      title: "Création de one page dès 600 € HT | 3h36 Agency",
      description:
        "Une page responsive, rapide et mesurable pour présenter votre activité, votre offre ou votre lancement.",
    },
    sections: [
      {
        heading: "Pour lancer ou clarifier une offre",
        body:
          "Le one page concentre les informations essentielles dans un parcours court : votre activité, votre proposition de valeur, vos preuves et la prochaine action à réaliser.",
        bullets: [
          "Structure et message travaillés ensemble",
          "Une page responsive et optimisée mobile",
          "Formulaire et appels à l’action clairs",
          "Intégration des textes et visuels fournis",
        ],
      },
      {
        heading: "Un périmètre simple et transparent",
        body:
          "Le format convient à une activité qui démarre, à une offre précise ou à une campagne qui doit être mise en ligne rapidement.",
        bullets: [
          "Socle SEO technique et mesure d’audience",
          "Connexion du domaine et mise en ligne",
          "Deux séries de corrections",
          "Délai indicatif : une semaine",
        ],
      },
      {
        heading: "Quand passer au site vitrine ?",
        body:
          "Dès que plusieurs offres, publics ou preuves doivent être expliqués séparément, le site vitrine devient plus pertinent. Le devis est alors dimensionné selon le nombre de pages et le niveau d’accompagnement nécessaire.",
      },
    ],
    cta: {
      label: "Obtenir une estimation",
      href: "/contact",
    },
  },

  "/site-vitrine": {
    slug: "site-vitrine",
    eyebrow: "Une présence professionnelle et solide",
    title: "Un site vitrine clair, rapide et rassurant",
    description:
      "À partir de 1 200 € HT, une formule multi-pages pour présenter votre entreprise, ses services et ses réalisations avec un cadre technique solide.",
    seo: {
      title: "Création de site vitrine dès 1 200 € HT | 3h36 Agency",
      description:
        "Un site vitrine responsive jusqu’à 5 pages, rapide, mesurable et optimisé pour les bases du SEO. Délai indicatif : 1 à 2 semaines.",
    },
    sections: [
      {
        heading: "Pour être compris et contacté plus facilement",
        body:
          "Cette offre s’adresse aux entreprises qui ont besoin d’une présence en ligne professionnelle, sans fonctionnalité métier complexe. L’arborescence reste volontairement courte pour rendre l’activité, les services et le prochain pas immédiatement compréhensibles.",
        bullets: [
          "Jusqu’à 5 pages, par exemple Accueil, Services, À propos, Réalisations et Contact",
          "Design responsive et optimisation mobile",
          "Formulaire de contact et appels à l’action clairs",
          "Intégration des textes et visuels fournis",
        ],
      },
      {
        heading: "Le socle inclus dans la formule",
        body:
          "Le périmètre de base couvre la conception, la mise en ligne et la prise en main du site. Les choix techniques visent une expérience rapide, accessible et facile à maintenir.",
        bullets: [
          "Appel de cadrage, arborescence simple et design responsive",
          "Optimisation des performances, SEO technique de base, titres et descriptions",
          "Connexion du domaine, mise en ligne et outil de mesure d’audience",
          "Conformité RGPD minimale selon les outils réellement utilisés",
          "Deux séries de corrections et une formation rapide à l’utilisation",
        ],
      },
      {
        heading: "Un cadre transparent sur les délais et les options",
        body:
          "Le délai indicatif est de 1 à 2 semaines. Le calendrier de paiement conseillé est de 50 % à la commande, 30 % à la validation de la maquette et 20 % avant la mise en ligne.",
        bullets: [
          "Non inclus par défaut : rédaction complète, logo, identité visuelle et shooting photo",
          "Non inclus par défaut : espace client, réservation complexe et fonctions métier",
          "Non inclus par défaut : traduction, campagne publicitaire et stratégie SEO éditoriale approfondie",
          "Toute extension de périmètre fait l’objet d’un chiffrage clair avant réalisation",
        ],
      },
    ],
    cta: {
      label: "Obtenir une estimation",
      href: "/contact",
    },
  },

  "/site-acquisition": {
    slug: "site-acquisition",
    eyebrow: "Plus de visibilité, surtout plus d’actions",
    title: "Un site conçu pour générer des demandes qualifiées",
    description:
      "À partir de 2 500 € HT, un dispositif plus complet pour attirer les bons visiteurs, les guider vers l’action et mesurer les formulaires, appels ou rendez-vous obtenus.",
    seo: {
      title: "Site d’acquisition dès 2 500 € HT | 3h36 Agency",
      description:
        "SEO local, pages de services, formulaires qualifiants et tracking des conversions pour transformer votre visibilité en demandes commerciales.",
    },
    sections: [
      {
        heading: "De la visite à la demande commerciale",
        body:
          "Le site d’acquisition reprend le socle du site vitrine et ajoute un travail plus approfondi sur la cible, les offres, les zones géographiques et les points de conversion. Chaque page répond à une intention précise et conduit vers une action mesurable.",
        bullets: [
          "Atelier de cadrage marketing et analyse de la cible",
          "Arborescence orientée conversion avec 8 à 10 pages",
          "Pages dédiées par prestation et travail sur les zones géographiques",
          "Appels à l’action et formulaires qualifiants, avec envoi de fichiers si nécessaire",
        ],
      },
      {
        heading: "SEO local et tracking intégrés",
        body:
          "L’offre met en place les fondations nécessaires pour être trouvé localement et comprendre l’origine des demandes. Les données servent à décider, pas à produire un rapport illisible.",
        bullets: [
          "Optimisation SEO locale et de Google Business Profile",
          "Installation de GA4 et configuration de Google Tag Manager",
          "Suivi des formulaires, clics téléphone et prises de rendez-vous",
          "Tableau de bord simple et recommandations d’acquisition",
          "Intégration d’un outil de prise de rendez-vous et suivi pendant 30 jours après la mise en ligne",
        ],
      },
      {
        heading: "Des options activées selon la stratégie",
        body:
          "La rédaction SEO, les pages locales supplémentaires, le blog, le CRM, les séquences e-mail, Google Ads, le suivi des appels, la création de visuels, la photographie ou le multilingue ne sont ajoutés que lorsqu’ils servent réellement l’objectif.",
      },
      {
        heading: "Un projet cadré sur 2 à 3 semaines",
        body:
          "Le délai indicatif est de 2 à 3 semaines. Le calendrier de paiement conseillé est de 40 % à la commande, 30 % à la validation de la structure, 20 % à la validation du développement et 10 % avant la mise en ligne.",
        bullets: [
          "Les contenus, accès et validations fournis par le client conditionnent le planning",
          "Le tracking est vérifié avant d’interpréter les résultats",
          "Aucun volume de demandes ni position sur Google ne peut être garanti",
        ],
      },
    ],
    cta: {
      label: "Générer plus de demandes",
      href: "/contact",
    },
  },

  "/solutions-metiers": {
    slug: "solutions-metiers",
    eyebrow: "Outils web et automatisations sur mesure",
    title: "Un outil adapté à votre façon de travailler",
    description:
      "Plutôt que d’imposer un logiciel générique trop lourd, 3h36 Agency conçoit un outil ciblé autour de votre processus, de vos utilisateurs et des tâches qui vous font perdre du temps.",
    seo: {
      title: "Solutions métiers et automatisations sur mesure | 3h36 Agency",
      description:
        "Espaces clients, configurateurs, tableaux de bord et workflows sur mesure pour simplifier les processus des TPE et PME. Étude sur devis.",
    },
    sections: [
      {
        heading: "Partir du processus réel",
        body:
          "Le travail commence par observer ce qui existe : informations collectées, personnes impliquées, outils utilisés, validations et points de friction. Le premier objectif est de définir un MVP utile, pas d’accumuler des fonctions.",
        bullets: [
          "Identifier les tâches répétitives, les doubles saisies et les ruptures de suivi",
          "Définir les utilisateurs, leurs droits et leurs actions prioritaires",
          "Choisir un périmètre testable avant d’envisager les évolutions",
        ],
      },
      {
        heading: "Des usages concrets pour l’entreprise",
        body:
          "La solution peut être interne, destinée aux clients ou connectée à plusieurs outils existants. Sa forme dépend du besoin, de la sensibilité des données et du niveau d’automatisation attendu.",
        bullets: [
          "Espace client, portail documentaire ou suivi de dossiers",
          "Tableau de bord, formulaire métier, estimateur ou configurateur",
          "Génération de devis ou de rapports et workflows de validation",
          "Synchronisation d’outils, e-mails automatisés ou interface de réservation",
          "Base de connaissances, chatbot métier ou intégration d’IA encadrée",
        ],
      },
      {
        heading: "Une réalisation par étapes",
        body:
          "Le projet avance par lots pour valider rapidement les choix importants et réduire le risque d’un outil déconnecté des usages.",
        bullets: [
          "1. Analyse du processus actuel",
          "2. Identification des tâches répétitives",
          "3. Définition du MVP et prototype",
          "4. Développement et tests utilisateurs",
          "5. Déploiement, maintenance et évolutions",
        ],
      },
      {
        heading: "Un budget établi après cadrage",
        body:
          "Les solutions métiers sont proposées sur devis, sans prix de départ public : le budget dépend trop fortement du périmètre, des connexions et des exigences de sécurité. Une phase de cadrage peut être facturée lorsqu’elle constitue un livrable à part entière.",
        bullets: [
          "Devis détaillé et développement par lots",
          "Périmètre, limites et responsabilités écrits",
          "Accès et propriété intellectuelle précisés dans le contrat",
          "Maintenance obligatoire ou fortement recommandée selon la criticité de l’outil",
        ],
      },
    ],
    cta: {
      label: "Étudier mon besoin",
      href: "/contact",
    },
  },

  "/accompagnement": {
    slug: "accompagnement",
    eyebrow: "Maintenance, visibilité et acquisition",
    title: "Un accompagnement mensuel au rythme de vos objectifs",
    description:
      "Les forfaits récurrents maintiennent le site, développent sa visibilité ou pilotent l’acquisition. Ils sont proposés clairement, avec un périmètre défini et sans promesse de résultat garanti.",
    seo: {
      title: "Accompagnement digital mensuel | 3h36 Agency",
      description:
        "Un cadre mensuel pour maintenir, mesurer et améliorer votre présence digitale, avec un périmètre et un rythme définis à l’avance.",
    },
    sections: [
      {
        heading: "Suivi technique — 99 € HT par mois",
        body:
          "Le socle pour conserver un site disponible, sauvegardé, surveillé et maintenu. Le périmètre exact et la durée d’engagement sont précisés dans la proposition.",
        bullets: [
          "Hébergement, sauvegardes et surveillance de disponibilité",
          "Mises à jour et maintenance de sécurité",
          "Correction des anomalies liées au site",
          "Rapport trimestriel",
          "30 minutes de petites modifications par mois",
        ],
      },
      {
        heading: "Visibilité — 290 € HT par mois",
        body:
          "Ce forfait reprend le socle technique et ajoute un suivi régulier des contenus, du référencement et de la présence locale. Il vise une amélioration continue, sans promettre une position précise sur Google.",
        bullets: [
          "Suivi SEO technique, Search Console et positions principales",
          "Optimisation de Google Business Profile",
          "Mise à jour mensuelle d’un contenu ou d’une page",
          "Recommandations SEO et rapport mensuel synthétique",
          "Échange trimestriel",
        ],
      },
      {
        heading: "Acquisition — 490 € HT par mois",
        body:
          "Le forfait couvre le suivi des conversions, le pilotage des campagnes et les recommandations sur les pages d’atterrissage. Le budget média reste distinct et payé directement à la régie.",
        bullets: [
          "Suivi du tracking, des conversions et des termes de recherche",
          "Pilotage et optimisation des campagnes et annonces",
          "Tableau de bord, reporting et rendez-vous mensuels",
          "Recommandations sur les landing pages",
          "Engagement initial de 3 mois recommandé, avec objectifs et KPI définis au démarrage",
        ],
      },
      {
        heading: "Un suivi qui reste un choix",
        body:
          "Aucun abonnement n’est imposé pour devenir propriétaire du projet. Un accompagnement récurrent n’est proposé que lorsque maintenance, visibilité ou acquisition justifient réellement un travail continu.",
        bullets: [
          "Périmètre et rythme précisés avant l’engagement",
          "Comptes et budgets tiers conservés au nom du client",
          "Indicateurs définis selon l’objectif",
          "Aucune promesse de position ou de volume invérifiable",
        ],
      },
    ],
    cta: {
      label: "Choisir mon accompagnement",
      href: "/contact",
    },
  },

  "/realisations": {
    slug: "realisations",
    eyebrow: "Projets et produits",
    title: "Des projets pensés comme de vrais outils",
    description:
      "Cette sélection montre des problématiques différentes — réputation locale, organisation éditoriale et e-commerce — sans résultats chiffrés ni statut client inventés.",
    seo: {
      title: "Réalisations web et produits digitaux | 3h36 Agency",
      description:
        "Découvrez AvisZen, Plum et URGEZA : des projets de plateforme, de produit SaaS et d’e-commerce conçus autour d’usages concrets.",
    },
    sections: [
      {
        heading: "AvisZen — e-réputation locale",
        body:
          "AvisZen explore une approche structurée de la réputation locale : aider une entreprise à suivre sa présence, préparer ses réponses et mieux exploiter son profil Google Business.",
        bullets: [
          "Génération assistée de réponses",
          "Audit Google Business Profile et ressources SEO local",
          "QR codes, logique SaaS et automatisations",
          "Statut du projet : [À préciser avant publication]",
        ],
      },
      {
        heading: "Plum — planification éditoriale",
        body:
          "Plum rassemble la préparation et l’organisation des contenus dans un même produit, afin de passer plus facilement de l’idée au calendrier éditorial.",
        bullets: [
          "Calendrier et gestion des idées",
          "Assistant IA et organisation des contenus",
          "Logique de produit SaaS",
          "Statut du projet : [À préciser avant publication]",
        ],
      },
      {
        heading: "URGEZA — expérience e-commerce outdoor",
        body:
          "URGEZA travaille la présentation d’une marque outdoor et la fluidité de son parcours d’achat, en particulier sur mobile.",
        bullets: [
          "Structuration des collections et fiches produits",
          "Expérience mobile et parcours de conversion",
          "Collecte d’inscriptions",
          "Statut du projet : [À préciser avant publication]",
        ],
      },
    ],
    cta: {
      label: "Parler de votre projet",
      href: "/contact",
    },
  },

  "/methode": {
    slug: "methode",
    eyebrow: "Un cadre clair, du premier échange au suivi",
    title: "Une méthode qui réduit les zones floues",
    description:
      "Chaque projet avance par validations successives. Vous savez ce qui est attendu, ce qui est livré et à quel moment une décision doit être prise.",
    seo: {
      title: "Méthode de création web et cadrage projet | 3h36 Agency",
      description:
        "Découvrez les 7 étapes d’un projet avec 3h36 Agency : découverte, cadrage, conception, développement, recette, mise en ligne et suivi.",
    },
    sections: [
      {
        heading: "1. Comprendre avant de proposer",
        body:
          "L’appel de découverte sert à comprendre l’entreprise, ses clients, son offre, ses contraintes, son budget et son échéance. L’analyse permet ensuite de recommander le bon niveau de solution.",
        bullets: [
          "Appel de découverte",
          "Analyse du besoin et des objectifs",
          "Proposition, périmètre, planning et cadrage des responsabilités",
        ],
      },
      {
        heading: "2. Concevoir, développer et valider",
        body:
          "La structure, les contenus et le parcours sont posés avant les détails d’exécution. Le développement progresse sur une base validée, puis la recette vérifie le rendu, les fonctions et les parcours clés.",
        bullets: [
          "Conception de l’arborescence, des parcours et de l’interface",
          "Développement responsive et intégration des contenus",
          "Recette, retours regroupés et corrections prévues au périmètre",
        ],
      },
      {
        heading: "3. Mettre en ligne puis mesurer",
        body:
          "La livraison comprend la mise en ligne, les dernières vérifications et la prise en main. Selon l’offre, le suivi permet ensuite d’observer les performances, les conversions et les prochains axes d’amélioration.",
        bullets: [
          "Validation finale, mise en ligne et formation",
          "Mesure des formulaires, appels ou rendez-vous selon le dispositif",
          "Maintenance, SEO et acquisition proposés selon les besoins",
        ],
      },
    ],
    cta: {
      label: "Démarrer par un échange",
      href: "/contact",
    },
  },

  "/a-propos": {
    slug: "a-propos",
    eyebrow: "3h36 Agency à Chambéry",
    title: "Un groupement d’indépendants piloté par Loris Ducroux",
    description:
      "Basé à Chambéry, 3h36 réunit des indépendants en stratégie digitale, web et acquisition. Loris Ducroux coordonne les projets et suit avec vous les décisions, le budget et la mise en œuvre.",
    seo: {
      title: "L’agence web 3h36 et Loris Ducroux à Chambéry",
      description:
        "Découvrez le groupement d’indépendants 3h36 à Chambéry, piloté par Loris Ducroux pour vos projets de stratégie digitale, web, SEO et Google Ads.",
    },
    sections: [
      {
        heading: "Un interlocuteur pour les décisions du projet",
        body:
          "Loris définit avec vous le périmètre du projet, les étapes de validation et les indicateurs à suivre. Vous savez à qui vous adresser pour un arbitrage sur le site, la visibilité ou le budget publicitaire.",
      },
      {
        heading: "Du cadrage à la mise en œuvre",
        body:
          "Le site doit répondre aux questions de vos prospects. Le référencement et les campagnes doivent les mener vers une page adaptée. Nous décidons ensemble ce que chaque levier doit accomplir.",
        bullets: [
          "Une recommandation adaptée au besoin et au budget",
          "Un périmètre écrit et des étapes compréhensibles",
          "Les accès aux comptes et aux outils transmis au client",
          "Un suivi possible après la mise en ligne",
        ],
      },
      {
        heading: "Des réalisations que vous pouvez consulter",
        body:
          "Les études de cas décrivent le besoin, les choix et les fonctionnalités livrées. Elles donnent accès aux sites et produits en ligne pour voir le travail dans son contexte.",
      },
      {
        heading: "En Savoie et au-delà",
        body:
          "Basée en Savoie, l’agence travaille en priorité avec les entreprises de la région — notamment en Haute-Savoie, Isère, Ain, Rhône et Suisse romande — tout en accompagnant des projets à distance lorsque la collaboration s’y prête.",
      },
    ],
    cta: {
      label: "Discuter de votre projet",
      href: "/contact",
    },
  },

  "/mentions-legales": {
    slug: "mentions-legales",
    eyebrow: "Informations légales",
    title: "Mentions légales",
    description:
      "Identité de l’éditeur, responsables de publication et prestataires techniques du site 3h36 Agency.",
    seo: {
      title: "Mentions légales | 3h36 Agency",
      description:
        "Consultez les informations relatives à l’éditeur, à l’hébergement et à l’utilisation du site de 3h36 Agency.",
    },
    sections: [
      {
        heading: "Éditeur du site",
        body:
          "Le présent site est édité par Loris Ducroux EI, entrepreneur individuel immatriculé au Registre national des entreprises, exploitant sous le nom commercial 3h36 Agency.",
        bullets: [
          "Adresse : 21 boulevard du Musée, 73000 Chambéry, France",
          "SIREN : 920 178 316",
          "SIRET du siège : 920 178 316 00021",
          "Régime de TVA : franchise en base — TVA non applicable, article 293 B du Code général des impôts",
          "Téléphone : 06 11 15 75 01",
          "E-mail : contact@3h36agency.fr",
        ],
      },
      {
        heading: "Directeur de la publication",
        body:
          "Le directeur de la publication est Loris Ducroux. Il peut être contacté à l’adresse contact@3h36agency.fr ou au 06 11 15 75 01.",
      },
      {
        heading: "Hébergement et nom de domaine",
        body:
          "Le site est hébergé techniquement par Vercel Inc. Infomaniak Network SA assure l’enregistrement du nom de domaine et les services DNS associés.",
        bullets: [
          "Hébergeur : Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis",
          "Contact Vercel : +1 559 288 7060 — privacy@vercel.com",
          "Nom de domaine et DNS : Infomaniak Network SA, rue Eugène-Marziano 25, 1227 Les Acacias (Genève), Suisse",
          "Identifiant Infomaniak : CHE-103.167.648 — contact.infomaniak.com",
        ],
      },
      {
        heading: "Propriété intellectuelle",
        body:
          "Sauf mention contraire, les textes, éléments graphiques, interfaces et contenus originaux présents sur ce site sont protégés par le droit de la propriété intellectuelle. Toute reproduction ou réutilisation substantielle nécessite l’autorisation préalable de leur titulaire.",
      },
      {
        heading: "Responsabilité",
        body:
          "3h36 Agency s’efforce de publier des informations exactes et à jour, sans pouvoir garantir l’absence totale d’erreur ou d’interruption. Les contenus externes accessibles par un lien restent sous la responsabilité de leurs éditeurs. L’utilisateur demeure responsable de l’usage qu’il fait des informations disponibles sur le site.",
      },
      {
        heading: "Données personnelles et cookies",
        body:
          "Les traitements de données personnelles, leurs finalités, leurs durées de conservation et les droits des personnes sont décrits dans la Politique de confidentialité. La page Gestion des cookies explique les traceurs utilisés et permet de modifier les choix de consentement.",
      },
    ],
  },

  "/conditions-generales-vente": {
    slug: "conditions-generales-vente",
    eyebrow: "Prestations entre professionnels",
    title: "Conditions générales de vente",
    description:
      "Conditions applicables aux prestations de 3h36 Agency commandées par des clients professionnels. Version en vigueur au 20 août 2026.",
    seo: {
      title: "Conditions générales de vente | 3h36 Agency",
      description:
        "Consultez les conditions de commande, de paiement et d’exécution des prestations professionnelles de 3h36 Agency.",
    },
    sections: [
      {
        heading: "Identité, champ d’application et priorité contractuelle",
        body:
          "Les présentes conditions générales de vente, ci-après les « CGV », sont proposées par Loris Ducroux EI, entrepreneur individuel immatriculé au Registre national des entreprises et exploitant sous le nom commercial 3h36 Agency, domicilié 21 boulevard du Musée, 73000 Chambéry, SIREN 920 178 316, SIRET 920 178 316 00021, joignable à contact@3h36agency.fr et au 06 11 15 75 01. Elles s’appliquent exclusivement aux clients agissant à des fins professionnelles.",
        bullets: [
          "Prestations concernées : stratégie, conseil, conception web, développement, identité visuelle, contenus, photographie, vidéo, SEO, GEO, acquisition payante, automatisation, maintenance et accompagnement",
          "Le devis, la proposition commerciale et les conditions particulières acceptées complètent les présentes CGV",
          "En cas de contradiction, les conditions particulières expressément acceptées prévalent",
          "Les contrats conclus avec des consommateurs ne relèvent pas des présentes CGV",
        ],
      },
      {
        heading: "Devis et formation de la commande",
        body:
          "Sauf durée différente indiquée sur le devis, une proposition reste valable trente jours à compter de son émission. La commande devient ferme à la réception du devis ou de la proposition accepté par écrit, y compris par signature électronique, et, lorsqu’il est prévu, après encaissement de l’acompte. La personne qui accepte la proposition déclare être habilitée à engager le client.",
        bullets: [
          "Toute demande hors périmètre, fonctionnalité supplémentaire ou reprise non prévue fait l’objet d’un accord écrit et, le cas échéant, d’un devis complémentaire",
          "Les échanges écrits, validations électroniques et factures constituent des éléments de preuve de la relation contractuelle",
        ],
      },
      {
        heading: "Prix, frais externes et TVA",
        body:
          "Les prix sont exprimés en euros hors taxes. 3h36 Agency relève de la franchise en base : TVA non applicable, article 293 B du Code général des impôts. Le prix et le périmètre figurant au devis sont établis selon les informations connues au moment de la proposition.",
        bullets: [
          "Sauf mention expresse, les budgets publicitaires, achats de médias, hébergements, noms de domaine, licences, impressions, banques d’images, déplacements et prestations de tiers ne sont pas inclus",
          "Aucun escompte n’est accordé en cas de paiement anticipé",
          "Toute évolution du besoin susceptible d’affecter le coût ou le délai est soumise à l’accord du client avant exécution",
        ],
      },
      {
        heading: "Facturation et paiement",
        body:
          "L’échéancier indiqué au devis prévaut. À défaut de conditions particulières, un acompte de 50 % est exigible à la commande et le solde à la livraison ou à la première mise à disposition du livrable. Les acomptes sont payables à réception ; les autres factures sont payables par virement dans les trente jours calendaires suivant leur date d’émission.",
        bullets: [
          "Tout retard entraîne, dès le lendemain de l’échéance et sans rappel, des pénalités au taux de refinancement de la Banque centrale européenne le plus récent majoré de dix points, sans pouvoir être inférieur à trois fois le taux d’intérêt légal",
          "Une indemnité forfaitaire de 40 € pour frais de recouvrement est due pour chaque facture payée en retard ; une indemnisation complémentaire peut être réclamée sur justificatifs si les frais exposés sont supérieurs",
          "En cas d’impayé, 3h36 Agency peut suspendre les travaux, livraisons, publications ou accès après en avoir informé le client",
        ],
      },
      {
        heading: "Exécution et collaboration du client",
        body:
          "Les prestations sont exécutées selon une obligation de moyens. Les calendriers annoncés supposent la remise ponctuelle des contenus, accès, informations, validations et paiements nécessaires. Tout retard du client prolonge les délais à due concurrence. Après quinze jours ouvrés sans réponse à une demande indispensable, le projet peut être suspendu ; sa reprise dépend alors des disponibilités du planning.",
        bullets: [
          "Le client demeure responsable de l’exactitude et de la licéité des informations qu’il fournit",
          "Sauf engagement écrit spécifique, aucun volume de trafic, positionnement, vente, prospect, appel, devis ou chiffre d’affaires n’est garanti",
          "Les validations doivent être formulées par écrit ; elles autorisent la poursuite de l’étape suivante",
        ],
      },
      {
        heading: "Livraison, vérification et corrections",
        body:
          "Le client vérifie les livrables à leur remise ou mise à disposition. Il signale par écrit, dans les sept jours ouvrés, toute non-conformité précise au périmètre accepté. 3h36 Agency corrige les anomalies reproductibles relevant de ce périmètre. Les demandes d’évolution, préférences nouvelles ou modifications postérieures à la validation sont facturables séparément.",
      },
      {
        heading: "Propriété intellectuelle",
        body:
          "Chaque partie conserve ses méthodes, outils, savoir-faire, marques et éléments antérieurs. Sous réserve du paiement intégral, les droits sur les livrables originaux spécialement créés sont cédés ou concédés dans l’étendue prévue au devis. Les fichiers sources, composants réutilisables, polices, logiciels, thèmes et ressources de tiers ne sont transmis ou licenciés que si le devis le prévoit et restent soumis à leurs propres conditions.",
        bullets: [
          "Le client garantit disposer des droits nécessaires sur les textes, images, marques, bases de données et autres éléments qu’il remet",
          "Sauf confidentialité convenue ou refus écrit avant publication, 3h36 Agency peut citer le nom du client et présenter les livrables publics dans ses références, sans divulguer d’information confidentielle",
        ],
      },
      {
        heading: "Services tiers, publicité et hébergement",
        body:
          "Les services de tiers, notamment hébergeurs, registrars, réseaux publicitaires, moteurs de recherche, plateformes sociales, outils d’analyse et logiciels, sont régis par leurs propres conditions. Le client règle directement leurs frais sauf accord contraire et conserve la responsabilité de ses comptes. 3h36 Agency ne répond pas de leurs interruptions, changements de règles, refus, déclassements ou décisions de modération indépendants de son intervention.",
      },
      {
        heading: "Report, annulation et résiliation",
        body:
          "Aucun droit de rétractation réservé aux consommateurs ne s’applique. En cas d’annulation par le client, les prestations réalisées, temps réservés, dépenses engagées et engagements non annulables restent dus ; l’acompte est imputé sur ces montants. En cas de manquement contractuel, l’autre partie peut résilier le contrat huit jours après une mise en demeure restée sans effet, sans préjudice des sommes déjà dues. Un impayé, un contenu manifestement illicite ou une atteinte aux droits d’un tiers peut justifier une suspension immédiate.",
      },
      {
        heading: "Responsabilité",
        body:
          "La responsabilité de 3h36 Agency est limitée aux dommages directs, prévisibles et démontrés résultant d’un manquement contractuel. Sauf disposition impérative contraire, fraude, faute lourde ou dommage corporel, son montant cumulé ne peut excéder les sommes hors taxes effectivement payées au titre de la prestation directement concernée au cours des douze mois précédant le fait générateur. Les pertes indirectes, pertes de chance, de données non sauvegardées, de trafic, de revenus ou d’exploitation sont exclues.",
      },
      {
        heading: "Confidentialité et données personnelles",
        body:
          "Chaque partie protège les informations confidentielles reçues dans le cadre du projet et ne les utilise que pour son exécution. Les traitements réalisés par 3h36 Agency pour gérer les demandes, devis, prestations et factures sont décrits dans la Politique de confidentialité. Lorsqu’une prestation implique de traiter des données pour le compte du client, les obligations propres à cette sous-traitance sont précisées par écrit selon le projet.",
      },
      {
        heading: "Force majeure",
        body:
          "Aucune partie n’est responsable d’un retard ou d’une inexécution causé par un événement de force majeure au sens du droit français. La partie concernée informe l’autre dès que possible. Les obligations affectées sont suspendues pendant l’événement ; si celui-ci se prolonge au-delà de trente jours, chacune des parties peut mettre fin aux prestations non exécutées sans indemnité, les travaux déjà réalisés restant dus.",
      },
      {
        heading: "Droit applicable et litiges",
        body:
          "Le contrat est soumis au droit français. Avant toute action, les parties s’efforcent de résoudre leur différend à l’amiable pendant trente jours à compter d’une notification écrite suffisamment détaillée. À défaut d’accord, le litige relève des juridictions françaises compétentes selon les règles de droit commun.",
      },
      {
        heading: "Version des conditions",
        body:
          "La version en vigueur est celle du 20 août 2026. Elle s’applique aux commandes acceptées à compter de cette date. Une modification ultérieure ne s’applique pas rétroactivement à une commande déjà formée sans accord des parties.",
      },
    ],
  },

  "/politique-confidentialite": {
    slug: "politique-confidentialite",
    eyebrow: "Protection des données personnelles",
    title: "Politique de confidentialité",
    description:
      "Cette politique présente les données traitées par le formulaire de contact et, uniquement après accord, par la mesure d’audience du site.",
    seo: {
      title: "Politique de confidentialité | 3h36 Agency",
      description:
        "Informations sur la collecte, l’utilisation, la conservation et l’exercice de vos droits concernant vos données personnelles.",
    },
    sections: [
      {
        heading: "Responsable du traitement et données collectées",
        body:
          "Le responsable du traitement est Loris Ducroux EI, 3h36 Agency, 21 boulevard du Musée, 73000 Chambéry, joignable à contact@3h36agency.fr et au 06 11 15 75 01. Les formulaires recueillent uniquement les informations nécessaires pour comprendre la demande, y répondre et protéger le site contre les abus.",
        bullets: [
          "Identité et coordonnées : nom, entreprise, e-mail et téléphone facultatif",
          "Informations sur le projet : catégorie de besoin et message libre",
          "Données techniques strictement nécessaires à la protection du formulaire contre les abus",
          "Après accord analytics : page consultée, clic vers le contact, étape et résultat du formulaire, sans transmettre les champs saisis",
          "Attribution après accord : page d’entrée, origine du site référent et paramètres UTM autorisés, conservés dans le navigateur pour la session puis joints à la demande ; les valeurs UTM ne sont pas envoyées à Google Analytics",
        ],
      },
      {
        heading: "Finalités et bases légales",
        body:
          "Les données servent à répondre aux demandes, qualifier un projet, préparer et exécuter une prestation, respecter les obligations administratives, assurer la sécurité du site et, uniquement après consentement, mesurer l’audience.",
        bullets: [
          "Mesures précontractuelles pour étudier une demande, établir un diagnostic ou préparer un devis",
          "Intérêt légitime pour sécuriser le site et assurer le suivi raisonnable d’une relation professionnelle",
          "Exécution du contrat pour les données nécessaires à une prestation en cours",
          "Obligation légale pour les données comptables ou administratives concernées",
          "Consentement pour les traceurs et communications qui l’exigent",
        ],
      },
      {
        heading: "Destinataires, conservation et sécurité",
        body:
          "L’accès est limité aux personnes autorisées et aux prestataires nécessaires : Vercel pour l’hébergement, Resend pour l’acheminement des formulaires, Infomaniak pour le domaine et les DNS, et Google Analytics 4 pour la mesure consentie. Selon leurs configurations et sous-traitants, certains traitements peuvent impliquer un transfert hors de l’Espace économique européen, encadré par les mécanismes prévus par la réglementation applicable.",
        bullets: [
          "Demandes et données de prospects : jusqu’à 3 ans après la collecte ou le dernier contact émanant de la personne",
          "Données contractuelles : pendant la relation puis jusqu’à 5 ans à des fins de preuve et de gestion des droits",
          "Factures et pièces comptables : 10 ans conformément aux obligations légales",
          "Journaux techniques de sécurité : au maximum 12 mois, sauf nécessité liée à un incident",
          "Choix analytics mémorisé pendant 6 mois ; attribution locale effacée à la fin de la session ou au retrait",
          "Copie de l’attribution jointe à une demande : même conservation que la demande concernée",
          "Cookies Google Analytics _ga et _ga_* : durée réglée à 6 mois sans prolongation automatique à chaque visite",
          "Données événementielles GA4 : propriété à régler sur 2 mois avant l’activation en production",
        ],
      },
      {
        heading: "Vos droits",
        body:
          "Vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou la portabilité de vos données lorsque ces droits s’appliquent, ainsi que vous opposer à certains traitements ou retirer votre consentement. Écrivez à contact@3h36agency.fr ou à 3h36 Agency, 21 boulevard du Musée, 73000 Chambéry. Une preuve d’identité peut être demandée en cas de doute raisonnable. Une réponse est apportée en principe sous un mois. Vous pouvez également introduire une réclamation auprès de la CNIL.",
      },
      {
        heading: "Mise à jour de la politique",
        body:
          "La présente politique a été mise à jour le 20 août 2026. Elle peut évoluer pour refléter une modification des services, des prestataires ou de la réglementation. La date de mise à jour est alors adaptée sur cette page.",
      },
    ],
    cta: {
      label: "Exercer mes droits",
      href: "/contact",
    },
  },

  "/cookies": {
    slug: "cookies",
    eyebrow: "Vos choix de navigation",
    title: "Gestion des cookies",
    description:
      "Cette page décrit les traceurs réellement prévus pour la mesure du site et la manière de les accepter, les refuser ou modifier votre choix.",
    seo: {
      title: "Gestion des cookies | 3h36 Agency",
      description:
        "Comprenez l’usage des cookies nécessaires et optionnels, puis modifiez vos préférences de consentement à tout moment.",
    },
    sections: [
      {
        heading: "Cookies strictement nécessaires",
        body:
          "Le site mémorise localement votre choix analytics pendant 6 mois afin de ne pas vous solliciter à chaque page. Cette préférence n’est pas utilisée pour mesurer l’audience, établir un profil ou personnaliser une publicité.",
      },
      {
        heading: "Google Analytics 4, uniquement après accord",
        body:
          "Lorsque la propriété Google Analytics 4 est configurée, son script ne se charge qu’après votre acceptation. Il mesure les pages consultées, les clics vers le contact et le démarrage, la réussite ou l’échec technique du formulaire. Les noms, e-mails, téléphones, entreprises et messages saisis ne lui sont jamais envoyés.",
        bullets: [
          "Fournisseur : Google Analytics 4 (Google Ireland Limited)",
          "Cookies possibles : _ga et _ga_*, réglés pour expirer après 6 mois sans prolongation automatique",
          "Attribution commerciale hors GA4 : page d’entrée sans paramètres libres, origine du référent et paramètres UTM autorisés ; stockage local limité à la session, puis copie jointe au formulaire envoyé",
          "Google Signals, personnalisation publicitaire et identifiants marketing désactivés pour ce dispositif",
        ],
      },
      {
        heading: "Accepter, refuser ou changer d’avis",
        body:
          "Vous pouvez accepter ou refuser la mesure avec le même niveau de simplicité. Le bouton « Gérer mes cookies » présent dans le pied de page permet de rouvrir ce choix à tout moment. Un retrait bloque les prochains envois, supprime les cookies Google Analytics accessibles au site et efface l’attribution locale de la session ; il n’efface pas automatiquement une demande déjà reçue.",
      },
    ],
  },
};
