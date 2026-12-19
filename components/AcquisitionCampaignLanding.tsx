import Link from "next/link";
import { contact } from "@/lib/site-data";
import { BatimentDiagnosticForm } from "./BatimentDiagnosticForm";
import { Logo } from "./Header";
import styles from "./batiment-landing.module.css";

const scenarios = [
  {
    number: "01",
    label: "On garde",
    title: "Votre site fait déjà le travail",
    description: "Nous le conservons et travaillons uniquement ce qui manque à l’acquisition.",
  },
  {
    number: "02",
    label: "On corrige",
    title: "Le parcours bloque les contacts",
    description: "Nous améliorons uniquement la page ou l’étape qui freine les demandes.",
  },
  {
    number: "03",
    label: "On refait si nécessaire",
    title: "La base vous limite réellement",
    description: "Une refonte n’est proposée que si l’existant empêche vraiment d’avancer.",
  },
] as const;

const caseExamples = [
  {
    name: "Delco Ink",
    label: "SEO local · Acquisition",
    result: "Un site construit autour d’une recherche locale",
    description: "Pages de spécialités, galerie et demande de rendez-vous pour un studio de tatouage près de Chambéry.",
    href: "/realisations/delco-ink",
  },
  {
    name: "AvisZen",
    label: "SEO · Architecture de contenu",
    result: "Une architecture SEO pour un outil métier",
    description: "Des pages par métier et des parcours de découverte organisés autour de l’e-réputation locale.",
    href: "/realisations/aviszen",
  },
  {
    name: "URGEZA",
    label: "E-commerce · SEO · Conversion",
    result: "Une boutique en ligne conçue pour le mobile",
    description: "Une boutique Shopify organisée par collections, usages et informations produit.",
    href: "/realisations/urgeza",
  },
] as const;

const pilotItems = [
  "1 prestation et 1 zone commerciale",
  "1 campagne Google Search",
  "1 à 2 groupes d’annonces",
  "Suivi des formulaires et appels",
  "Optimisation de votre page ou création d’une page dédiée",
  "Formulaire conçu pour filtrer les demandes",
  "Optimisations pendant 30 jours",
  "Bilan final et recommandations",
] as const;

const journeySteps = [
  {
    eyebrow: "Étape 1 · Gratuit",
    title: "Diagnostic, 15 à 30 min",
    description: "Nous vérifions s’il existe une opportunité suffisamment claire pour mériter un test.",
  },
  {
    eyebrow: "Étape 2",
    title: "Pilote d’acquisition, 30 jours",
    description: "Nous construisons, lançons et optimisons le test sur une prestation et une zone précises.",
  },
  {
    eyebrow: "Étape 3",
    title: "Vous décidez",
    description: "À partir des données obtenues, vous pouvez poursuivre, améliorer le dispositif ou simplement vous arrêter avec un cap clair.",
  },
] as const;

export function AcquisitionCampaignLanding() {
  const phoneHref = contact.phone ? `tel:${contact.phone.replace(/[^+\d]/g, "")}` : null;

  return (
    <main id="contenu" className={styles.page}>
      <section className={styles.hero} aria-labelledby="acquisition-hero-title">
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={`${styles.heroGrid} ${styles.campaignHeroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={`${styles.eyebrow} ${styles.launchEyebrow}`}><span aria-hidden="true" /> Pilote Google Ads en Savoie</p>
            <h1 id="acquisition-hero-title">
              Recevez-vous vraiment les bonnes <em>demandes de devis&nbsp;?</em>
            </h1>
            <p className={styles.lead}>
              En 15 à 30 minutes, nous regardons comment vos prospects vous trouvent, ce qui fonctionne déjà et ce qui
              freine les demandes. Vous repartez avec des priorités concrètes, sans obligation de refaire votre site.
            </p>
            <div className={styles.heroLaunchNote}>
              <strong>690 € HT pour 30 jours de pilotage au tarif de lancement.</strong>
              <span>Le diagnostic permet de vérifier la pertinence du pilote et les disponibilités.</span>
            </div>
            <ul className={styles.signalRow} aria-label="Les engagements du diagnostic">
              <li>15 à 30 min</li>
              <li>Gratuit</li>
              <li>Sans engagement</li>
              <li>Retour personnalisé sous 24 h</li>
            </ul>
          </div>

          <div className={styles.formColumn}>
            <BatimentDiagnosticForm />
          </div>
        </div>
      </section>

      <section className={styles.diagnosticSection} aria-labelledby="existing-site-title">
        <div className={styles.sectionIntro}>
          <p>Vous avez déjà un site&nbsp;?</p>
          <h2 id="existing-site-title">Tant mieux. Nous ne le refaisons pas par principe.</h2>
        </div>
        <div className={styles.pointGrid}>
          {scenarios.map((scenario) => (
            <article className={styles.pointCard} key={scenario.title}>
              <span>{scenario.number} · {scenario.label}</span>
              <h3>{scenario.title}</h3>
              <p>{scenario.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.proofSection} aria-labelledby="proof-title">
        <div className={styles.proofIntro}>
          <h2 id="proof-title">Trois réalisations web et SEO à consulter</h2>
        </div>
        <div className={styles.resultGrid}>
          {caseExamples.map((proof) => (
            <article className={styles.resultCard} key={proof.name}>
              <div className={styles.resultCardTop}>
                <span>{proof.label}</span>
                <strong className={styles.resultProject}>{proof.name}</strong>
              </div>
              <h3>{proof.result}</h3>
              <p>{proof.description}</p>
              <Link className="text-link" href={proof.href}>Étude de cas {proof.name} <span aria-hidden="true">↗</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.detailsSection} aria-labelledby="pilot-title">
        <div className={styles.detailsIntro}>
          <p>Si le potentiel est là</p>
          <h2 id="pilot-title">30 jours pour savoir si Google mérite votre budget.</h2>
          <p>
            Nous testons une prestation, une zone et une hypothèse d’acquisition concrète. Au bout de 30 jours, vous
            savez ce qui a attiré des contacts, quelles demandes étaient réellement intéressantes et ce qu’il est pertinent de faire ensuite.
          </p>
        </div>

        <ol className={styles.journeyGrid} aria-label="Les trois étapes de l’accompagnement">
          {journeySteps.map((journey) => (
            <li className={styles.journeyStep} key={journey.title}>
              <span>{journey.eyebrow}</span>
              <strong>{journey.title}</strong>
              <p>{journey.description}</p>
            </li>
          ))}
        </ol>

        <aside className={styles.pilotCard} aria-label="Pilote d’acquisition locale">
          <div className={styles.pilotHeading}>
            <p>Offre de lancement en Savoie</p>
            <h3>Pilote d’acquisition locale</h3>
            <p className={styles.pilotContext}>Le pilote porte sur une prestation et une zone. Il comprend la mise en place, le suivi et le bilan de la campagne.</p>
          </div>
          <div className={styles.pilotPrice}>
            <span>Tarif de lancement</span>
            <strong>690 € HT</strong>
            <small>pour 30 jours · sans engagement</small>
          </div>
          <div className={styles.pilotScope}>
            <p>Ce que nous mettons en place</p>
            <ul className={styles.deliverables}>
              {pilotItems.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className={styles.pilotOutcome}>
            <p>À la fin des 30 jours</p>
            <strong>Vous savez où investir ensuite.</strong>
            <span>Vous savez ce qui fonctionne, ce qui ne fonctionne pas et quelles demandes valent réellement votre temps. Vous gardez les données, les éléments mis en place et nos recommandations. Vous restez libre de poursuivre avec 3h36 ou de vous arrêter là.</span>
            <div className={styles.pilotLimits}>
              <small>Non inclus dans les 690 € HT</small>
              <p>Refonte complète, accompagnement SEO, refonte de la fiche Google, CRM, automatisations complexes, prestations ou zones supplémentaires.</p>
            </div>
          </div>
          <div className={styles.pilotFooter}>
            <p className={styles.pilotFinePrint}>
              Budget publicitaire Google non inclus et payé directement à Google. Aucun volume de demandes n’est garanti.
            </p>
            <div className={styles.pilotFooterAction}>
              <Link href="#diagnostic" className={styles.pilotCta}>Vérifier si le pilote est pertinent</Link>
            </div>
          </div>
        </aside>
      </section>

      <section className={styles.detailsSection} aria-labelledby="campaign-faq-title">
        <div className={styles.detailsIntro}>
          <p>Questions courantes</p>
          <h2 id="campaign-faq-title">Juste les réponses utiles avant de commencer.</h2>
        </div>
        <div className={styles.detailsList}>
          <details>
            <summary>Mon site actuel peut-il suffire&nbsp;?</summary>
            <p>Oui. Nous privilégions toujours l’existant lorsqu’il peut faire le travail.</p>
          </details>
          <details>
            <summary>Quel budget Google prévoir&nbsp;?</summary>
            <p>Il dépend du métier, de la zone et du coût des recherches. Nous l’estimons avant le lancement et ne lançons pas si le budget ne permet pas d’obtenir des données utiles.</p>
          </details>
          <details>
            <summary>Pouvez-vous garantir des demandes&nbsp;?</summary>
            <p>Non. Nous garantissons un dispositif mesurable et un bilan transparent, jamais un volume artificiel avant d’avoir testé le marché.</p>
          </details>
          <details>
            <summary>Suis-je engagé après les 30 jours&nbsp;?</summary>
            <p>Non. Vous conservez les données de campagne, la mesure des conversions installée sur vos outils, le bilan et nos recommandations.</p>
          </details>
          <details>
            <summary>Que se passe-t-il après&nbsp;?</summary>
            <p>Vous pouvez arrêter, ajuster ou poursuivre. Si le test justifie un suivi, nous définissons ensemble le périmètre. Consultez le <Link href="/accompagnement">forfait d’acquisition mensuel</Link> pour connaître le tarif et les prestations du suivi standard.</p>
          </details>
          <details>
            <summary>Pourquoi le premier mois coûte-t-il 690 €&nbsp;?</summary>
            <p>Parce qu’il ne s’agit pas uniquement de gérer une campagne existante. Le premier mois comprend le cadrage, la création de la campagne, la mesure des conversions, l’optimisation de votre page ou la création d’une page dédiée, le suivi des demandes et 30 jours d’optimisation. Si le canal mérite ensuite d’être poursuivi, l’accompagnement récurrent est proposé séparément.</p>
          </details>
        </div>
        <aside className={styles.finalCta}>
          <div>
            <p>Avant de refaire quoi que ce soit</p>
            <h2>Votre site est peut-être déjà suffisant. Vérifions-le.</h2>
            <span>Quelques minutes suffisent. Nous vous dirons ce que nous conserverions, ce que nous corrigerions et si un test d’acquisition paraît pertinent.</span>
          </div>
          <div className={styles.finalActions}>
            <Link href="#diagnostic" className={styles.pilotCta}>Recevoir mon diagnostic offert</Link>
            {phoneHref ? <a href={phoneHref}>ou appeler le {contact.phone}</a> : null}
          </div>
        </aside>
      </section>

      <nav className={styles.mobileSticky} aria-label="Actions rapides">
        <Link href="#diagnostic">Diagnostic offert</Link>
        {phoneHref ? <a href={phoneHref}>Appeler</a> : null}
      </nav>

      <footer className={styles.footer}>
        <Logo />
        <p>Agence web, SEO et Google Ads basée à Chambéry.</p>
        <div>
          <Link href="/politique-confidentialite">Confidentialité</Link>
          <Link href="/conditions-generales-vente">CGV</Link>
          <Link href="/mentions-legales">Mentions légales</Link>
        </div>
      </footer>
    </main>
  );
}
