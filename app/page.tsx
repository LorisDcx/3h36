import Link from "next/link";
import Image from "next/image";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { seoArticles } from "@/lib/seo-articles";
import {
  clientMarks,
  expertises,
  faqItems,
  monthlyPlans,
  offers,
  processSteps,
  projectCommitments,
} from "@/lib/site-data";

type ClientMark = (typeof clientMarks)[number];

const audienceCards = [
  {
    index: "01",
    title: "Entreprises du bâtiment",
    description: "Un système local pour montrer les chantiers, rassurer et transformer les recherches en demandes de devis qualifiées.",
    href: "/secteurs/batiment",
  },
  {
    index: "02",
    title: "PME établies",
    description: "Une refonte maîtrisée, une offre plus lisible et des canaux d’acquisition reliés aux vraies conversions.",
    href: "/secteurs/pme",
  },
  {
    index: "03",
    title: "Startups & nouvelles marques",
    description: "Positionnement, landing page ou produit : une base pour lancer, mesurer et faire évoluer l’offre.",
    href: "/secteurs/startups",
  },
  {
    index: "04",
    title: "Experts indépendants",
    description: "Une présence d’autorité pour les consultants, cabinets et spécialistes dont la valeur dépasse un simple portfolio.",
    href: "/secteurs/independants",
  },
] as const;

const featuredArticleSlugs = new Set([
  "site-internet-batiment-generer-devis",
  "seo-ou-google-ads-pme-locale",
  "apparaitre-chatgpt-google-ai",
]);

const featuredResources = seoArticles.filter((article) => featuredArticleSlugs.has(article.slug));

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

function ClientLogo({ client }: { client: ClientMark }) {
  return (
    <Link
      className="client-mark"
      href={`/realisations/${client.slug}`}
      aria-label={`Voir l’étude de cas ${client.name}`}
    >
      {"image" in client ? (
        <span className={`client-logo-image client-${client.name.toLowerCase().replaceAll(" ", "-")}`}>
          <Image src={client.image} alt="" width={160} height={52} loading="lazy" unoptimized />
          {"wordmark" in client ? <strong>{client.wordmark}</strong> : null}
        </span>
      ) : (
        <strong className={`client-wordmark client-${client.name.toLowerCase().replaceAll(" ", "-")}`}>
          {client.wordmark}
        </strong>
      )}
    </Link>
  );
}

export default function Home() {
  return (
    <main id="contenu">
      <section className="agency-hero" aria-labelledby="hero-title">
        <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
        <div className="shell agency-hero-grid">
          <div className="agency-hero-copy">
            <h1 id="hero-title">
              Agence web, SEO et <em>Google Ads</em> en Savoie
            </h1>
            <p className="agency-hero-lead">
              Depuis Chambéry, 3h36 cadre vos priorités, crée vos sites et outils digitaux,
              puis pilote le référencement et les campagnes Google Ads pour générer des demandes qualifiées.
            </p>
            <div className="cta-row">
              <Link className="button" href="/contact">
                Parler de votre projet <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button button-secondary" href="/gestion-google-ads">
                Google Ads et acquisition
              </Link>
            </div>
          </div>

          <figure className="hero-agency-visual">
            <Image
              src="/images/agency/hero-web-acquisition.webp"
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 47vw"
              preload
              unoptimized
            />
            <figcaption>
              <strong>De la stratégie à l’acquisition</strong>
              <span>Pilotage</span><span>Web</span><span>SEO &amp; SEA</span>
            </figcaption>
          </figure>
        </div>
        <section className="client-belt" aria-label="Sélection de réalisations">
          <div className="shell client-belt-heading">
            <p>Projets réalisés</p>
            <Link href="/realisations" className="text-link">Voir les études de cas</Link>
          </div>
          <div className="client-track shell">
            {clientMarks.map((client) => <ClientLogo client={client} key={client.name} />)}
          </div>
        </section>
      </section>

      <section className="agency-intro" aria-labelledby="intro-title">
        <div className="shell intro-heading-row">
          <div className="intro-label">
            <p className="section-index">01 — Qui sommes-nous ?</p>
          </div>
          <h2 id="intro-title">
            Un groupement <em>d’indépendants</em> basé à Chambéry.
          </h2>
        </div>
        <div className="shell intro-principles">
          <p className="intro-lead">
            3h36 réunit des indépendants en stratégie digitale, création de sites et acquisition.
            Loris Ducroux coordonne les projets et reste votre interlocuteur du premier échange au suivi.
          </p>
          <article>
            <span>01</span>
            <h3>Un cap commun</h3>
            <p>Le besoin, les publics et les priorités sont clarifiés avant de produire.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Un périmètre défini</h3>
            <p>Les livrables et le budget sont fixés avant de lancer le projet.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Des résultats suivis</h3>
            <p>Appels, formulaires et demandes qualifiées aident à décider où investir ensuite.</p>
          </article>
        </div>
      </section>

      <section className="agency-section audience-home" aria-labelledby="audience-home-title">
        <div className="shell">
          <div className="split-heading">
            <div>
              <p className="section-index">Nos secteurs prioritaires</p>
              <p className="kicker">Spécialisés sans devenir rigides</p>
              <h2 id="audience-home-title">Un même niveau d’exigence, des réponses propres à chaque métier.</h2>
            </div>
            <p>
              Un chantier, une PME en refonte, une startup en lancement et un consultant expérimenté ne se vendent pas de la même façon. Chaque parcours part de ses décisions réelles.
            </p>
          </div>
          <div className="audience-home-grid">
            {audienceCards.map((item) => (
              <Link href={item.href} key={item.href}>
                <span>{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <i aria-hidden="true">↗</i>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div id="expertises" className="expertise-list">
        {expertises.map((expertise, index) => (
          <section className={`expertise-row${index % 2 ? " expertise-row-reverse" : ""}`} key={expertise.id} aria-labelledby={`expertise-${expertise.id}`}>
            <div className="shell expertise-grid">
              <div className="expertise-copy">
                <p className="expertise-number">{expertise.number}</p>
                <p className="kicker">Expertise</p>
                <h2 id={`expertise-${expertise.id}`}>{expertise.title}</h2>
                <p className="expertise-lead">{expertise.lead}</p>
                <p>{expertise.description}</p>
                <ul className="deliverable-list">
                  {expertise.deliverables.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <Link className="text-link expertise-link" href={expertise.link.href}>
                  {expertise.link.label} <span aria-hidden="true">↗</span>
                </Link>
                {expertise.id === "acquisition" ? (
                  <p><Link className="text-link" href="/referencement-seo">Référencement naturel et local <span aria-hidden="true">↗</span></Link></p>
                ) : null}
              </div>
              <figure className="expertise-visual">
                <div className="expertise-image-wrap">
                  <Image src={expertise.image} alt={expertise.imageAlt} fill sizes="(max-width: 900px) 100vw, 55vw" unoptimized />
                </div>
                <figcaption>
                  {"proof" in expertise ? (
                    <Link className="text-link" href={expertise.proof}>{expertise.visualLabel} <span aria-hidden="true">↗</span></Link>
                  ) : expertise.visualLabel}
                </figcaption>
              </figure>
            </div>
          </section>
        ))}
      </div>

      <section className="agency-section offers-section" id="offres" aria-labelledby="offers-title">
        <div className="shell">
          <div className="split-heading">
            <div>
              <p className="section-index">02 — Des points de départ lisibles</p>
              <p className="kicker">Offres web</p>
              <h2 id="offers-title">Savoir ce que l’on achète avant de commencer.</h2>
            </div>
            <p>
              Quatre cadres pour se situer. Le devis final précise les livrables, les responsabilités, le calendrier et ce qui n’est pas inclus.
            </p>
          </div>
          <div className="compact-offer-grid">
            {offers.map((offer, index) => (
              <article className={`compact-offer${offer.badge ? " compact-offer-featured" : ""}`} key={offer.id}>
                <div className="compact-offer-top">
                  <span>0{index + 1}</span>
                  {offer.badge ? <strong>{offer.badge}</strong> : null}
                </div>
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
                <div className="offer-price">{offer.price}</div>
                <ul>
                  {offer.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <p className="offer-timeline">Délai indicatif · {offer.timeline}</p>
                <Link className="text-link" href={offer.cta.href}>{offer.cta.label} <span aria-hidden="true">↗</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="subscription-section" aria-labelledby="subscriptions-title">
        <div className="shell subscription-grid">
          <div className="subscription-intro">
            <p className="kicker">Après la mise en ligne</p>
            <h2 id="subscriptions-title">Continuer uniquement quand cela a du sens.</h2>
            <p>Maintenance, visibilité et acquisition restent des choix. Aucun abonnement n’est nécessaire pour devenir propriétaire de son projet.</p>
          </div>
          <div className="subscription-list">
            {monthlyPlans.map((plan, index) => (
              <article key={plan.id}>
                <span>0{index + 1}</span>
                <div><h3>{plan.name}</h3><p>{plan.description}</p></div>
                <strong>{plan.price}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="collective-section" id="collectif" aria-labelledby="collective-title">
        <div className="shell collective-grid">
          <div className="collective-statement">
            <h2 id="collective-title">Votre interlocuteur, du cadrage au suivi.</h2>
            <p>
              Loris Ducroux pilote votre projet depuis Chambéry. Vous suivez avec lui les priorités,
              le budget et les résultats des actions engagées.
            </p>
            <Link className="button button-light" href="/a-propos">Découvrir l’agence <span aria-hidden="true">↗</span></Link>
          </div>
          <ol className="collective-roles">
            {projectCommitments.map((commitment, index) => (
              <li key={commitment.title}>
                <span aria-hidden="true">0{index + 1}</span>
                <div><h3>{commitment.title}</h3><p>{commitment.description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="agency-section projects-section projects-section-featured" id="realisations" aria-labelledby="projects-title">
        <div className="shell">
          <div className="split-heading projects-heading">
            <div>
              <p className="section-index">04 — Réalisations</p>
              <h2 id="projects-title">Sites et outils en ligne.</h2>
            </div>
            <p>Consultez les choix de conception, les fonctionnalités livrées et les sites en ligne.</p>
          </div>
          <ProjectCarousel />
        </div>
      </section>

      <section className="method-section" id="methode" aria-labelledby="method-title">
        <div className="shell">
          <div className="method-heading">
            <div>
              <p className="section-index">05 — L’approche</p>
              <p className="kicker">Pas d’effet tunnel</p>
              <h2 id="method-title">Quatre temps, des décisions visibles.</h2>
            </div>
            <p>Les détails varient selon le projet, mais la logique reste la même : comprendre avant de créer, valider avant d’engager la suite.</p>
          </div>
          <ol className="method-steps">
            {processSteps.map((step) => (
              <li key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="agency-section home-resources" aria-labelledby="home-resources-title">
        <div className="shell">
          <div className="split-heading">
            <div>
              <p className="section-index">Ressources & observatoire</p>
              <p className="kicker">Des réponses qui restent vérifiables</p>
              <h2 id="home-resources-title">Comprendre avant d’investir.</h2>
            </div>
            <div>
              <p>Guides de décision, méthodes et sources officielles pour piloter un site, le SEO, l’acquisition et la visibilité dans les moteurs IA.</p>
              <Link className="text-link" href="/ressources">Voir toutes les ressources <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="home-resource-grid">
            {featuredResources.map((article) => (
              <Link href={`/ressources/${article.slug}`} key={article.slug}>
                <span>{article.category} · {article.readingTime}</span>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <i aria-hidden="true">↗</i>
              </Link>
            ))}
            <Link className="home-resource-observatory" href="/observatoire-geo-savoie">
              <span>Observatoire GEO Savoie · protocole ouvert</span>
              <h3>Mesurer ce que les moteurs IA comprennent, citent et recommandent.</h3>
              <p>Une méthode publiée avant les résultats, fondée sur des observations datées et des sources vérifiables.</p>
              <i aria-hidden="true">↗</i>
            </Link>
          </div>
        </div>
      </section>

      <section className="agency-section faq-section" aria-labelledby="faq-title">
        <div className="shell faq-grid-v2">
          <div className="faq-sticky">
            <p className="section-index">06 — Questions fréquentes</p>
            <p className="kicker">Avant de travailler ensemble</p>
            <h2 id="faq-title">Des réponses directes.</h2>
            <p>Une question propre à votre contexte ? Le premier échange sert précisément à vérifier le besoin et la bonne façon d’y répondre.</p>
            <Link className="text-link" href="/contact">Poser une question <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="faq-list-v2">
            {faqItems.map((item, index) => (
              <details key={item.question}>
                <summary><span>{String(index + 1).padStart(2, "0")}</span>{item.question}<i aria-hidden="true" /></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-band" aria-labelledby="contact-title">
        <div className="shell contact-band-inner">
          <div>
            <p className="eyebrow">Un projet en tête ?</p>
            <h2 id="contact-title">Commençons par remettre le besoin au clair.</h2>
          </div>
          <div>
            <p>Parlez-nous de votre activité, de ce qui bloque aujourd’hui et de l’échéance visée. Nous vous répondrons avec un prochain pas concret.</p>
            <Link className="button button-light" href="/contact">Parler de votre projet <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </main>
  );
}
