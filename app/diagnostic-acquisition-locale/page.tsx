import type { Metadata } from "next";
import { AcquisitionCampaignLanding } from "@/components/AcquisitionCampaignLanding";
import { websiteMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = {
  ...websiteMetadata(
    "Diagnostic d’acquisition locale",
    "Un diagnostic offert de 15 à 30 minutes pour vérifier si un test d’acquisition locale est pertinent avant d’investir.",
    "/diagnostic-acquisition-locale",
  ),
  robots: { index: false, follow: false },
};

export default function AcquisitionCampaignPage() {
  return <AcquisitionCampaignLanding />;
}
