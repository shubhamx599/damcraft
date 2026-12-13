import AboutContent from "@/components/pages/AboutContent";
import { BreadcrumbJsonLd } from "@/components/site/BreadcrumbJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  path: "/about",
  title: "About Us — Event Management & Production Team",
  description:
    "DAM Craft Events is an event management and production team. From brief to on-ground execution, one team handles the details.",
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/about" />
      <AboutContent />
    </>
  );
}
