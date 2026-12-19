import type { Metadata } from "next";

export const SITE_URL = "https://www.3h36agency.fr";
export const siteShareImage = {
  url: `${SITE_URL}/og-seo-geo-v1.jpg`,
  width: 1200,
  height: 630,
  alt: "3h36 Agency — stratégie digitale, web, SEO et Google Ads en Savoie",
};

export function websiteMetadata(title: string, description: string, pathname: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: "3h36 Agency",
      url: pathname,
      title: `${title} — 3h36 Agency`,
      description,
      images: [siteShareImage],
    },
  };
}
