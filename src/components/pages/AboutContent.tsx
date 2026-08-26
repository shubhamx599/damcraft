"use client";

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
    title: "Craft over spectacle",
    body: "We would rather nail ten details than chase one gimmick nobody remembers by Monday.",
  },
  {
    icon: Compass,
    title: "Honest budgets",
    body: "You see real numbers early. No surprise line items in the final invoice.",
  },
  {
    icon: ShieldCheck,
    title: "Calm on the day",
    body: "Contingency plans for weather, vendors and timing — so the room never feels the wobble.",
  },
];

const team = [
  { img: avatarSarah.src, name: "Divya A. Menon", role: "Founder & Creative Director" },
  { img: avatarMarcus.src, name: "Arjun Rao", role: "Head of Production" },
  { img: avatarPriya.src, name: "Meera Iyer", role: "Design & Styling Lead" },
];

export default function About() {
  return (
    <SiteLayout>
      <PageHero
        title="A small studio with a very long checklist"
        description="DAM Craft Events started in 2014 with one wedding, a borrowed van and a spreadsheet. Twelve years later the spreadsheet is better."
      />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <figure className="overflow-hidden rounded-2xl">
          <img
            src={heroImage.src}
            alt="A DAM Craft Events reception set at dusk"
            loading="lazy"
            className="h-80 w-full object-cover md:h-[26rem]"
          />
        </figure>
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Our story
          </h2>
          <div className="prose-readable mt-5 space-y-4 text-muted-foreground">
            <p>
              We began as a two-person styling outfit doing weekend weddings, and grew into a
              full production studio because clients kept asking us to handle the parts nobody
              enjoys — vendors, permits, timelines, load-in.
            </p>
            <p>
              Today the team runs celebrations, brand launches and multi-track conferences
              across India. We still work in small crews, we still walk every venue before we
              quote, and we still answer our own phones.
            </p>
            <p>
              What has not changed: the belief that a good event feels effortless to everyone
              except the people who built it.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            What we stand on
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
          The people you will actually work with
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {team.map((m) => (
            <article key={m.name} className="text-center">
              <img
                src={m.img}
                alt={m.name}
                loading="lazy"
                className="mx-auto h-32 w-32 rounded-full object-cover"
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
            Let's build something worth remembering
          </h2>
          <Button asChild size="lg" variant="secondary" className="rounded-full px-8">
            <Link href="/contact">Get in touch</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
