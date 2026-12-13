import WorkContent from "@/components/pages/WorkContent";
import { BreadcrumbJsonLd } from "@/components/site/BreadcrumbJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  path: "/work",
  title: "Our Work — Product Launches, Dealer Events & Activations",
  description:
    "Events delivered by DAM Craft Events — product launches, dealer events, brand activations, and corporate events planned and executed end-to-end.",
});

export default function WorkPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/work" />
      <WorkContent />
    </>
  );
}
