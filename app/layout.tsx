import type { Metadata } from "next";
import { SiteChrome } from "@/components/SiteChrome";
import { SITE_URL, siteShareImage } from "@/lib/seo-metadata";
import { contact, expertises } from "@/lib/site-data";
import "./globals.css";

const SITE_DESCRIPTION =
  "3h36 Agency à Chambéry : stratégie digitale, création de sites et d’outils digitaux, référencement SEO et gestion des campagnes Google Ads en Savoie.";
const SITE_TITLE = "Agence web, SEO et Google Ads en Savoie | 3h36";
const TELEPHONE = `+33${contact.phone.replace(/\D/g, "").slice(1)}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "3h36 Agency",
  title: {
    default: SITE_TITLE,
    template: "%s — 3h36 Agency",
  },
  description: SITE_DESCRIPTION,
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  authors: [{ name: "3h36 Agency", url: SITE_URL }],
  creator: "3h36 Agency",
  publisher: "3h36 Agency",
  category: "Stratégie digitale, web et acquisition",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "3h36 Agency",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [siteShareImage],
  },
  twitter: {
    card: "summary_large_image",
  },
};

const organizationId = `${SITE_URL}/#organization`;

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "3h36 Agency",
      url: SITE_URL,
      email: contact.email,
      telephone: TELEPHONE,
      description: SITE_DESCRIPTION,
      image: {
        "@type": "ImageObject",
        url: siteShareImage.url,
        width: siteShareImage.width,
        height: siteShareImage.height,
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Savoie",
      },
      knowsAbout: [
        "Création de sites internet",
        "Stratégie digitale et pilotage",
        "Outils métiers",
        "SEO local",
        "Generative Engine Optimization",
        "Google Ads",
        "Web analytics",
        "Automatisation",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: contact.email,
        telephone: TELEPHONE,
        availableLanguage: "fr",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Stratégie digitale, web et acquisition",
        itemListElement: expertises.map((expertise) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: expertise.title,
            url: `${SITE_URL}${expertise.link.href}`,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "3h36 Agency",
      inLanguage: "fr-FR",
      publisher: { "@id": organizationId },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <SiteChrome>{children}</SiteChrome>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </body>
    </html>
  );
}
