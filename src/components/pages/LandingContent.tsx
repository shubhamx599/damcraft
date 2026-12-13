"use client";

import { useState, useEffect } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Star,
  CheckCircle2,
  ClipboardCheck,
  Wrench,
  MapPin,
  Sparkles,
} from "lucide-react";
import { LANDING_DEFAULTS } from "@/lib/landing-defaults";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LazyConfettiLayer } from "@/components/LazyConfettiLayer";

import siteHero from "@/assets/site-hero.jpg";
import eventProductLaunch from "@/assets/event-product-launch.jpg";
import eventBrandActivation from "@/assets/event-brand-activation.jpg";
import eventDealerAwards from "@/assets/event-dealer-awards.jpg";
import eventLaunchRoadshow from "@/assets/event-launch-roadshow.jpg";
import eventCorporateAnnual from "@/assets/event-corporate-annual.jpg";

import avatarRajesh from "@/assets/avatar-rajesh.jpg";
import avatarMarcus from "@/assets/avatar-marcus.jpg";
import avatarPriya from "@/assets/avatar-priya.jpg";
import avatarKarthik from "@/assets/avatar-karthik.jpg";
import avatarSneha from "@/assets/avatar-sneha.jpg";

const DELIVERED_EVENTS: {
  img: StaticImageData;
  title: string;
  category: string;
  city: string;
}[] = [
  { img: eventDealerAwards, title: "Dealer meet & awards", category: "Dealer Event", city: "Hyderabad" },
  { img: eventProductLaunch, title: "New model launch", category: "Product Launch", city: "Mumbai" },
  { img: eventBrandActivation, title: "Regional brand activation", category: "Brand Activation", city: "Chennai" },
  { img: siteHero, title: "National dealer conference", category: "Dealer Event", city: "Bengaluru" },
];

type BentoAccents = {
  primary: string;
  emerald: string;
  amber: string;
  violet: string;
};

const BENTO_ACCENTS: BentoAccents = {
  primary: "hsl(340, 75%, 58%)",
  emerald: "hsl(170, 60%, 40%)",
  amber: "hsl(40, 85%, 45%)",
  violet: "hsl(250, 60%, 58%)",
};

const BENTO_BACKGROUNDS = [
  "bg-[hsl(340,75%,95%)] dark:bg-[hsl(340,30%,15%)]",
  "bg-[hsl(170,60%,92%)] dark:bg-[hsl(170,30%,14%)]",
  "bg-[hsl(45,90%,92%)] dark:bg-[hsl(45,30%,14%)]",
  "bg-[hsl(250,60%,94%)] dark:bg-[hsl(250,30%,16%)]",
] as const;

function IllustrationManagement({ accents }: { accents: BentoAccents }) {
  const milestones = [
    { step: "Brief & scope", status: "Done" },
    { step: "Vendor coordination", status: "Locked" },
    { step: "Production schedule", status: "On track" },
  ];
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <div className="w-[88%] rounded-xl border border-border/60 bg-card p-4 text-card-foreground shadow-lg">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4" style={{ color: accents.primary }} aria-hidden="true" />
            <span className="text-[11px] font-bold">Run-of-show</span>
          </div>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">
            100% synced
          </span>
        </div>
        <div className="space-y-2">
          {milestones.map((m) => (
            <div
              key={m.step}
              className="flex items-center justify-between rounded-lg bg-muted px-2.5 py-2 text-[10px]"
            >
              <span className="flex items-center gap-1.5 font-medium text-foreground">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {m.step}
              </span>
              <span className="text-[9px] text-muted-foreground">{m.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function IllustrationProduction({ accents }: { accents: BentoAccents }) {
  const specs = [
    { label: "Stage & backdrop", tag: "Fabricated" },
    { label: "Vinyls & signage", tag: "Printed" },
    { label: "Trophies & displays", tag: "Packed" },
  ];
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <div className="w-[88%] rounded-xl border border-border/60 bg-card p-4 text-card-foreground shadow-lg">
        <div className="mb-3 flex items-center gap-2">
          <Wrench className="h-4 w-4" style={{ color: accents.emerald }} aria-hidden="true" />
          <span className="text-[11px] font-bold" style={{ color: accents.emerald }}>
            Production kit
          </span>
        </div>
        <div className="space-y-2">
          {specs.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-lg bg-muted px-2.5 py-2 text-[10px]"
            >
              <span className="font-medium text-foreground">{item.label}</span>
              <span
                className="rounded-full px-2 py-0.5 text-[9px] font-semibold text-white"
                style={{ backgroundColor: accents.emerald }}
              >
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function IllustrationLaunches({ accents }: { accents: BentoAccents }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <div className="w-[85%] overflow-hidden rounded-xl border border-border/60 bg-card text-card-foreground shadow-lg">
        <div className="relative h-24 w-full">
          <Image
            src={eventLaunchRoadshow}
            alt="Product launch roadshow showcase"
            fill
            sizes="260px"
            className="object-cover"
          />
        </div>
        <div className="space-y-2 p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-foreground">Launch showcase</span>
            <Sparkles className="h-3.5 w-3.5" style={{ color: accents.amber }} aria-hidden="true" />
          </div>
          <div className="flex items-center justify-between rounded-md bg-muted px-2 py-1.5 text-[9px] text-muted-foreground">
            <span>Stage · Lighting · AV</span>
            <span className="font-semibold text-foreground">Show ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function IllustrationOperations({ accents }: { accents: BentoAccents }) {
  const cities = [
    { city: "Bengaluru", role: "Lead crew" },
    { city: "Mumbai", role: "Launch floor" },
    { city: "Chennai", role: "Activation" },
    { city: "Delhi", role: "Stage & AV" },
  ];
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <div className="grid w-[90%] grid-cols-2 gap-2.5">
        {cities.map((c) => (
          <div
            key={c.city}
            className="rounded-xl border border-border/60 bg-card p-3 text-card-foreground shadow-md"
          >
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: accents.violet }} aria-hidden="true" />
              <span className="truncate text-[11px] font-bold">{c.city}</span>
            </div>
            <p className="mt-1 text-[9px] text-muted-foreground">{c.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const ILLUSTRATIONS = [
  IllustrationManagement,
  IllustrationProduction,
  IllustrationLaunches,
  IllustrationOperations,
];

const TESTIMONIAL_AVATARS: StaticImageData[] = [
  avatarRajesh,
  avatarMarcus,
  avatarPriya,
  avatarKarthik,
  avatarSneha,
];

export default function LandingContent() {
  const hero = LANDING_DEFAULTS.hero;
  const popular = LANDING_DEFAULTS.popular_events;
  const featuresContent = LANDING_DEFAULTS.features;
  const testimonialsContent = LANDING_DEFAULTS.testimonials;
  const ctaContent = LANDING_DEFAULTS.cta;
  const rotatingWords = hero.rotating_words;

  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (!rotatingWords.length) return;
    setWordIndex(0);
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [rotatingWords]);

  return (
    <SiteLayout withNavSpacer={false}>
      <div className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-0" aria-hidden="true">
            <div className="mx-auto h-[720px] w-[120%] -translate-x-[10%] bg-[radial-gradient(ellipse_at_50%_0%,hsl(340_75%_92%/_0.85)_0%,hsl(340_75%_96%/_0.4)_35%,transparent_70%)] dark:bg-[radial-gradient(ellipse_at_50%_0%,hsl(340_75%_45%/_0.22)_0%,transparent_70%)]" />
          </div>
          <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-28 lg:px-8 lg:pb-28 lg:pt-32">
            <div className="relative flex min-h-[460px] items-center justify-center sm:min-h-[540px] lg:min-h-[620px]">
              <LazyConfettiLayer size={2.5} opacity={0.8} count={8} spread={1.0} />

              {/* Top-left card */}
              <motion.div
                className="absolute left-[-100px] top-[20px] hidden w-[200px] lg:left-[-40px] lg:block lg:w-[260px]"
                initial={{ opacity: 0, scale: 0.3, x: -80, y: -60 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
              >
                <div className="rotate-[6deg] overflow-hidden rounded-2xl shadow-lg">
                  <div className="relative h-[150px] w-full">
                    <Image
                      src={eventProductLaunch}
                      alt="Product launch stage setup"
                      fill
                      sizes="260px"
                      className="object-cover"
                    />
                  </div>
                  <div className="bg-card px-3 py-2">
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                      Product Launch
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Bottom-left card */}
              <motion.div
                className="absolute bottom-[20px] left-[-120px] hidden w-[200px] lg:left-[-60px] lg:block lg:w-[260px]"
                initial={{ opacity: 0, scale: 0.3, x: -80, y: 60 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.35 }}
              >
                <div className="rotate-[-5deg] overflow-hidden rounded-2xl shadow-lg">
                  <div className="relative h-[150px] w-full">
                    <Image
                      src={eventDealerAwards}
                      alt="Dealer awards ceremony and trophies"
                      fill
                      sizes="260px"
                      className="object-cover"
                    />
                  </div>
                  <div className="bg-card px-3 py-2">
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                      Dealer Event
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Top-right card */}
              <motion.div
                className="absolute right-[-100px] top-[20px] hidden w-[200px] lg:right-[-40px] lg:block lg:w-[260px]"
                initial={{ opacity: 0, scale: 0.3, x: 80, y: -60 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.25 }}
              >
                <div className="rotate-[-6deg] overflow-hidden rounded-2xl shadow-lg">
                  <div className="relative h-[150px] w-full">
                    <Image
                      src={eventBrandActivation}
                      alt="Brand activation pavilion setup"
                      fill
                      sizes="260px"
                      className="object-cover"
                    />
                  </div>
                  <div className="bg-card px-3 py-2">
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                      Brand Activation
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Bottom-right card */}
              <motion.div
                className="absolute bottom-[20px] right-[-120px] hidden w-[200px] lg:right-[-60px] lg:block lg:w-[260px]"
                initial={{ opacity: 0, scale: 0.3, x: 80, y: 60 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.4 }}
              >
                <div className="rotate-[5deg] overflow-hidden rounded-2xl shadow-lg">
                  <div className="relative h-[150px] w-full">
                    <Image
                      src={eventCorporateAnnual}
                      alt="Corporate annual event production"
                      fill
                      sizes="260px"
                      className="object-cover"
                    />
                  </div>
                  <div className="bg-card px-3 py-2">
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                      Corporate Event
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Center — headline */}
              <motion.div
                className="relative z-10 mx-auto max-w-3xl text-center"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <h1 className="mb-7 font-display text-5xl font-bold leading-[0.95] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[68px] 2xl:text-[80px]">
                  {hero.headline_prefix}{" "}
                  <span className="relative inline-block text-center">
                    <span className="invisible" aria-hidden="true">
                      {rotatingWords.reduce((a, b) => (a.length >= b.length ? a : b), "")}
                    </span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={rotatingWords[wordIndex]}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.35 }}
                        className="absolute inset-0 text-center italic text-primary"
                      >
                        {rotatingWords[wordIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </h1>
                <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-muted-foreground lg:text-xl">
                  {hero.subhead}
                </p>
                <Button size="lg" className="h-14 px-9 text-base font-semibold shadow-xl shadow-foreground/10" asChild>
                  <Link href="/contact">
                    {hero.cta} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Delivered events showcase */}
        <section className="bg-muted/40 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <h2 className="mb-3 font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-5xl">
                  {popular.title_line_1}
                  <br />
                  {popular.title_line_2}
                </h2>
                <p className="text-base text-muted-foreground lg:text-lg">
                  {popular.subhead}
                </p>
              </div>
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-primary md:self-end"
              >
                {popular.cta_label}
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {DELIVERED_EVENTS.map((event, i) => (
                <motion.div
                  key={event.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6 }}
                >
                  <Link href="/work" className="group block">
                    <div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-3xl">
                      <Image
                        src={event.img}
                        alt={`${event.title} — ${event.category} in ${event.city}`}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-background/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-foreground shadow-sm backdrop-blur">
                        {event.category}
                      </span>
                    </div>
                    <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                      {event.city}
                    </p>
                    <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover:text-primary">
                      {event.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">End-to-end delivery</p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="relative overflow-hidden py-24 lg:py-32">
          <div className="pointer-events-none absolute inset-0 -z-0" aria-hidden="true">
            <div className="absolute left-0 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
            <div className="absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full bg-primary/5 blur-[120px]" />
          </div>
          <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
            <motion.div
              className="mx-auto mb-16 max-w-2xl text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="mb-4 inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                {featuresContent.eyebrow}
              </span>
              <h2 className="mb-5 font-display text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
                {featuresContent.title_line_1}
                <br />
                {featuresContent.title_line_2}
              </h2>
              <p className="mx-auto max-w-xl text-lg text-muted-foreground">
                {featuresContent.subhead}
              </p>
            </motion.div>

            {/* Bento grid */}
            {(() => {
              const bodyTones = [
                "bg-foreground text-background",
                "bg-primary/10 text-foreground",
                "bg-muted text-foreground",
                "bg-primary text-primary-foreground",
              ] as const;
              const tagTones = [
                "bg-background/10 text-background/80",
                "bg-primary/15 text-primary",
                "bg-background text-foreground/70",
                "bg-primary-foreground/15 text-primary-foreground",
              ] as const;
              const subTones = [
                "text-background/75",
                "text-foreground/70",
                "text-muted-foreground",
                "text-primary-foreground/85",
              ] as const;
              const features = featuresContent.items;
              return (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {features.slice(0, 2).map((feature, i) => {
                      const Illust = ILLUSTRATIONS[i];
                      return (
                        <motion.div
                          key={feature.title}
                          initial={{ opacity: 0, y: 24 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                          whileHover={{ y: -6 }}
                        >
                          <div className={`flex h-full flex-col overflow-hidden rounded-[2rem] shadow-sm ${bodyTones[i]}`}>
                            <div className={`${BENTO_BACKGROUNDS[i]} flex aspect-[5/3] items-center justify-center`}>
                              <Illust accents={BENTO_ACCENTS} />
                            </div>
                            <div className="p-7 lg:p-8">
                              <span className={`mb-4 inline-block rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${tagTones[i]}`}>
                                {feature.tag}
                              </span>
                              <h3 className="mb-2 font-display text-2xl font-bold tracking-[-0.02em]">
                                {feature.title}
                              </h3>
                              <p className={`text-sm leading-relaxed ${subTones[i]}`}>
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
                    {features.slice(2).map((feature, rawI) => {
                      const i = rawI + 2;
                      const Illust = ILLUSTRATIONS[i];
                      const isWide = rawI === 1;
                      return (
                        <motion.div
                          key={feature.title}
                          className={isWide ? "md:col-span-3" : "md:col-span-2"}
                          initial={{ opacity: 0, y: 24 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                          whileHover={{ y: -6 }}
                        >
                          <div
                            className={`flex h-full overflow-hidden rounded-[2rem] shadow-sm ${
                              isWide ? "flex-col sm:flex-row" : "flex-col"
                            } ${bodyTones[i]}`}
                          >
                            <div
                              className={`${BENTO_BACKGROUNDS[i]} ${
                                isWide ? "aspect-[5/3] sm:aspect-auto sm:w-1/2" : "aspect-[5/3]"
                              } relative flex flex-shrink-0 items-center justify-center`}
                            >
                              <Illust accents={BENTO_ACCENTS} />
                            </div>
                            <div className="flex flex-col justify-center p-7 lg:p-8">
                              <span className={`mb-4 inline-block self-start rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${tagTones[i]}`}>
                                {feature.tag}
                              </span>
                              <h3 className="mb-2 font-display text-2xl font-bold tracking-[-0.02em]">
                                {feature.title}
                              </h3>
                              <p className={`text-sm leading-relaxed ${subTones[i]}`}>
                                {feature.description}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        </section>

        {/* Social proof */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              className="mb-14 text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-4 font-display text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
                {testimonialsContent.title}
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {testimonialsContent.items.map((testimonial, i) => {
                const avatar = TESTIMONIAL_AVATARS[i % TESTIMONIAL_AVATARS.length];
                return (
                  <motion.div
                    key={`${testimonial.name}-${i}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4 }}
                  >
                    <Card className="h-full overflow-hidden rounded-2xl border-0 shadow-sm">
                      <div className="relative h-[180px] overflow-hidden">
                        <Image
                          src={avatar}
                          alt={testimonial.name}
                          fill
                          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover object-top"
                        />
                      </div>
                      <CardContent className="p-6">
                        <div className="mb-4 flex gap-0.5" aria-label="5 out of 5 stars">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
                          ))}
                        </div>
                        <p className="mb-5 text-sm leading-relaxed text-foreground">
                          &ldquo;{testimonial.quote}&rdquo;
                        </p>
                        <div>
                          <p className="font-display text-sm font-semibold text-foreground">
                            {testimonial.name}
                          </p>
                          <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative pb-16 pt-10 lg:pb-24 lg:pt-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="relative pt-20 lg:pt-24">
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center" aria-hidden="true">
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.85 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, type: "spring", stiffness: 220, damping: 18 }}
                  className="drop-shadow-[0_18px_40px_hsl(240_30%_14%_/_0.18)]"
                >
                  <svg width="130" height="158" viewBox="0 0 130 158" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="10" y="28" width="110" height="120" rx="16" fill="hsl(var(--card))" />
                    <rect x="10" y="28" width="110" height="32" rx="16" fill="hsl(var(--primary))" />
                    <rect x="10" y="44" width="110" height="16" fill="hsl(var(--primary))" />
                    <rect x="38" y="14" width="10" height="28" rx="5" fill="hsl(var(--foreground))" />
                    <rect x="82" y="14" width="10" height="28" rx="5" fill="hsl(var(--foreground))" />
                    {[0, 1, 2, 3, 4].map((col) =>
                      [0, 1, 2, 3].map((row) => (
                        <rect
                          key={`${col}-${row}`}
                          x={21 + col * 19}
                          y={72 + row * 18}
                          width="12"
                          height="10"
                          rx="2.5"
                          fill={col === 3 && row === 2 ? "hsl(var(--primary))" : "hsl(var(--border))"}
                        />
                      )),
                    )}
                    <path d="M75 100L78 103L84 96" stroke="hsl(var(--primary-foreground))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
              </div>

              <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-foreground px-6 pb-20 pt-24 lg:px-10 lg:pb-28 lg:pt-32">
                <div className="pointer-events-none absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-primary/30 blur-[120px]" aria-hidden="true" />
                <div className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-primary/20 blur-[100px]" aria-hidden="true" />
                <div className="pointer-events-none absolute inset-x-0 top-5 flex justify-center" aria-hidden="true">
                  {[
                    { x: -110, y: 20, size: 14, color: "hsl(2 100% 70%)", shape: "circle", rot: 0 },
                    { x: -72, y: 42, size: 10, color: "hsl(48 100% 62%)", shape: "square", rot: 35 },
                    { x: -38, y: 12, size: 16, color: "hsl(122 48% 61%)", shape: "circle", rot: 0 },
                    { x: -18, y: 48, size: 8, color: "hsl(217 90% 63%)", shape: "square", rot: -20 },
                    { x: 0, y: 10, size: 12, color: "hsl(319 84% 69%)", shape: "triangle", rot: 15 },
                    { x: 22, y: 46, size: 10, color: "hsl(31 100% 63%)", shape: "circle", rot: 0 },
                    { x: 56, y: 14, size: 14, color: "hsl(48 100% 62%)", shape: "square", rot: 50 },
                    { x: 78, y: 38, size: 8, color: "hsl(2 100% 70%)", shape: "circle", rot: 0 },
                    { x: 104, y: 20, size: 12, color: "hsl(122 48% 61%)", shape: "triangle", rot: -30 },
                    { x: -132, y: 54, size: 6, color: "hsl(217 90% 63%)", shape: "circle", rot: 0 },
                    { x: 126, y: 48, size: 10, color: "hsl(319 84% 69%)", shape: "square", rot: 22 },
                    { x: -146, y: 28, size: 8, color: "hsl(31 100% 63%)", shape: "triangle", rot: 40 },
                    { x: 146, y: 24, size: 12, color: "hsl(48 100% 62%)", shape: "circle", rot: 0 },
                    { x: -54, y: 58, size: 6, color: "hsl(122 48% 61%)", shape: "square", rot: -45 },
                  ].map((p, i) => (
                    <motion.div
                      key={i}
                      className="absolute"
                      style={{ left: `calc(50% + ${p.x}px)`, top: p.y }}
                      initial={{ opacity: 0, scale: 0, y: 30 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0, rotate: p.rot }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + i * 0.04, duration: 0.5, type: "spring", stiffness: 250, damping: 15 }}
                    >
                      {p.shape === "circle" && (
                        <div style={{ width: p.size, height: p.size, borderRadius: "50%", backgroundColor: p.color }} />
                      )}
                      {p.shape === "square" && (
                        <div style={{ width: p.size, height: p.size, borderRadius: 2, backgroundColor: p.color }} />
                      )}
                      {p.shape === "triangle" && (
                        <div
                          style={{
                            width: 0,
                            height: 0,
                            borderLeft: `${p.size / 2}px solid transparent`,
                            borderRight: `${p.size / 2}px solid transparent`,
                            borderBottom: `${p.size}px solid ${p.color}`,
                          }}
                        />
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="relative z-10 text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="mb-6 font-display text-4xl font-bold leading-[0.95] tracking-[-0.035em] text-background sm:text-6xl lg:text-7xl">
                      {ctaContent.title_line_1}
                      <br />
                      {ctaContent.title_line_2}
                    </h2>
                    <p className="mx-auto mb-10 max-w-lg text-balance text-lg text-background/70 lg:text-xl">
                      {ctaContent.subhead}
                    </p>
                    <Button size="lg" className="h-12 bg-primary px-8 text-base font-semibold text-primary-foreground hover:bg-primary/90" asChild>
                      <Link href="/contact">
                        {ctaContent.cta_label} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
