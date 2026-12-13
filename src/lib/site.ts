import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

export const SITE_NAME = "DAM Craft Events";
export const SITE_TITLE = "DAM Craft Events — Event Management & Production";
export const SITE_DESCRIPTION =
  "DAM Craft Events is an event management and production company specialising in product launches, dealer events and brand activations. From brief to execution.";

export const CONTACT_INFO = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@damcraftevents.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91 98000 12345",
  city: "Bengaluru, India",
  studioAddress: "Indiranagar, Bengaluru 560038",
  hours: "Mon–Sat, 10:00–19:00 IST",
} as const;

interface PageMetadataInput {
  path: string;
  title: string;
  description: string;
}

/**
 * Shared metadata builder for subpages. `title` should omit the `| DAM Craft Events`
 * suffix because `app/layout.tsx` applies `template: "%s | DAM Craft Events"`.
 */
export function createPageMetadata({
  path,
  title,
  description,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const canonicalUrl = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: `${SITE_URL}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE_URL}/og-image.jpg`],
    },
    robots: "index, follow, max-image-preview:large",
  };
}
