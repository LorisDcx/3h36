import type { Metadata } from "next";
import { AcquisitionCampaignLanding } from "@/components/AcquisitionCampaignLanding";

export const metadata: Metadata = {
  title: "Diagnostic acquisition locale | 3h36 Agency",
  description:
    "Un diagnostic offert de 15 à 30 minutes pour vérifier si un test d’acquisition locale est pertinent avant d’investir.",
  robots: { index: false, follow: false },
};

export default function AcquisitionCampaignPage() {
  return <AcquisitionCampaignLanding />;
}
