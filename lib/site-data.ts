export type NavigationItem = {
  label: string;
  href: string;
};

export type Offer = {
  id: "one-page" | "site-vitrine" | "site-acquisition" | "solutions-metiers";
  title: string;
  description: string;
  price: string;
  badge?: string;
  features: readonly string[];
  timeline: string;
  cta: NavigationItem;
};

export type ApproachPillar = {
  title: string;
  description: string;
  points: readonly string[];
};

export type ProjectSlug =
  | "plum"
  | "urgeza"
  | "aviszen"
  | "delco-ink"
  | "wildeye"
  | "cramdesk";

export type Project = {
  slug: ProjectSlug;
  name: string;
  sector: string;
  type: string;
  context: string;
  objective: string;
  solution: string;
  levers: readonly string[];
  status: "En ligne";
  href: string;
  image: string;
  imageAlt: string;
  tone: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type MonthlyPlan = {
  id: "technique" | "visibilite" | "acquisition";
  name: string;
  price: string;
  description: string;
  features: readonly string[];
  note?: string;
  published: boolean;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FooterLinkGroup = {
  title: string;
  links: readonly NavigationItem[];
};

export type ContactDetails = {
  email: string;
  phone: string;
  location: string;
  note: string;
};

export const navigation = [
  { label: "Solutions", href: "/services" },
  { label: "Secteurs", href: "/secteurs" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Ressources", href: "/ressources" },
  { label: "Agence", href: "/a-propos" },
] as const satisfies readonly NavigationItem[];

export const clientMarks = [
  { name: "Plum", slug: "plum", image: "/images/clients/plum-logo-sm.webp" },
  { name: "URGEZA", slug: "urgeza", wordmark: "URGEZA" },
  { name: "AvisZen", slug: "aviszen", image: "/images/clients/aviszen-logo-sm.webp" },
  { name: "Delco Ink", slug: "delco-ink", image: "/images/clients/delco-ink-logo.webp" },
  { name: "WildEye", slug: "wildeye", wordmark: "WildEye" },
  { name: "CramDesk", slug: "cramdesk", image: "/images/clients/cramdesk-logo-sm.webp", wordmark: "CramDesk" },
] as const;

export const expertises = [
  {
    id: "strategie",
    number: "01",
    title: "Stratégie & pilotage",
    lead: "Décider quoi faire, dans quel ordre et avec quels moyens.",
    description:
      "Nous clarifions les offres à développer, les publics à toucher et les moyens disponibles. Le cadrage fixe les étapes, les décisions et les indicateurs à suivre.",
    deliverables: ["Audit et priorités", "Feuille de route et budget", "Coordination et suivi"],
    image: "/images/expertises/strategy-v2.webp",
    imageAlt: "Atelier de stratégie composé de cartes, repères et fils convergeant vers une direction commune",
    visualLabel: "Cadrer avant de produire",
    link: { href: "/strategie-digitale-savoie", label: "Stratégie digitale et pilotage" },
  },
  {
    id: "digital",
    number: "02",
    title: "Sites & outils digitaux",
    lead: "Transformer un besoin métier en expérience claire.",
    description:
      "Du site vitrine à l’outil métier, nous concevons la structure, les parcours, l’interface et le développement comme un ensemble lisible.",
    deliverables: ["UX et arborescence", "Design d’interface", "Développement responsive"],
    image: "/images/projects/aviszen-home-web.webp",
    imageAlt: "Interface AvisZen avec son générateur de réponses aux avis",
    visualLabel: "Voir l’étude de cas AvisZen",
    proof: "/realisations/aviszen",
    link: { href: "/creation-site-internet-chambery", label: "Création et refonte de sites" },
  },
  {
    id: "acquisition",
    number: "03",
    title: "SEO, SEA & acquisition",
    lead: "Transformer les recherches en demandes utiles.",
    description:
      "Nous travaillons le référencement naturel et pilotons les campagnes Google Ads. Pages d’atterrissage, suivi des conversions et qualité des demandes guident les décisions de budget.",
    deliverables: ["Référencement naturel et local", "Campagnes Google Ads (SEA)", "Pages d’atterrissage et conversions", "Coût et qualité des contacts"],
    image: "/images/expertises/acquisition-v2.webp",
    imageAlt: "Système de mesure abstrait représentant une progression maîtrisée de l’acquisition",
    visualLabel: "Mesurer ce qui compte",
    link: { href: "/gestion-google-ads", label: "Gestion des campagnes Google Ads" },
  },
] as const;

export const offers: readonly Offer[] = [
  {
    id: "one-page",
    title: "One page",
    description:
      "Une page claire et rapide pour présenter une activité, une offre ou un lancement et faciliter le premier contact.",
    price: "À partir de 600 € HT",
    features: [
      "Cadrage du message et de la structure",
      "Une page responsive sur mesure",
      "Formulaire et appels à l’action",
      "Socle SEO et mesure d’audience",
      "Mise en ligne et prise en main",
    ],
    timeline: "1 semaine",
    cta: { label: "Découvrir l’offre", href: "/one-page" },
  },
  {
    id: "site-vitrine",
    title: "Site vitrine",
    description:
      "Une présence claire et crédible pour présenter l’activité, les services et faciliter la prise de contact.",
    price: "À partir de 1 200 € HT",
    features: [
      "Cadrage et arborescence",
      "Jusqu’à 5 pages",
      "Design responsive sur mesure",
      "Socle SEO et mesure d’audience",
      "Mise en ligne et prise en main",
    ],
    timeline: "1 à 2 semaines",
    cta: { label: "Découvrir l’offre", href: "/site-vitrine" },
  },
  {
    id: "site-acquisition",
    title: "Site acquisition",
    description:
      "Un dispositif plus complet pour être trouvé, guider vers l’action et mesurer les demandes obtenues.",
    price: "À partir de 2 500 € HT",
    badge: "Le plus orienté résultats",
    features: [
      "Cadrage marketing",
      "8 à 10 pages orientées conversion",
      "SEO local et landing pages",
      "Formulaires qualifiants et tracking",
      "Suivi pendant 30 jours",
    ],
    timeline: "2 à 3 semaines",
    cta: { label: "Voir le périmètre", href: "/site-acquisition" },
  },
  {
    id: "solutions-metiers",
    title: "Outil métier",
    description:
      "Un portail, configurateur, tableau de bord ou workflow conçu autour de votre manière de travailler.",
    price: "Sur devis",
    features: [
      "Analyse du processus actuel",
      "Définition d’un MVP",
      "Prototype et tests d’usage",
      "Développement sur mesure",
      "Déploiement et évolutions",
    ],
    timeline: "Délai défini après cadrage",
    cta: { label: "Étudier le besoin", href: "/solutions-metiers" },
  },
];

export const approachPillars = [
  {
    title: "Comprendre",
    description: "Partir de l’activité, des publics et des contraintes réelles.",
    points: ["Écoute", "Audit", "Objectifs", "Priorités"],
  },
  {
    title: "Aligner",
    description: "Partager une direction, un périmètre et des critères de réussite.",
    points: ["Stratégie", "Périmètre", "Planning", "Validation"],
  },
  {
    title: "Produire",
    description: "Faire travailler les expertises ensemble, avec des points de décision clairs.",
    points: ["Design", "Contenus", "Développement", "Recette"],
  },
  {
    title: "Lancer & améliorer",
    description: "Mettre en ligne, transmettre et faire évoluer à partir des retours utiles.",
    points: ["Lancement", "Formation", "Mesure", "Évolution"],
  },
] as const satisfies readonly ApproachPillar[];

export const projects = [
  {
    slug: "plum",
    name: "Plum",
    sector: "Création de contenu",
    type: "Outil éditorial",
    context: "Les créateurs et petites équipes dispersent souvent idées, brouillons, médias, calendrier et statistiques entre plusieurs outils.",
    objective: "Réunir tout le cycle éditorial dans une expérience légère, de l’idée au contenu publié.",
    solution: "Un espace éditorial doux et direct qui associe boîte à idées, calendrier, création assistée, médias, publication et analyse.",
    levers: ["Produit", "Identité", "UX/UI", "Développement"],
    status: "En ligne",
    href: "https://plum-dun-six.vercel.app/",
    image: "/images/projects/plum-home-web.webp",
    imageAlt: "Aperçu du site Plum",
    tone: "plum",
  },
  {
    slug: "urgeza",
    name: "URGEZA",
    sector: "Outdoor",
    type: "E-commerce",
    context: "Une jeune marque devait réunir pêche, terrain et quotidien dans un univers cohérent, technique mais facile à porter.",
    objective: "Installer une présence crédible dès la première capsule et guider sans friction vers les collections.",
    solution: "Une boutique Shopify mobile-first articulée autour de l’univers Fishing × Terrain, des usages et des détails produit.",
    levers: ["E-commerce", "Direction visuelle", "Mobile", "Contenus"],
    status: "En ligne",
    href: "https://urgeza.com/",
    image: "/images/projects/urgeza-hero.webp",
    imageAlt: "Univers de la marque outdoor URGEZA",
    tone: "stone",
  },
  {
    slug: "aviszen",
    name: "AvisZen",
    sector: "E-réputation locale",
    type: "Plateforme SaaS",
    context: "Les entreprises locales doivent répondre rapidement aux avis sans perdre leur ton ni aggraver une situation sensible.",
    objective: "Réunir génération contextualisée, validation humaine, collecte d’avis et contenu local dans une expérience simple.",
    solution: "Un écosystème d’e-réputation avec générateur de réponses, Inbox avec garde-fous, QR codes et hubs SEO locaux.",
    levers: ["Produit", "UX/UI", "Développement", "SEO"],
    status: "En ligne",
    href: "https://www.monaviszen.fr/",
    image: "/images/projects/aviszen-home-web.webp",
    imageAlt: "Aperçu du site AvisZen",
    tone: "sky",
  },
  {
    slug: "delco-ink",
    name: "Delco Ink",
    sector: "Tatouage · Chambéry",
    type: "Site éditorial",
    context: "Un studio privé à Cognin devait présenter une pratique très visuelle et rassurer avant le premier rendez-vous.",
    objective: "Faire ressentir l’univers blackwork, manga et pop culture tout en clarifiant le processus et le contact.",
    solution: "Un site immersif réunissant galerie filtrable, flashs, spécialités, processus, informations pratiques et formulaire de projet.",
    levers: ["Direction visuelle", "Site", "Galerie", "SEO local"],
    status: "En ligne",
    href: "https://www.delco-ink.fr/",
    image: "/images/projects/delco-ink-home-web.webp",
    imageAlt: "Aperçu du site Delco Ink",
    tone: "sage",
  },
  {
    slug: "wildeye",
    name: "WildEye",
    sector: "Nature & sciences citoyennes",
    type: "Application cartographique",
    context: "Des observations naturalistes dispersées devaient devenir explorables sans exposer les localisations sensibles.",
    objective: "Réunir plusieurs sources de données et les contributions citoyennes dans une carte accessible et maîtrisée.",
    solution: "Une interface cartographique avec recherche, filtres, clusters, dépôt d’observation, confidentialité et modération.",
    levers: ["Produit", "Cartographie", "Interface", "Données"],
    status: "En ligne",
    href: "https://wild-eye-theta.vercel.app/",
    image: "/images/projects/wildeye-home-web.webp",
    imageAlt: "Aperçu de l’application WildEye",
    tone: "moss",
  },
  {
    slug: "cramdesk",
    name: "CramDesk",
    sector: "Éducation",
    type: "Produit SaaS",
    context: "Avant un examen, les étudiants doivent repérer puis retenir les notions clés de leurs cours.",
    objective: "Montrer aux étudiants ce qu’ils pourront faire avec leur cours avant même de déposer un fichier.",
    solution: "Sur la page d’accueil, un cours de biologie permet de passer de la synthèse aux cartes de révision puis au quiz.",
    levers: ["Positionnement", "Parcours", "UX/UI", "Landing SaaS"],
    status: "En ligne",
    href: "https://www.cramdesk.com/",
    image: "/images/projects/cramdesk-atelier.webp",
    imageAlt: "Accueil de CramDesk avec la zone de dépôt du cours en PDF",
    tone: "orange",
  },
] as const satisfies readonly Project[];

export const processSteps = [
  { number: "01", title: "Comprendre", description: "Un premier échange et un cadrage pour cerner l’activité, les publics, le besoin et les contraintes." },
  { number: "02", title: "Aligner", description: "Une direction, un périmètre, un planning et des points de validation partagés avant la production." },
  { number: "03", title: "Produire", description: "Les expertises nécessaires avancent ensemble, avec des décisions visibles et des livrables testables." },
  { number: "04", title: "Lancer & améliorer", description: "Recette, mise en ligne, transmission puis évolutions guidées par les usages et les données disponibles." },
] as const satisfies readonly ProcessStep[];

export const monthlyPlans = [
  {
    id: "technique",
    name: "Suivi technique",
    price: "99 € HT / mois",
    description: "Pour garder un site surveillé, sauvegardé et maintenu dans le temps.",
    features: ["Hébergement et sauvegardes", "Surveillance", "Maintenance de sécurité", "Petites corrections cadrées"],
    note: "Périmètre et engagement précisés dans la proposition.",
    published: true,
  },
  {
    id: "visibilite",
    name: "Visibilité",
    price: "290 € HT / mois",
    description: "Pour faire progresser régulièrement les contenus et la présence dans les recherches.",
    features: ["Socle technique", "Suivi SEO", "Optimisation locale", "Contenu ou page prioritaire", "Point de pilotage"],
    note: "Aucune position sur Google ne peut être garantie.",
    published: true,
  },
  {
    id: "acquisition",
    name: "Acquisition",
    price: "490 € HT / mois",
    description: "Pour piloter campagnes, conversions et améliorations des pages d’atterrissage.",
    features: ["Tracking des conversions", "Pilotage SEA", "Optimisation des campagnes", "Recommandations de pages", "Reporting utile"],
    note: "Le budget média est distinct et payé directement à la régie.",
    published: true,
  },
] as const satisfies readonly MonthlyPlan[];

export const projectCommitments = [
  {
    title: "Un périmètre et un budget lisibles",
    description: "Livrables, étapes et coûts externes sont définis avant de commencer.",
  },
  {
    title: "Vos comptes à votre nom",
    description: "Vous gardez l’accès à votre domaine, à vos comptes publicitaires et à vos données de mesure.",
  },
] as const;

export const faqItems = [
  {
    question: "Combien coûte un projet avec 3h36 agency ?",
    answer: "Le one page démarre à 600 € HT, le site vitrine à 1 200 € HT, le site d’acquisition à 2 500 € HT et les outils métiers sont chiffrés après cadrage. Toute proposition détaille le périmètre, les options et les coûts tiers éventuels.",
  },
  {
    question: "Avec qui vais-je travailler ?",
    answer: "Loris Ducroux est votre interlocuteur pour la stratégie, le web et l’acquisition. Il suit avec vous le périmètre, le budget et les décisions du premier échange au suivi du projet.",
  },
  {
    question: "Combien de temps faut-il prévoir ?",
    answer: "Comptez généralement une semaine pour un one page, une à deux semaines pour un site vitrine et deux à trois semaines pour un site d’acquisition. Un outil métier fait l’objet d’un planning spécifique.",
  },
  {
    question: "Pouvez-vous reprendre un site ou un compte Google Ads existant ?",
    answer: "Oui. Nous examinons les pages, les campagnes et la mesure disponibles pour décider ce qui mérite d’être conservé ou amélioré. Votre compte et son historique restent à votre nom.",
  },
  {
    question: "Qui fournit les textes et les images ?",
    answer: "Vous fournissez les informations métier et les visuels que vous pouvez publier. Nous définissons les éléments nécessaires à chaque page et intégrons les ressources validées au site.",
  },
  {
    question: "Comment sont facturées les campagnes Google Ads ?",
    answer: "Le budget publicitaire est payé directement à Google depuis votre compte. Le cadrage, le suivi des conversions et le pilotage des campagnes sont chiffrés séparément.",
  },
  {
    question: "Le référencement est-il inclus ?",
    answer: "Chaque site comprend un socle technique. Le travail éditorial, local ou continu dépend ensuite de l’offre et des objectifs. Aucune position précise dans Google n’est promise.",
  },
  {
    question: "Pouvez-vous garantir un nombre de demandes ?",
    answer: "Non. Nous mettons en place une stratégie, des parcours et une mesure sérieuse, mais un volume de demandes dépend aussi du marché, de l’offre, du budget et du temps. Les hypothèses et limites sont rendues explicites.",
  },
  {
    question: "Est-ce que je reste propriétaire du site ?",
    answer: "Oui, dans le cadre prévu au contrat. Les accès, comptes et livrables concernés vous sont transmis. Les éventuelles licences ou services tiers sont identifiés séparément.",
  },
  {
    question: "Un abonnement est-il obligatoire ?",
    answer: "Non. Les accompagnements mensuels sont proposés lorsque maintenance, visibilité ou acquisition justifient un suivi. Ils ne sont pas une condition cachée à la livraison du projet.",
  },
  {
    question: "Travaillez-vous uniquement en Savoie ?",
    answer: "L’agence est basée à Chambéry, en Savoie, et accompagne aussi des projets à distance. Le rythme des échanges est fixé au démarrage.",
  },
  {
    question: "Le paiement peut-il être échelonné ?",
    answer: "Oui. Les projets sont généralement réglés par étapes liées au lancement, aux validations et à la mise en ligne. Le calendrier exact figure dans la proposition.",
  },
] as const satisfies readonly FaqItem[];

export const footerLinks = [
  {
    title: "Explorer",
    links: [
      { label: "Tous les services", href: "/services" },
      { label: "Secteurs accompagnés", href: "/secteurs" },
      { label: "Réalisations", href: "/realisations" },
      { label: "Ressources", href: "/ressources" },
    ],
  },
  {
    title: "Expertises",
    links: [
      { label: "Stratégie et pilotage", href: "/strategie-digitale-savoie" },
      { label: "Sites et outils digitaux", href: "/services#offres-web" },
      { label: "Référencement SEO", href: "/referencement-seo" },
      { label: "Google Ads (SEA)", href: "/gestion-google-ads" },
    ],
  },
  {
    title: "3h36 Agency",
    links: [
      { label: "À propos", href: "/a-propos" },
      { label: "Notre méthode", href: "/methode" },
      { label: "Accompagnement", href: "/accompagnement" },
      { label: "Contact", href: "/contact" },
      { label: "Mentions légales", href: "/mentions-legales" },
      { label: "CGV", href: "/conditions-generales-vente" },
      { label: "Confidentialité", href: "/politique-confidentialite" },
    ],
  },
] as const satisfies readonly FooterLinkGroup[];

export const contact = {
  email: "contact@3h36agency.fr",
  phone: "06 11 15 75 01",
  location: "Savoie",
  note: "Projets locaux et à distance.",
} as const satisfies ContactDetails;
