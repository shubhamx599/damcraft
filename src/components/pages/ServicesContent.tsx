"use client";

import Link from "next/link";
import { CalendarHeart, Sparkles, Users, Palette, Music, ClipboardCheck, Check } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: CalendarHeart,
    title: "Weddings & celebrations",
    body: "Full planning for ceremonies, receptions and multi-day celebrations.",
    points: ["Venue sourcing", "Decor & styling", "Guest logistics", "Day-of coordination"],
  },
  {
    icon: Sparkles,
    title: "Brand experiences",
    body: "Launches, pop-ups and activations built around a single memorable idea.",
    points: ["Creative concept", "Set & fabrication", "Content capture", "Press moments"],
  },
  {
    icon: Users,
    title: "Conferences & summits",
    body: "Multi-track programmes with production crews that keep the clock honest.",
    points: ["Run-of-show", "Stage & AV", "Speaker handling", "On-site crew"],
  },
  {
    icon: Palette,
    title: "Design & styling",
    body: "Art direction, florals, tablescapes and signage that hold together as one story.",
    points: ["Mood boards", "Floral design", "Print & signage", "Lighting design"],
  },
  {
    icon: Music,
    title: "Entertainment & catering",
    body: "Vetted performers, DJs and kitchens matched to your crowd and your budget.",
    points: ["Artist booking", "Menu curation", "Bar programmes", "Tastings"],
  },
  {
    icon: ClipboardCheck,
    title: "On-the-day production",
    body: "Already planned it yourself? We take over the last mile and run the day.",
    points: ["Vendor wrangling", "Timeline control", "Crew briefing", "Teardown"],
  },
];

const steps = [
  { n: "01", title: "Discovery", body: "We learn the occasion, the guests, the budget and the non-negotiables." },
  { n: "02", title: "Concept", body: "A design direction, a floor plan and a costed proposal you can react to." },
  { n: "03", title: "Build", body: "Vendors booked, timelines locked, everything tracked in one place." },
  { n: "04", title: "Event day", body: "Our crew runs the show while you enjoy it." },
];

export default function Services() {
  return (
    <SiteLayout>
      <PageHero
        title="Everything an event needs, under one roof"
        description="Pick a full-service package or just the pieces you are missing. Either way, one team stays accountable from first call to teardown."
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
          <div className="mt-12 grid gap-8 md:grid-cols-4">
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
          Not sure which package fits?
        </h2>
        <p className="text-muted-foreground">
          Send us the basics — date, headcount, rough budget — and we will tell you honestly
          what is possible.
        </p>
        <Button asChild size="lg" className="rounded-full px-8">
          <Link href="/contact">Request a proposal</Link>
        </Button>
      </section>
    </SiteLayout>
  );
}
