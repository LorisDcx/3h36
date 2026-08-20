import Link from "next/link";
import { contact } from "@/lib/site-data";
import { BatimentDiagnosticForm } from "./BatimentDiagnosticForm";
import { Logo } from "./Header";
import styles from "./batiment-landing.module.css";

const SITE_URL = "https://www.3h36agency.fr";

const diagnosticPoints = [
  {
    number: "01",
    title: "Visibilité locale",
    description: "Ce qui aide — ou empêche — votre entreprise d’être trouvée sur les recherches utiles.",
  },
  {
    number: "02",
    title: "Parcours de demande",
    description: "Les points qui rassurent un prospect et ceux qui rendent le contact inutilement difficile.",
  },
  {
    number: "03",
    title: "Priorités concrètes",
    description: "Les premières actions à privilégier avant d’engager une refonte ou de la publicité.",
  },
] as const;

const deliverables = [
  "8 à 10 pages structurées autour de vos métiers, chantiers et zones",
  "Une architecture et des contenus pensés pour le SEO local",
  "Un formulaire court qui qualifie les demandes utiles",
  "Le suivi des formulaires, des appels et des principaux clics",
  "L’optimisation des informations clés de votre fiche Google Business",
  "30 jours de suivi après la mise en ligne",
] as const;

const faqs = [
  {
    question: "À qui s’adresse ce diagnostic ?",
    answer:
      "Aux artisans et entreprises du bâtiment de 2 à 30 salariés basés en Savoie, qui veulent mieux présenter leur savoir-faire et générer des demandes de devis mieux qualifiées.",
  },
  {
    question: "Que regardez-vous concrètement ?",
    answer:
      "La clarté de votre offre, vos preuves, votre présence locale, le parcours de demande et les freins qui empêchent aujourd’hui un prospect de vous contacter avec les bonnes informations.",
  },
  {
    question: "Le budget inclut-il les campagnes Google Ads ?",
    answer:
      "Non. Le budget de 2 500 € HT couvre la conception du site d’acquisition. Les dépenses publicitaires, licences, productions photo-vidéo et prestations partenaires sont cadrées séparément lorsque nécessaires.",
  },
] as const;

export function BatimentLandingPage() {
  const phoneHref = contact.phone ? `tel:${contact.phone.replace(/[^+\d]/g, "")}` : null;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/site-internet-batiment-savoie#service`,
    name: "Site d’acquisition pour entreprises du bâtiment en Savoie",
    description:
      "Site d’acquisition pour artisans et entreprises du bâtiment en Savoie, avec SEO local, qualification des demandes et mesure des conversions.",
    url: `${SITE_URL}/site-internet-batiment-savoie`,
    areaServed: { "@type": "AdministrativeArea", name: "Savoie" },
    provider: { "@id": `${SITE_URL}/#organization` },
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: "2500",
      description: "Site d’acquisition pour entreprise du bâtiment, à partir de 2 500 € HT.",
    },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <main id="contenu" className={styles.page}>
      <header className={styles.topbar}>
        <Link href="/" className={styles.logo} aria-label="3h36 Agency — Accueil">
          <Logo />
        </Link>
        <div className={styles.topbarContact}>
          {phoneHref ? <a href={phoneHref}>{contact.phone}</a> : null}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </header>

      <section className={styles.hero} aria-labelledby="batiment-hero-title">
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Artisans & entreprises du bâtiment · Savoie</p>
            <h1 id="batiment-hero-title">
              3 priorités pour obtenir de meilleures <em>demandes de devis.</em>
            </h1>
            <p className={styles.lead}>
              Nous regardons votre présence locale, votre site si vous en avez un et votre parcours de contact.
            </p>
            <p className={styles.heroReassurance}>Réponse personnelle sous un jour ouvré · Sans engagement</p>
          </div>

          <div id="diagnostic" className={styles.formColumn}>
            <BatimentDiagnosticForm />
          </div>

          <p className={styles.priceNote}>
            <strong>Un site d’acquisition démarre à 2 500 € HT.</strong>
            <span>Le diagnostic est offert ; le devis dépend ensuite du périmètre réel.</span>
          </p>
        </div>
      </section>

      <section className={styles.diagnosticSection} aria-labelledby="diagnostic-points-title">
        <div className={styles.sectionIntro}>
          <p>Le diagnostic en bref</p>
          <h2 id="diagnostic-points-title">Trois points pour savoir où agir en premier.</h2>
        </div>
        <div className={styles.pointGrid}>
          {diagnosticPoints.map((point) => (
            <article className={styles.pointCard} key={point.title}>
              <span>{point.number}</span>
              <h3>{point.title}</h3>
              <p>{point.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.detailsSection} aria-labelledby="batiment-details-title">
        <div className={styles.detailsIntro}>
          <p>Avant de laisser vos coordonnées</p>
          <h2 id="batiment-details-title">Les détails, seulement si vous en avez besoin.</h2>
          <p>
            Le premier échange permet de vérifier le besoin. Le périmètre, les responsabilités et les coûts tiers sont
            ensuite détaillés dans une proposition claire.
          </p>
        </div>

        <div className={styles.detailsList}>
          <details>
            <summary>À qui s’adresse cette démarche&nbsp;?</summary>
            <p>{faqs[0].answer}</p>
          </details>
          <details>
            <summary>Que regardons-nous dans le diagnostic&nbsp;?</summary>
            <p>{faqs[1].answer}</p>
          </details>
          <details>
            <summary>Ce qui est compris dans un site d’acquisition</summary>
            <ul className={styles.deliverables}>
              {deliverables.map((deliverable) => (
                <li key={deliverable}>{deliverable}</li>
              ))}
            </ul>
          </details>
          <details>
            <summary>Les campagnes Google Ads sont-elles incluses&nbsp;?</summary>
            <p>{faqs[2].answer}</p>
          </details>
        </div>

        <Link href="/realisations" className={styles.proofLink}>
          Voir les réalisations livrées par 3h36 <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <footer className={styles.footer}>
        <Logo />
        <p>Agence web, image et acquisition basée en Savoie.</p>
        <div>
          <Link href="/politique-confidentialite">Confidentialité</Link>
          <Link href="/conditions-generales-vente">CGV</Link>
          <Link href="/mentions-legales">Mentions légales</Link>
        </div>
      </footer>

      {[serviceSchema, faqSchema].map((schema, index) => (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} key={index} />
      ))}
    </main>
  );
}
