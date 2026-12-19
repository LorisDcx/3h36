import type { MetadataRoute } from "next";
import { pageContentByRoute } from "@/lib/page-content";
import { seoArticles } from "@/lib/seo-articles";
import { SITE_URL } from "@/lib/seo-metadata";
import { seoCommercialPagesBySlug } from "@/lib/seo-pages";
import { seoSectorPagesByPath } from "@/lib/seo-sector-pages";
import { projects } from "@/lib/site-data";

const NON_INDEXABLE_ROUTES = new Set([
  "/mentions-legales",
  "/conditions-generales-vente",
  "/politique-confidentialite",
  "/cookies",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const contentRoutes = Object.keys(pageContentByRoute).filter((pathname) => !NON_INDEXABLE_ROUTES.has(pathname));
  const paths = new Set<string>([
    "/",
    "/contact",
    "/realisations",
    "/ressources",
    ...contentRoutes,
    ...Object.values(seoCommercialPagesBySlug).map((page) => `/${page.slug}`),
    ...Object.values(seoSectorPagesByPath).map((page) => `/${page.path}`),
    ...projects.map((project) => `/realisations/${project.slug}`),
  ]);

  return [
    ...[...paths].map((pathname) => ({ url: `${SITE_URL}${pathname}` })),
    ...seoArticles.map((article) => ({
      url: `${SITE_URL}/ressources/${article.slug}`,
      lastModified: article.updatedAt,
    })),
  ];
}
