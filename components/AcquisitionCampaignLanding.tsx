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

const proofResults = [
  {
    name: "Delco Ink",
    label: "SEO local · Acquisition",
    metric: "+300 %",
    result: "de visibilité organique",
    description: "Des pages alignées sur le métier et les recherches locales à Chambéry.",
    badge: "Top 10 moyen · “tatoueur Chambéry”",
  },
  {
    name: "AvisZen",
    label: "SEO · Architecture de contenu",
    metric: "500+",
    result: "pages apparues dans Google",
    description: "Une architecture SEO conçue pour couvrir progressivement des centaines de recherches liées aux avis et à l’e-réputation.",
    badge: "506 pages remontées dans Search Console",
  },
  {
    name: "URGEZA",
    label: "E-commerce · SEO · Conversion",
    metric: "SEO + E-commerce",
    result: "pensés ensemble dès le lancement",
    description: "Une boutique conçue pour être trouvée et guider vers l’achat dès son lancement.",
    badge: "Premières ventes dès le lancement",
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
            <p className={`${styles.eyebrow} ${styles.launchEyebrow}`}><span aria-hidden="true" /> Offre de lancement · 5 pilotes disponibles en Savoie</p>
            <h1 id="acquisition-hero-title">
              Recevez-vous vraiment les bonnes <em>demandes de devis&nbsp;?</em>
            </h1>
            <p className={styles.lead}>
              En 15 à 30 minutes, nous regardons comment vos prospects vous trouvent, ce qui fonctionne déjà et ce qui
              freine les demandes. Vous repartez avec des priorités concrètes, sans obligation de refaire votre site.
            </p>
            <div className={styles.heroLaunchNote}>
              <strong>5 entreprises seront accompagnées au tarif de lancement de 690 € HT pour 30 jours.</strong>
              <span>Chaque pilote est suivi individuellement. Une fois les cinq places attribuées, l’offre de lancement prend fin.</span>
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
          <p>Des résultats sur des problématiques différentes</p>
          <h2 id="proof-title">Une présence digitale doit produire quelque chose.</h2>
        </div>
        <div className={styles.resultGrid}>
          {proofResults.map((proof) => (
            <article className={styles.resultCard} key={proof.name}>
              <div className={styles.resultCardTop}>
                <span>{proof.label}</span>
                <strong className={styles.resultProject}>{proof.name}</strong>
              </div>
              <strong className={proof.metric === "SEO + E-commerce" ? styles.metricStacked : undefined}>
                {proof.metric === "SEO + E-commerce" ? <>SEO +<br />E-commerce</> : proof.metric}
              </strong>
              <h3>{proof.result}</h3>
              <p>{proof.description}</p>
              <small>{proof.badge}</small>
            </article>
          ))}
        </div>
        <p className={styles.proofMethod}>Données issues de Search Console et des outils analytics des projets. Les résultats présentés correspondent aux périodes observées et ne constituent pas une garantie de performance future.</p>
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
            <p>Offre de lancement · 5 entreprises en Savoie</p>
            <h3>Pilote d’acquisition locale</h3>
            <p className={styles.pilotContext}>Pour le lancement de cette formule, nous ouvrons cinq accompagnements suivis individuellement avant de passer au tarif standard.</p>
          </div>
          <div className={styles.pilotPrice}>
            <span>5 places au tarif de lancement</span>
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
              <p>Refonte complète, SEO éditorial, Google Business complet, photo ou branding, CRM et automatisations complexes, multiples prestations ou zones.</p>
            </div>
          </div>
          <div className={styles.pilotFooter}>
            <p className={styles.pilotFinePrint}>
              Budget publicitaire Google non inclus et payé directement à Google. Aucun volume de demandes n’est garanti.
            </p>
            <div className={styles.pilotFooterAction}>
              <Link href="#diagnostic" className={styles.pilotCta}>Vérifier si le pilote est pertinent <span aria-hidden="true">→</span></Link>
              <small>Places attribuées au fur et à mesure des diagnostics validés.</small>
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
            <p>Vous pouvez arrêter, ajuster ou poursuivre. Pour un petit compte local, la gestion Google Ads démarre à 290 € HT par mois. L’accompagnement à 690 € HT par mois est réservé aux dispositifs plus complets.</p>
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
            <Link href="#diagnostic" className={styles.pilotCta}>Recevoir mon diagnostic offert <span aria-hidden="true">→</span></Link>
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
        <p>Agence web, image et acquisition basée en Savoie.</p>
        <div>
          <Link href="/politique-confidentialite">Confidentialité</Link>
          <Link href="/mentions-legales">Mentions légales</Link>
        </div>
      </footer>
    </main>
  );
}
