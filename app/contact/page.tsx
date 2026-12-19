import type { Metadata } from "next";
import { isContactTopic } from "@/lib/contact-topics";
import { websiteMetadata } from "@/lib/seo-metadata";
import ContactForm from "./ContactForm";

export const metadata: Metadata = websiteMetadata(
  "Parler de votre projet",
  "Présentez votre besoin en stratégie digitale, création de site, référencement ou Google Ads à 3h36 Agency.",
  "/contact",
);

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ sujet?: string | string[] }> }) {
  const { sujet } = await searchParams;
  const topic = typeof sujet === "string" && isContactTopic(sujet) ? sujet : "";

  return (
    <main id="contenu" className="contact-main">
      <section className="contact-compact" aria-labelledby="contact-title">
        <div className="shell contact-compact-grid">
          <h1 className="sr-only" id="contact-title">Parlons de votre projet.</h1>
          <ContactForm initialTopic={topic} />
        </div>
      </section>
    </main>
  );
}
