import ContactContent from "@/components/pages/ContactContent";
import { BreadcrumbJsonLd } from "@/components/site/BreadcrumbJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  path: "/contact",
  title: "Contact Us — Request a Proposal",
  description:
    "Tell us about your event and we'll come back with a tailored proposal, timeline and budget. Reach the DAM Craft Events team here.",
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/contact" />
      <ContactContent />
    </>
  );
}
