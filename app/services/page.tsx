import type { Metadata } from "next";
import ServicesContent from "@/components/pages/ServicesContent";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Event Planning & Production Services | DAM Craft Events",
  description:
    "Full-service event planning, design, styling and on-site production for weddings, brand launches and conferences. See what each package includes.",
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    title: "Event Planning & Production Services | DAM Craft Events",
    description:
      "Full-service event planning, design, styling and on-site production for weddings, brand launches and conferences. See what each package includes.",
    url: `${SITE_URL}/services`,
    siteName: "DAM Craft Events",
    type: "website",
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Event Planning & Production Services | DAM Craft Events",
    description:
      "Full-service event planning, design, styling and on-site production for weddings, brand launches and conferences. See what each package includes.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
  robots: "index, follow, max-image-preview:large",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
