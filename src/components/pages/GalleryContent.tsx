"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image, { type StaticImageData } from "next/image";
import { X } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import siteHero from "@/assets/site-hero.jpg";
import eventProductLaunch from "@/assets/event-product-launch.jpg";
import eventBrandActivation from "@/assets/event-brand-activation.jpg";
import eventDealerAwards from "@/assets/event-dealer-awards.jpg";
import eventLaunchRoadshow from "@/assets/event-launch-roadshow.jpg";
import eventCorporateAnnual from "@/assets/event-corporate-annual.jpg";
import eventProductionSetup from "@/assets/event-production-setup.jpg";

const CATEGORIES = ["All", "Product Launches", "Dealer Events", "Brand Activations"] as const;
type Category = (typeof CATEGORIES)[number];

interface GalleryPhoto {
  src: StaticImageData;
  alt: string;
  category: Exclude<Category, "All">;
}

const photos: GalleryPhoto[] = [
  { src: siteHero, alt: "Branded exhibition hall and display podium setup before event doors open", category: "Dealer Events" },
  { src: eventProductLaunch, alt: "Product launch floor with reveal stage and overhead lighting", category: "Product Launches" },
  { src: eventBrandActivation, alt: "Brand activation pavilion with custom fabricated arches and demo counters", category: "Brand Activations" },
  { src: eventDealerAwards, alt: "Dealer meet and awards ceremony with crystal trophies and lit stage", category: "Dealer Events" },
  { src: eventLaunchRoadshow, alt: "Product showcase setup on an illuminated roadshow plinth", category: "Product Launches" },
  { src: eventCorporateAnnual, alt: "Corporate annual event stage production with full auditorium lighting", category: "Dealer Events" },
  { src: eventProductionSetup, alt: "On-ground production crew assembling modular branding panels and stage risers", category: "Brand Activations" },
];

export default function Gallery() {
  const [filter, setFilter] = useState<Category>("All");
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const visible = filter === "All" ? photos : photos.filter((p) => p.category === filter);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    lastTriggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lightbox, closeLightbox]);

  return (
    <SiteLayout>
      <PageHero
        title="Events from the ground"
        description="Launches, dealer events, and brand activations — planned, produced, and executed by our team."
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === c
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>button]:mb-5">
          {visible.map((p) => (
            <button
              key={p.alt}
              type="button"
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget;
                setLightbox(p);
              }}
              className="block w-full overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <Image
                src={p.src}
                alt={p.alt}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </button>
          ))}
        </div>
      </section>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={closeLightbox}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-6"
        >
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close image"
            className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            onClick={closeLightbox}
          >
            <X className="h-5 w-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] max-w-full overflow-hidden rounded-2xl"
          >
            <Image
              src={lightbox.src}
              alt={lightbox.alt}
              sizes="90vw"
              className="max-h-[85vh] w-auto max-w-full object-contain"
            />
          </div>
        </div>
      )}
    </SiteLayout>
  );
}
