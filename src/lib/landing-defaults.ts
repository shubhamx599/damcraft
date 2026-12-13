// Default copy for each Landing section.

export type LandingSectionKey =
  | "hero"
  | "popular_events"
  | "features"
  | "testimonials"
  | "cta";

export interface HeroContent {
  headline_prefix: string;
  rotating_words: string[];
  subhead: string;
  cta: string;
}

export interface PopularEventsContent {
  title_line_1: string;
  title_line_2: string;
  subhead: string;
  cta_label: string;
}

export interface FeaturesContent {
  eyebrow: string;
  title_line_1: string;
  title_line_2: string;
  subhead: string;
  items: { tag: string; title: string; description: string }[];
}

export interface TestimonialsContent {
  title: string;
  items: { quote: string; name: string; role: string }[];
}

export interface CtaContent {
  title_line_1: string;
  title_line_2: string;
  subhead: string;
  cta_label: string;
}

export const LANDING_DEFAULTS = {
  hero: {
    headline_prefix: "We create Unforgettable",
    rotating_words: ["events.", "experiences.", "launches.", "activations."],
    subhead:
      "From product launches and dealer events to brand activations — we plan, produce, and execute every detail from brief to on-ground delivery.",
    cta: "Plan your event",
  } as HeroContent,
  popular_events: {
    title_line_1: "Events we have",
    title_line_2: "delivered",
    subhead: "Product launches, dealer events and brand activations — planned, produced and executed end-to-end.",
    cta_label: "See our work",
  } as PopularEventsContent,
  features: {
    eyebrow: "What we do",
    title_line_1: "One team. Brief to",
    title_line_2: "on-ground delivery.",
    subhead: "Planning, production, coordination and execution — managed under one roof so nothing falls between the cracks.",
    items: [
      { tag: "Planning", title: "Event management", description: "End-to-end planning, timelines, vendor coordination and logistics — one team managing the complete event process." },
      { tag: "Production", title: "Event production", description: "Branding, fabrication, signage, vinyls, displays, trophies and all the physical elements an event requires." },
      { tag: "Launches", title: "Product launches", description: "Product launch events planned and executed from concept through setup, branding, coordination and on-ground delivery." },
      { tag: "Execution", title: "On-ground operations", description: "Setup, coordination, logistics and on-ground crew — making sure the event runs exactly as planned." },
    ],
  } as FeaturesContent,
  testimonials: {
    title: "Trusted by brands and their teams",
    items: [
      { quote: "They took the brief for our dealer meet and ran the entire event — production, coordination, everything. We just showed up.", name: "Rajesh Menon", role: "Regional marketing head" },
      { quote: "Our product launch needed tight coordination across vendors and a flawless setup. They delivered exactly that.", name: "Ankit Sharma", role: "Brand manager" },
      { quote: "Clear timelines, reliable vendors, and an on-ground team that handled every detail without us having to follow up.", name: "Priya Nair", role: "Dealer network lead" },
      { quote: "We needed branding, signage, and full event setup across multiple locations. One team handled it all.", name: "Karthik Rajan", role: "Marketing coordinator" },
      { quote: "From vendor coordination to on-ground execution, the entire process was structured and professional.", name: "Sneha Iyer", role: "Event operations manager" },
    ],
  } as TestimonialsContent,
  cta: {
    title_line_1: "Have an event",
    title_line_2: "coming up?",
    subhead: "Share the brief — we will come back with a plan, timeline, and production scope.",
    cta_label: "Talk to our team",
  } as CtaContent,
};

export type LandingContentMap = {
  hero: HeroContent;
  popular_events: PopularEventsContent;
  features: FeaturesContent;
  testimonials: TestimonialsContent;
  cta: CtaContent;
};
