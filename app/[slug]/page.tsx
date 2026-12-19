import { HeroImage } from "@/components/ServiceHero";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CommercialSeoPage } from "@/components/CommercialSeoPage";
import { pageContentByRoute, type PageRoute } from "@/lib/page-content";
import { SITE_URL, websiteMetadata } from "@/lib/seo-metadata";
import { seoCommercialPagesBySlug, type SeoCommercialPageSlug } from "@/lib/seo-pages";
import { expertises, monthlyPlans, offers, processSteps } from "@/lib/site-data";

type PageProps = { params: Promise<{ slug: string }> };

const entries = Object.entries(pageContentByRoute) as [PageRoute, (typeof pageContentByRoute)[PageRoute]][];
const commercialEntries = Object.values(seoCommercialPagesBySlug);

function getPage(slug: string) {
  const route = `/${slug}` as PageRoute;
  return Object.hasOwn(pageContentByRoute, route) ? pageContentByRoute[route] : null;
}

function getCommercialPage(slug: string) {
  return Object.hasOwn(seoCommercialPagesBySlug, slug)
    ? seoCommercialPagesBySlug[slug as SeoCommercialPageSlug]
    : null;
}

export function generateStaticParams() {
  return [
    ...entries.map(([, page]) => ({ slug: page.slug })),
    ...commercialEntries.map((page) => ({ slug: page.slug })),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const commercialPage = getCommercialPage(slug);
  if (commercialPage) {
    return websiteMetadata(
      commercialPage.seo.title.replace(/\s*\|.*$/, ""),
      commercialPage.seo.description,
      `/${commercialPage.slug}`,
    );
  }
  const page = getPage(slug);
  if (!page) return {};
  const isLegalPage = ["mentions-legales", "conditions-generales-vente", "politique-confidentialite", "cookies"].includes(slug);
  return {
    ...websiteMetadata(page.seo.title.replace(" | 3h36 Agency", ""), page.seo.description, `/${page.slug}`),
    robots: isLegalPage ? { index: false, follow: true } : undefined,
  };
}

const displayedPrices: Partial<Record<string, string>> = {
  "one-page": "À partir de 600 € HT",
  "site-vitrine": "À partir de 1 200 € HT",
  "site-acquisition": "À partir de 2 500 € HT",
  "solutions-metiers": "Sur devis",
};

function ServicesOverview() {
  return (
    <>
      <section className="services-discovery" aria-labelledby="services-discovery-title">
        <h2 id="services-discovery-title">Nos trois expertises</h2>
        <div className="problem-grid">
          {expertises.map((expertise) => (
            <article className="problem-card" key={expertise.id}>
              <h3>{expertise.title}</h3>
              <p>{expertise.description}</p>
              <Link className="text-link" href={expertise.link.href}>{expertise.link.label} <span aria-hidden="true">↗</span></Link>
              {expertise.id === "acquisition" ? (
                <p><Link className="text-link" href="/referencement-seo">Référencement naturel et local <span aria-hidden="true">↗</span></Link></p>
              ) : null}
            </article>
          ))}
        </div>
      </section>
      <h2 id="offres-web">Offres de création web et d’outils digitaux</h2>
      <div className="problem-grid" aria-label="Vue d’ensemble des offres web">
        {offers.map((offer, index) => (
          <article className="problem-card" key={offer.id}>
            <span className="card-number">0{index + 1} · {offer.price}</span>
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
            <Link className="text-link" href={offer.cta.href} aria-label={`Voir l’offre ${offer.title}`}>Voir le détail <span aria-hidden="true">↗</span></Link>
          </article>
        ))}
        <article className="problem-card">
          <span className="card-number">Suivi</span>
          <h3>Accompagnement mensuel</h3>
          <p>Maintenance, suivi SEO et pilotage des campagnes après la mise en ligne.</p>
          <Link className="text-link" href="/accompagnement">Voir les formules <span aria-hidden="true">↗</span></Link>
        </article>
      </div>
    </>
  );
}

function ComparisonTable() {
  const rows = [
    ["Design responsive", "Oui", "Oui", "Oui", "Selon projet"],
    ["SEO technique", "Base", "Base", "Avancé", "Selon projet"],
    ["Tracking", "Base", "Base", "Complet", "Sur mesure"],
    ["Landing pages", "Non", "Option", "Inclus", "Selon projet"],
    ["Automatisation", "Non", "Non", "Option", "Oui"],
    ["Formation", "Oui", "Oui", "Oui", "Oui"],
    ["Accompagnement", "Option", "Option", "30 jours", "Contrat dédié"],
    ["Prix", "Dès 600 €", "Dès 1 200 €", "Dès 2 500 €", "Sur devis"],
  ];
  return (
    <div className="comparison-wrap">
      <table className="comparison-table">
        <caption className="sr-only">Comparaison des quatre offres 3h36 Agency</caption>
        <thead><tr><th>Fonctionnalité</th><th>One page</th><th>Site vitrine</th><th>Site acquisition</th><th>Outil métier</th></tr></thead>
        <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => <td key={`${row[0]}-${index}`}>{index === 0 ? <strong>{cell}</strong> : cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function RouteSpecificContent({ slug }: { slug: string }) {
  if (slug === "services") return <ComparisonTable />;
  if (slug === "methode") {
    return (
      <ol className="process-grid" aria-label="Les quatre étapes du projet">
        {processSteps.map((step) => <li className="process-step" key={step.number}><span>{step.number}</span><h3>{step.title}</h3></li>)}
      </ol>
    );
  }
  if (slug === "accompagnement") {
    return (
      <div className="plan-lines" aria-label="Tarifs des accompagnements publiés">
        {monthlyPlans.filter((plan) => plan.published).map((plan) => <div className="plan-line" key={plan.id}><strong>{plan.name}</strong><span>{plan.price}</span></div>)}
      </div>
    );
  }
  return null;
}

export default async function ContentPage({ params }: PageProps) {
  const { slug } = await params;
  const commercialPage = getCommercialPage(slug);
  if (commercialPage) return <CommercialSeoPage page={commercialPage} />;

  const page = getPage(slug);
  if (!page) notFound();

  const isLegal = ["mentions-legales", "conditions-generales-vente", "politique-confidentialite", "cookies"].includes(slug);
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: page.title, item: `${SITE_URL}/${slug}` },
    ],
  };

  return (
    <main id="contenu">
      <section className={isLegal ? "page-hero" : "service-hero"}>
        <div className={isLegal ? "shell" : "shell service-grid"}>
          <div>
            <p className="eyebrow">{page.eyebrow}</p>
            <h1>{page.title}</h1>
            <p className="page-hero-lead">{page.description}</p>
            {displayedPrices[slug] ? <strong className="page-price">{displayedPrices[slug]}</strong> : null}
            {page.cta ? <div><Link className="button" href={page.cta.href}>{page.cta.label} <span aria-hidden="true">↗</span></Link></div> : null}
          </div>
          {!isLegal && <HeroImage route={slug} />}
        </div>
      </section>

      <section className="page-content">
        <div className="shell">
          {slug === "services" ? <ServicesOverview /> : null}
          <div className="page-layout" style={slug === "services" ? { marginTop: "90px" } : undefined}>
            <aside className="page-aside">
              {isLegal ? (
                <>
                  <p className="kicker">Documents utiles</p>
                  <p>Retrouvez les informations juridiques, contractuelles et les règles de protection des données de 3h36 Agency.</p>
                  <Link className="text-link" href="/mentions-legales">Mentions légales</Link>
                  <Link className="text-link" href="/conditions-generales-vente">Conditions générales de vente</Link>
                  <Link className="text-link" href="/politique-confidentialite">Politique de confidentialité</Link>
                  <Link className="text-link" href="/cookies">Gestion des cookies</Link>
                </>
              ) : (
                <>
                  <p className="kicker">En pratique</p>
                  <p>Un projet clair commence par un échange sur votre activité, vos priorités, votre budget et votre échéance.</p>
                  <Link className="button" href="/contact">Obtenir une estimation</Link>
                </>
              )}
            </aside>
            <div className="page-sections">
              {page.sections.map((section, index) => (
                <section className="content-section" key={section.heading} aria-labelledby={`${slug}-section-${index}`}>
                  <p className="card-kicker">{String(index + 1).padStart(2, "0")}</p>
                  <h2 id={`${slug}-section-${index}`}>{section.heading}</h2>
                  <p>{section.body}</p>
                  {section.bullets ? <ul className="feature-list">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
                  {slug === "a-propos" && index === 2 ? <Link className="text-link" href="/realisations">Voir les réalisations <span aria-hidden="true">↗</span></Link> : null}
                  {index === 1 ? <RouteSpecificContent slug={slug} /> : null}
                </section>
              ))}
            </div>
          </div>

          {!isLegal && page.cta ? (
            <aside className="internal-cta">
              <div><h2>Votre besoin mérite un cadre clair.</h2><p>Un premier échange permet de vérifier la bonne offre, le périmètre et les prochaines étapes.</p></div>
              <Link className="button button-light" href={page.cta.href}>{page.cta.label} <span aria-hidden="true">↗</span></Link>
            </aside>
          ) : null}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </main>
  );
}
