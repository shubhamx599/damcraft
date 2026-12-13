"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, ExternalLink } from "lucide-react";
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
import { CONTACT_INFO } from "@/lib/site";

const EVENT_TYPES = [
  "Product launch",
  "Dealer event",
  "Brand activation",
  "Corporate event",
  "Other",
];

const details = [
  { icon: Mail, label: "Email", value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
  {
    icon: Phone,
    label: "Phone",
    value: CONTACT_INFO.phone,
    href: `tel:${CONTACT_INFO.phone.replace(/[^+\d]/g, "")}`,
  },
  { icon: MapPin, label: "Studio", value: CONTACT_INFO.studioAddress },
  { icon: Clock, label: "Hours", value: CONTACT_INFO.hours },
];

export default function Contact() {
  const [eventType, setEventType] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    setSubmitting(true);
    setFallbackMailto(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          date: formData.get("date"),
          eventType,
          guests: formData.get("guests"),
          message: formData.get("message"),
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        mailtoUrl?: string;
        error?: string;
      };

      if (!response.ok) {
        toast.error(result.error ?? "Something went wrong. Please email us directly.");
        return;
      }

      if (result.delivered) {
        setEventType("");
        form.reset();
        toast.success("Thanks — we'll be in touch within two working days.");
        return;
      }

      if (result.mailtoUrl) {
        setFallbackMailto(result.mailtoUrl);
        toast.info("Direct email delivery isn't configured on this server — open your email draft below.");
      }
    } catch {
      toast.error("Network error while sending your enquiry. Please email us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteLayout>
      <PageHero
        title="Tell us about your event"
        description="Share the brief — event type, dates, scope, and requirements. We reply to every enquiry within two working days."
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
                <Label htmlFor="guests">Approx. attendees</Label>
                <Input id="guests" name="guests" type="number" min={1} placeholder="120" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Tell us more</Label>
              <Textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Event objectives, venue details, production requirements, anything we should know…"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button type="submit" size="lg" className="rounded-full px-8" disabled={submitting}>
                {submitting ? "Sending…" : "Send enquiry"}
              </Button>

              {fallbackMailto && (
                <Button asChild variant="outline" size="lg" className="rounded-full px-6">
                  <a href={fallbackMailto}>
                    Open in email app <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              )}
            </div>
          </form>
        </div>

        <aside className="space-y-8">
          <div className="rounded-2xl border border-border bg-card p-7">
            <h2 className="text-lg font-semibold text-foreground">Office details</h2>
            <ul className="mt-5 space-y-5">
              {details.map((d) => (
                <li key={d.label} className="flex gap-3.5">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <d.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{d.label}</p>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <p className="text-sm text-muted-foreground">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-secondary/60 p-7">
            <h2 className="text-lg font-semibold text-foreground">Lead time</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              We take on a limited number of events each month. Adequate lead time helps us
              deliver the best results — but reach out regardless, we will let you know what is
              possible.
            </p>
          </div>
        </aside>
      </section>
    </SiteLayout>
  );
}
