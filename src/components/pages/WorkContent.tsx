"use client";

import Link from "next/link";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import eventSummit from "@/assets/event-vibe-coding-summit.jpg";
import eventStartup from "@/assets/event-startup-weekend.jpg";
import eventJam from "@/assets/event-late-night-jam.jpg";
import eventHackathon from "@/assets/event-hackathon-ai.jpg";
import eventChill from "@/assets/event-chill-code-workshop.jpg";
import eventRetro from "@/assets/event-retrohack.jpg";

const projects = [
  {
    img: eventSummit.src,
    title: "Aurora Summit 2026",
    category: "Conference",
    location: "Bengaluru",
    body: "A two-day, three-stage summit for 1,200 delegates — stage design, run-of-show and full production crew.",
    result: "Zero schedule overruns across 42 sessions.",
  },
  {
    img: eventStartup.src,
    title: "Northbrook Launch",
    category: "Brand experience",
    location: "Mumbai",
    body: "A product launch built inside a working warehouse, complete with fabricated set and press lounge.",
    result: "310 attendees, 26 press pickups.",
  },
  {
    img: eventJam.src,
    title: "Midnight Sessions",
    category: "Live event",
    location: "Goa",
    body: "An after-dark music series with rotating artists, beachfront staging and licensed bar programme.",
    result: "Sold out four nights running.",
  },
  {
    img: eventHackathon.src,
    title: "Build Weekend",
    category: "Community",
    location: "Hyderabad",
    body: "A 48-hour hackathon with catering, overnight logistics and a judged showcase finale.",
    result: "Hosted 380 makers across 71 teams.",
  },
  {
    img: eventChill.src,
    title: "The Slow Workshop",
    category: "Workshop series",
    location: "Pune",
    body: "An intimate maker workshop series designed around small rooms, good light and slower schedules.",
    result: "Ran monthly for a full year.",
  },
  {
    img: eventRetro.src,
    title: "Retro Night",
    category: "Corporate party",
    location: "Delhi",
    body: "A company anniversary staged as a full retro arcade, from signage to soundtrack.",
    result: "Highest-rated internal event of the year.",
  },
];

export default function Work() {
  return (
    <SiteLayout>
      <PageHero
        title="A few events we are proud of"
        description="Different budgets, different crowds, same obsession with the details nobody is supposed to notice."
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
              <figure className="overflow-hidden rounded-2xl">
                <img
                  src={p.img}
                  alt={`${p.title} — ${p.category} in ${p.location}`}
                  loading="lazy"
                  className="h-64 w-full object-cover md:h-80"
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
            Your event could be next
          </h2>
          <Button asChild size="lg" className="rounded-full px-8">
            <Link href="/contact">Tell us about it</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
