import type { Metadata } from "next";
import AboutContent from "@/components/pages/AboutContent";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "About Us — Our Team & Approach | DAM Craft Events",
  description:
    "Meet the team behind DAM Craft Events and how we work: craft over spectacle, honest budgets and calm, detail-obsessed event production.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About Us — Our Team & Approach | DAM Craft Events",
    description:
      "Meet the team behind DAM Craft Events and how we work: craft over spectacle, honest budgets and calm, detail-obsessed event production.",
    url: `${SITE_URL}/about`,
    siteName: "DAM Craft Events",
    type: "website",
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us — Our Team & Approach | DAM Craft Events",
    description:
      "Meet the team behind DAM Craft Events and how we work: craft over spectacle, honest budgets and calm, detail-obsessed event production.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
  robots: "index, follow, max-image-preview:large",
};

export default function AboutPage() {
  return <AboutContent />;
}
