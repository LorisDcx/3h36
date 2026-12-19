import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { SeoCommercialPage } from "@/lib/seo-pages";
import type { SeoSectorPage } from "@/lib/seo-sector-pages";

const visuals: Record<string, string> = {
  "agence-web-chambery": "ville-alpine",
  "agence-web-aix-les-bains": "ville-alpine",
  "agence-web-albertville": "ville-alpine",
  "site-internet-batiment-savoie": "artisan-menuiserie",
  "secteurs/batiment": "artisan-menuiserie",
  "secteurs/batiment/seo-local": "artisan-menuiserie",
  "secteurs/batiment/google-ads": "suivi-acquisition",
  "gestion-google-ads": "suivi-acquisition",
  "google-ads-chambery": "suivi-acquisition",
  "referencement-seo": "suivi-acquisition",
  "referencement-seo-chambery": "suivi-acquisition",
  "site-acquisition": "suivi-acquisition",
  "strategie-digitale-savoie": "feuille-de-route",
  "refonte-site-internet-pme-savoie": "feuille-de-route",
  "secteurs/pme": "feuille-de-route",
  "secteurs/independants": "ville-alpine",
  "site-internet-consultant-savoie": "ville-alpine",
  "accompagnement": "feuille-de-route",
  "methode": "feuille-de-route",
  "a-propos": "ville-alpine",
  secteurs: "feuille-de-route",
};

export function HeroImage({ route }: { route: string }) {
  const visual = visuals[route] ?? "aviszen-responsive";
  return (
    <Image
      className="service-image"
      src={`/images/expertises/${visual}.webp`}
      alt=""
      width={1440}
      height={960}
      sizes="(max-width: 800px) 100vw, 46vw"
      loading="eager"
      fetchPriority="high"
      unoptimized
    />
  );
}

export function ServiceHero({ page, children }: {
  page: SeoCommercialPage | SeoSectorPage;
  children: ReactNode;
}) {
  return (
    <header className="service-hero">
      {children}
      <div className="shell service-grid">
        <div>
          <h1>{page.h1}</h1>
          <p className="page-hero-lead">{page.lead}</p>
          <div className="cta-row">
            <Link className="button" href={page.cta.href}>
              {page.cta.label} <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-secondary" href="/realisations">Voir les réalisations</Link>
          </div>
        </div>
        <HeroImage route={"slug" in page ? page.slug : page.path} />
      </div>
    </header>
  );
}
