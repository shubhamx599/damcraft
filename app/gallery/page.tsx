import GalleryContent from "@/components/pages/GalleryContent";
import { BreadcrumbJsonLd } from "@/components/site/BreadcrumbJsonLd";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  path: "/gallery",
  title: "Event Photo Gallery",
  description:
    "Photographs from events delivered by DAM Craft Events — product launches, dealer events, brand activations, and on-ground production.",
});

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/gallery" />
      <GalleryContent />
    </>
  );
}
