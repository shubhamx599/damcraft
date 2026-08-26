import type { Metadata } from "next";
import LandingContent from "@/components/pages/LandingContent";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const SITE_TITLE = "DAM Craft Events — Planning, Design & Production Studio";
const SITE_DESCRIPTION =
  "DAM Craft Events is a planning, design and production studio crafting weddings, brand launches and conferences across India. Explore our work.";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: "DAM Craft Events",
    type: "website",
    images: [{
      url: `${SITE_URL}/og-image.jpg`,
      width: 1200,
      height: 630,
      alt: SITE_TITLE,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}/og-image.jpg`],
  },
  robots: "index, follow, max-image-preview:large",
};

export default function HomePage() {
  return <LandingContent />;
}
