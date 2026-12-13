import ServicesContent from "@/components/pages/ServicesContent";
import { BreadcrumbJsonLd } from "@/components/site/BreadcrumbJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  path: "/services",
  title: "Event Management & Production Services",
  description:
    "End-to-end event management and production services — product launches, dealer events, brand activations, and on-ground execution.",
});

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/services" />
      <ServicesContent />
    </>
  );
}
