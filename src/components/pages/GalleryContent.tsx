"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import heroImage from "@/assets/site-hero.jpg";
import eventSummit from "@/assets/event-vibe-coding-summit.jpg";
import eventStartup from "@/assets/event-startup-weekend.jpg";
import eventJam from "@/assets/event-late-night-jam.jpg";
import eventHackathon from "@/assets/event-hackathon-ai.jpg";
import eventChill from "@/assets/event-chill-code-workshop.jpg";
import eventRetro from "@/assets/event-retrohack.jpg";
import eventVirtual from "@/assets/event-virtual-vibe-hack.jpg";

const CATEGORIES = ["All", "Celebrations", "Corporate", "Live"] as const;
type Category = (typeof CATEGORIES)[number];

const photos: { src: any; alt: string; category: Exclude<Category, "All"> }[] = [
  { src: heroImage.src, alt: "Candlelit banquet tables with floral centrepieces", category: "Celebrations" },
  { src: eventSummit.src, alt: "Main stage during a summit keynote", category: "Corporate" },
  { src: eventJam.src, alt: "Late night live music set", category: "Live" },
  { src: eventStartup.src, alt: "Product launch floor with branded set", category: "Corporate" },
  { src: eventRetro.src, alt: "Retro themed party lighting", category: "Celebrations" },
  { src: eventHackathon.src, alt: "Teams building through the night", category: "Corporate" },
  { src: eventChill.src, alt: "Small daylight workshop room", category: "Corporate" },
  { src: eventVirtual.src, alt: "Hybrid broadcast setup", category: "Live" },
];

export default function Gallery() {
  const [filter, setFilter] = useState<Category>("All");
  const [lightbox, setLightbox] = useState<{ src: any; alt: string } | null >(null);

  const visible = filter === "All" ? photos : photos.filter((p) => p.category === filter);

  return (
    <SiteLayout>
      <PageHero
        title="Moments from the floor"
        description="Rooms we styled, stages we built and nights that ran long — photographed as they happened."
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
              key={p.src + p.alt}
              type="button"
              onClick={() => setLightbox(p)}
              className="block w-full overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="w-full object-cover transition-transform duration-500 hover:scale-105"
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
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/90 p-6"
        >
          <button
            type="button"
            aria-label="Close image"
            className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/15 text-background"
            onClick={() => setLightbox(null)}
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-[85vh] w-auto max-w-full rounded-2xl object-contain"
          />
        </div>
      )}
    </SiteLayout>
  );
}
