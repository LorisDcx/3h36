export const contactTopics = {
  strategy: "Stratégie et pilotage",
  site: "Site web & outils",
  seo: "Référencement SEO",
  sea: "Google Ads (SEA) & acquisition",
} as const;

export type ContactTopic = keyof typeof contactTopics;
export type ContactHref = "/contact" | `/contact?sujet=${ContactTopic}`;

export function isContactTopic(value: string): value is ContactTopic {
  return Object.hasOwn(contactTopics, value);
}
