"use client";

import Link from "next/link";
import { Rocket, Users, Wrench, Megaphone, ClipboardCheck, FileText, Check } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Rocket,
    title: "Product launches",
    body: "Plan and execute product launches from concept to on-ground delivery, including setup, branding, production, and coordination.",
    points: ["Concept to execution", "Setup & branding", "Production coordination", "On-ground operations"],
  },
  {
    icon: Users,
    title: "Dealer events",
    body: "Create and manage dealer meets, dealer-focused events, celebrations, and activations for brand networks.",
    points: ["Dealer meets & conferences", "Network activations", "Event coordination", "Brand-aligned execution"],
  },
  {
    icon: Wrench,
    title: "Event production",
    body: "Handle physical event requirements including branding, fabrication, signage, displays, trophies, vinyls, and other production elements.",
    points: ["Signage & vinyls", "Fabrication & displays", "Trophies & awards", "Branding materials"],
  },
  {
    icon: Megaphone,
    title: "Brand activations",
    body: "Support brands with promotional and experiential activations designed around their campaign or event objectives.",
    points: ["Campaign-led activations", "Experiential setups", "Promotional events", "On-ground engagement"],
  },
  {
    icon: ClipboardCheck,
    title: "Event management",
    body: "Manage the complete event process — planning, timelines, vendor coordination, logistics, production, setup, and on-ground execution.",
    points: ["End-to-end planning", "Vendor coordination", "Timeline & logistics", "Setup & execution"],
  },
  {
    icon: FileText,
    title: "Marketing collaterals",
    body: "Provide print-ready event and promotional materials such as leaflets, brochures, banners, and other branded collateral.",
    points: ["Leaflets & brochures", "Banners & displays", "Print-ready artwork", "Branded collateral"],
  },
];

const steps = [
  { n: "01", title: "Understand", body: "Understand the brief, objective, audience, requirements, and scope." },
  { n: "02", title: "Plan", body: "Develop the event plan, requirements, timeline, and execution approach." },
  { n: "03", title: "Produce", body: "Coordinate vendors, branding, fabrication, print, and production requirements." },
  { n: "04", title: "Execute", body: "Manage setup, coordination, logistics, and on-ground operations." },
  { n: "05", title: "Deliver", body: "Ensure the event is executed smoothly from start to finish." },
];

export default function Services() {
  return (
    <SiteLayout>
      <PageHero
        title="Everything an event needs, under one team"
        description="From planning and production to coordination and on-ground execution — one team managing the complete process from brief to delivery."
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="flex flex-col rounded-2xl border border-border bg-card p-7 transition-shadow hover:shadow-lg"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            How we work
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-5">
            {steps.map((s) => (
              <div key={s.n}>
                <span className="font-display text-4xl font-bold text-primary/30">{s.n}</span>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">
          Not sure where to start?
        </h2>
        <p className="text-muted-foreground">
          Share your event brief — we will scope it out and get back to you with a clear plan.
        </p>
        <Button asChild size="lg" className="rounded-full px-8">
          <Link href="/contact">Share your brief</Link>
        </Button>
      </section>
    </SiteLayout>
  );
}
