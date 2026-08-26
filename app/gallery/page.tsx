import type { Metadata } from "next";
import GalleryContent from "@/components/pages/GalleryContent";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Event Photo Gallery | DAM Craft Events",
  description:
    "Photographs from events crafted by DAM Craft Events — décor, staging, lighting and the details that make a room feel considered.",
  alternates: { canonical: `${SITE_URL}/gallery` },
  openGraph: {
    title: "Event Photo Gallery | DAM Craft Events",
    description:
      "Photographs from events crafted by DAM Craft Events — décor, staging, lighting and the details that make a room feel considered.",
    url: `${SITE_URL}/gallery`,
    siteName: "DAM Craft Events",
    type: "website",
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Event Photo Gallery | DAM Craft Events",
    description:
      "Photographs from events crafted by DAM Craft Events — décor, staging, lighting and the details that make a room feel considered.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
  robots: "index, follow, max-image-preview:large",
};

export default function GalleryPage() {
  return <GalleryContent />;
}
