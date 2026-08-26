import type { Metadata } from "next";
import ContactContent from "@/components/pages/ContactContent";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Contact Us — Request a Proposal | DAM Craft Events",
  description:
    "Tell us about your event and we'll come back with a tailored proposal, timeline and budget. Reach the DAM Craft Events team here.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: "Contact Us — Request a Proposal | DAM Craft Events",
    description:
      "Tell us about your event and we'll come back with a tailored proposal, timeline and budget. Reach the DAM Craft Events team here.",
    url: `${SITE_URL}/contact`,
    siteName: "DAM Craft Events",
    type: "website",
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us — Request a Proposal | DAM Craft Events",
    description:
      "Tell us about your event and we'll come back with a tailored proposal, timeline and budget. Reach the DAM Craft Events team here.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
  robots: "index, follow, max-image-preview:large",
};

export default function ContactPage() {
  return <ContactContent />;
}
