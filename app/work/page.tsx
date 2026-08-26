import type { Metadata } from "next";
import WorkContent from "@/components/pages/WorkContent";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Our Work — Weddings, Launches & Conferences | DAM Craft Events",
  description:
    "Selected event case studies from DAM Craft Events: the brief, the build and the results behind weddings, brand launches and conferences.",
  alternates: { canonical: `${SITE_URL}/work` },
  openGraph: {
    title: "Our Work — Weddings, Launches & Conferences | DAM Craft Events",
    description:
      "Selected event case studies from DAM Craft Events: the brief, the build and the results behind weddings, brand launches and conferences.",
    url: `${SITE_URL}/work`,
    siteName: "DAM Craft Events",
    type: "website",
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Work — Weddings, Launches & Conferences | DAM Craft Events",
    description:
      "Selected event case studies from DAM Craft Events: the brief, the build and the results behind weddings, brand launches and conferences.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
  robots: "index, follow, max-image-preview:large",
};

export default function WorkPage() {
  return <WorkContent />;
}
