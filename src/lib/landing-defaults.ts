// Default copy for each Landing section. Used as fallback when no override row
// exists in the `landing_sections` table.

export type LandingSectionKey =
  | "hero"
  | "popular_events"
  | "features"
  | "testimonials"
  | "cta";

export interface HeroContent {
  badge: string;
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
    badge: "Event planning & production studio",
    headline_prefix: "An event studio where ideas become unforgettable",
    rotating_words: ["events.", "experiences.", "celebrations.", "moments."],
    subhead:
      "DAM Craft Events plans, designs and produces weddings, brand launches and conferences — concept, styling, vendors and on-the-day crew, all handled by one team.",
    cta: "Plan your event",
  } as HeroContent,
  popular_events: {
    title_line_1: "Events we are",
    title_line_2: "producing right now",
    subhead: "A glimpse at the celebrations and brand moments our crew is building this season.",
    cta_label: "See our work",
  } as PopularEventsContent,
  features: {
    eyebrow: "What we do",
    title_line_1: "Everything an event needs,",
    title_line_2: "under one roof.",
    subhead: "From first concept to final teardown, DAM Craft Events keeps one team accountable for the whole day.",
    items: [
      { tag: "Design", title: "Design & styling", description: "Art direction, florals, tablescapes, lighting and signage that hold together as one story." },
      { tag: "Planning", title: "Planning & vendors", description: "Venue sourcing, costed proposals and vetted vendors booked and managed on your behalf." },
      { tag: "Production", title: "Stage & production", description: "Run-of-show, AV, set fabrication and speaker handling for conferences and launches." },
      { tag: "On the day", title: "On-the-day crew", description: "Our coordinators run the timeline, wrangle vendors and hand you back the day to enjoy." },
    ],
  } as FeaturesContent,
  testimonials: {
    title: "Loved by our clients",
    items: [
      { quote: "They handled a three-day wedding without a single thing landing on us. The styling was beyond what we pictured.", name: "Sarah Chen", role: "Bride" },
      { quote: "Our product launch felt like a proper show. Set, lighting and run-of-show were flawless.", name: "Marcus Williams", role: "Brand marketing lead" },
      { quote: "Clear proposals, honest budgets and a crew that stays calm when the schedule slips.", name: "Priya Patel", role: "Startup founder" },
      { quote: "We had already planned most of it — they took the last mile and ran the day better than we could have.", name: "James Liu", role: "Meetup organiser" },
      { quote: "Two hundred guests, four sessions, zero chaos. The on-site team earned every rupee.", name: "Amara Osei", role: "Conference director" },
    ],
  } as TestimonialsContent,
  cta: {
    title_line_1: "Ready to start planning",
    title_line_2: "your next event?",
    subhead: "Tell us the occasion, the date and the guest count — we will come back with a concept and a costed plan.",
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

