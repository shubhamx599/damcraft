"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const EVENT_TYPES = [
  "Wedding or celebration",
  "Brand experience",
  "Conference or summit",
  "Corporate party",
  "Something else",
];

const details = [
  { icon: Mail, label: "Email", value: "hello@damcraftevents.com" },
  { icon: Phone, label: "Phone", value: "+91 98000 12345" },
  { icon: MapPin, label: "Studio", value: "Indiranagar, Bengaluru 560038" },
  { icon: Clock, label: "Hours", value: "Mon–Sat, 10:00–19:00 IST" },
];

export default function Contact() {
  const [eventType, setEventType] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const form = e.currentTarget;
    setTimeout(() => {
      setSubmitting(false);
      setEventType("");
      form.reset();
      toast.success("Thanks — we'll be in touch within two working days.");
    }, 600);
  };

  return (
    <SiteLayout>
      <PageHero
        title="Tell us what you're planning"
        description="Share the date, the headcount and a rough budget. We reply to every enquiry within two working days."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-border bg-card p-7 md:p-9">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Enquiry form</h2>
          <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" name="name" required placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required placeholder="you@example.com" />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" placeholder="+91 …" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Event date</Label>
                <Input id="date" name="date" type="date" />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="event-type">Event type</Label>
                <Select value={eventType} onValueChange={setEventType}>
                  <SelectTrigger id="event-type">
                    <SelectValue placeholder="Choose one" />
                  </SelectTrigger>
                  <SelectContent>
                    {EVENT_TYPES.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="guests">Approx. guests</Label>
                <Input id="guests" name="guests" type="number" min={1} placeholder="120" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Tell us more</Label>
              <Textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Venue ideas, vibe, budget range, anything we should know…"
              />
            </div>

            <Button type="submit" size="lg" className="rounded-full px-8" disabled={submitting}>
              {submitting ? "Sending…" : "Send enquiry"}
            </Button>
          </form>
        </div>

        <aside className="space-y-8">
          <div className="rounded-2xl border border-border bg-card p-7">
            <h2 className="text-lg font-semibold text-foreground">Studio details</h2>
            <ul className="mt-5 space-y-5">
              {details.map((d) => (
                <li key={d.label} className="flex gap-3.5">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <d.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{d.label}</p>
                    <p className="text-sm text-muted-foreground">{d.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-secondary/60 p-7">
            <h2 className="text-lg font-semibold text-foreground">Booking window</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              We take on a limited number of events each month. For weddings and large
              conferences, six months of lead time is ideal — but talk to us anyway, we keep a
              short-notice list.
            </p>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}
