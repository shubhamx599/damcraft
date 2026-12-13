"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Heart, Compass, ShieldCheck } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import avatarSarah from "@/assets/avatar-sarah.jpg";
import avatarMarcus from "@/assets/avatar-marcus.jpg";
import avatarPriya from "@/assets/avatar-priya.jpg";
import heroImage from "@/assets/site-hero.jpg";

const values = [
  {
    icon: Heart,
    title: "Detail-driven execution",
    body: "Every element tracked, every vendor coordinated, every detail accounted for.",
  },
  {
    icon: Compass,
    title: "One team, start to finish",
    body: "Planning, production, and execution under one roof — no handoffs, no gaps.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable delivery",
    body: "Structured timelines, clear coordination, and on-ground teams that deliver.",
  },
];

const team: { img: StaticImageData; name: string; role: string }[] = [
  { img: avatarSarah, name: "Divya A. Menon", role: "Founder & Director" },
  { img: avatarMarcus, name: "Arjun Rao", role: "Head of Production" },
  { img: avatarPriya, name: "Meera Iyer", role: "Operations Lead" },
];

export default function About() {
  return (
    <SiteLayout>
      <PageHero
        title="From brief to execution, one team handles the details"
        description="DAM Craft Events is an event management and event production company that turns event briefs into fully executed events."
      />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <figure className="relative h-80 w-full overflow-hidden rounded-2xl md:h-[26rem]">
          <Image
            src={heroImage}
            alt="A DAM Craft Events event setup"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </figure>
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Our story
          </h2>
          <div className="prose-readable mt-5 space-y-4 text-muted-foreground">
            <p>
              DAM Craft Events works with brands and their dealer networks to plan, produce,
              and execute events — from product launches and dealer meets to brand activations
              and corporate events.
            </p>
            <p>
              We handle the full process: planning, vendor coordination, branding, fabrication,
              signage, print materials, setup, and on-ground execution. One team takes the
              brief and delivers the event.
            </p>
            <p>
              Our focus is on reliable, detail-driven execution — making sure every element
              comes together on time and on brief.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            What drives us
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <article key={v.title} className="rounded-2xl border border-border bg-card p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <v.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          The team behind the events
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {team.map((m) => (
            <article key={m.name} className="text-center">
              <Image
                src={m.img}
                alt={m.name}
                width={128}
                height={128}
                className="mx-auto h-32 w-32 rounded-full object-cover object-top"
              />
              <h3 className="mt-5 font-semibold text-foreground">{m.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-primary">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 py-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground">
            Let&apos;s plan your next event
          </h2>
          <Button asChild size="lg" variant="secondary" className="rounded-full px-8">
            <Link href="/contact">Get in touch</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
