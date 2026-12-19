import { HeroImage } from "@/components/ServiceHero";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/site-data";

const SITE_URL = "https://www.3h36agency.fr";

export const metadata: Metadata = {
  title: "Réalisations",
  description:
    "Découvrez nos projets web conçus pour des activités locales, des marques et des produits numériques : contexte, objectif, solution et périmètre d’intervention.",
  alternates: { canonical: "/realisations" },
  openGraph: {
    title: "Réalisations — 3h36 Agency",
    description:
      "Du site vitrine au logiciel en ligne, découvrez les choix de conception de chaque projet et explorez les sites publiés.",
  },
};

const projectListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Réalisations de 3h36 Agency",
  numberOfItems: projects.length,
  itemListElement: projects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${SITE_URL}/realisations/${project.slug}`,
    name: project.name,
    description: project.solution,
    sameAs: project.href,
  })),
};

export default function RealisationsPage() {
  return (
    <main id="contenu">
      <section className="service-hero" aria-labelledby="realisations-title">
        <div className="shell service-grid">
          <div>
            <p className="eyebrow">Réalisations · sites et produits en ligne</p>
            <h1 id="realisations-title">{projects.length} projets, {projects.length} problèmes concrets.</h1>
            <p className="page-hero-lead">
              Du site vitrine au logiciel en ligne, explorez les choix de conception et essayez les sites publiés.
            </p>
            <div className="cta-row">
              <a className="button" href="#projets">
                Explorer les projets <span aria-hidden="true">↓</span>
              </a>
              <Link className="button button-secondary" href="/contact">
                Parler de votre projet <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
          <HeroImage route="realisations" />
        </div>
      </section>

      <section
        className="agency-section projects-section"
        id="projets"
        aria-labelledby="portfolio-title"
      >
        <div className="shell">
          <div className="split-heading">
            <div>
              <p className="section-index">01 — Portfolio</p>
              <p className="kicker">Des cas réels, des rôles explicités</p>
              <h2 id="portfolio-title">Du studio local à l’outil métier.</h2>
            </div>
            <p>
              Chaque aperçu ouvre une étude de cas : contexte, parti pris et périmètre
              livré. Le site en ligne reste accessible séparément pour voir le projet réel.
            </p>
          </div>

          <div className="real-project-grid">
            {projects.map((project, index) => {
              const isWide = index === 0 || index === 3;

              return (
                <article
                  className={`real-project project-tone-${project.tone}${
                    isWide ? " real-project-wide" : ""
                  }`}
                  key={project.name}
                >
                  <Link
                    className="real-project-visual"
                    href={`/realisations/${project.slug}`}
                    aria-label={`Voir l’étude de cas ${project.name}`}
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes={isWide ? "(max-width: 620px) 100vw, 88vw" : "(max-width: 620px) 100vw, 44vw"}
                      preload={index === 0}
                      unoptimized
                    />
                    <span aria-hidden="true">→</span>
                  </Link>

                  <div className="real-project-copy">
                    <div className="real-project-meta">
                      <span>{project.type}</span>
                      <span>{project.sector}</span>
                      <span>{project.status}</span>
                    </div>
                    <h3><Link href={`/realisations/${project.slug}`}>{project.name}</Link></h3>
                    <p>
                      <strong>Enjeu.</strong> {project.context}
                    </p>
                    <p>
                      <strong>Réponse.</strong> {project.solution}
                    </p>
                    <ul aria-label={`Périmètre du projet ${project.name}`}>
                      {project.levers.map((lever) => (
                        <li key={lever}>{lever}</li>
                      ))}
                    </ul>
                    <div className="real-project-actions">
                      <Link className="text-link" href={`/realisations/${project.slug}`}>
                        Lire l’étude de cas <span aria-hidden="true">→</span>
                      </Link>
                      <a className="project-site-link" href={project.href} target="_blank" rel="noreferrer">
                        Voir le site <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="contact-band" aria-labelledby="portfolio-contact-title">
        <div className="shell contact-band-inner">
          <div>
            <p className="eyebrow">Votre projet peut être le prochain</p>
            <h2 id="portfolio-contact-title">Partons du besoin, pas d’une recette.</h2>
          </div>
          <div>
            <p>
              Expliquez-nous votre activité, ce qui doit changer et l’échéance visée.
              Le premier échange sert à clarifier le bon périmètre.
            </p>
            <Link className="button button-light" href="/contact">
              Parler de votre projet <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectListSchema) }}
      />
    </main>
  );
}
