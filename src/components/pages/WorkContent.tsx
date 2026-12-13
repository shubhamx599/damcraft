"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import siteHero from "@/assets/site-hero.jpg";
import eventProductLaunch from "@/assets/event-product-launch.jpg";
import eventBrandActivation from "@/assets/event-brand-activation.jpg";
import eventDealerAwards from "@/assets/event-dealer-awards.jpg";
import eventLaunchRoadshow from "@/assets/event-launch-roadshow.jpg";
import eventCorporateAnnual from "@/assets/event-corporate-annual.jpg";

const projects: {
  img: StaticImageData;
  title: string;
  category: string;
  location: string;
  body: string;
  result: string;
}[] = [
  {
    img: siteHero,
    title: "National dealer conference",
    category: "Dealer Event",
    location: "Bengaluru",
    body: "A multi-day dealer conference with full event production — stage setup, branding, signage, coordination, and on-ground operations.",
    result: "End-to-end execution across all sessions.",
  },
  {
    img: eventProductLaunch,
    title: "New model launch",
    category: "Product Launch",
    location: "Mumbai",
    body: "A product launch event for a new automotive model — from venue setup and branded production elements to on-ground coordination.",
    result: "Seamless launch-day execution.",
  },
  {
    img: eventBrandActivation,
    title: "Regional brand activation",
    category: "Brand Activation",
    location: "Chennai",
    body: "A multi-location brand activation with custom fabrication, signage, vinyls, and coordinated on-ground setup.",
    result: "Delivered across all locations on schedule.",
  },
  {
    img: eventDealerAwards,
    title: "Dealer meet & awards",
    category: "Dealer Event",
    location: "Hyderabad",
    body: "An annual dealer meet with awards ceremony — event production including trophies, displays, branding, and full coordination.",
    result: "Complete event managed from brief to delivery.",
  },
  {
    img: eventLaunchRoadshow,
    title: "Scooter launch roadshow",
    category: "Product Launch",
    location: "Pune",
    body: "A multi-city product launch roadshow for a new scooter — setup, branding materials, leaflets, and on-ground execution at each stop.",
    result: "Consistent execution across all cities.",
  },
  {
    img: eventCorporateAnnual,
    title: "Corporate annual event",
    category: "Corporate Event",
    location: "Delhi",
    body: "A corporate annual event with end-to-end event management — planning, vendor coordination, branding, production, and on-ground crew.",
    result: "Executed on time and on brief.",
  },
];

export default function Work() {
  return (
    <SiteLayout>
      <PageHero
        title="Events we have delivered"
        description="Product launches, dealer events, brand activations, and corporate events — planned, produced, and executed end-to-end."
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="space-y-14">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className={`grid items-center gap-8 md:grid-cols-2 ${
                i % 2 === 1 ? "md:[&>figure]:order-2" : ""
              }`}
            >
              <figure className="relative h-64 w-full overflow-hidden rounded-2xl md:h-80">
                <Image
                  src={p.img}
                  alt={`${p.title} — ${p.category} in ${p.location}`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </figure>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  {p.category} · {p.location}
                </p>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {p.title}
                </h2>
                <p className="mt-4 text-muted-foreground">{p.body}</p>
                <p className="mt-5 inline-block rounded-full bg-secondary px-4 py-2 text-sm font-medium text-foreground">
                  {p.result}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border/60 bg-secondary/40">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Let&apos;s plan your next event
          </h2>
          <Button asChild size="lg" className="rounded-full px-8">
            <Link href="/contact">Tell us about it</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
