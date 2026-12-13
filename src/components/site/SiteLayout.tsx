"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, MapPin, ChevronRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { FloatingNav, NAV_ITEMS } from "@/components/site/FloatingNav";
import { buildTrail } from "@/lib/breadcrumbs";
import { CONTACT_INFO } from "@/lib/site";

function SiteFooter() {
  const phoneHref = `tel:${CONTACT_INFO.phone.replace(/[^+\d]/g, "")}`;

  return (
    <footer className="border-t border-border/60 bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo size="md" />
          <p className="prose-readable mt-4 text-sm text-muted-foreground">
            An event management and production company. From product launches and dealer events
            to brand activations — one team from brief to execution.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Explore</h3>
          <ul className="mt-4 space-y-2.5">
            {[...NAV_ITEMS, { to: "/contact", label: "Contact" }].map((item) => (
              <li key={item.to}>
                <Link
                  href={item.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Get in touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="transition-colors hover:text-primary"
              >
                {CONTACT_INFO.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <a href={phoneHref} className="transition-colors hover:text-primary">
                {CONTACT_INFO.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{CONTACT_INFO.city}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} DAM Craft Events. All rights reserved.
      </div>
    </footer>
  );
}

export function SiteLayout({
  children,
  withNavSpacer = true,
}: {
  children: React.ReactNode;
  withNavSpacer?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <FloatingNav />
      {withNavSpacer && <div className="h-20" aria-hidden="true" />}
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function Breadcrumbs({ label }: { label?: string }) {
  const pathname = usePathname();
  const trail = buildTrail(pathname, label);
  if (trail.length < 2) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-6 max-w-full">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted-foreground sm:text-sm">
        {trail.map((crumb, index) => {
          const isLast = index === trail.length - 1;
          return (
            <li key={crumb.path} className="flex min-w-0 items-center gap-x-1.5">
              {index > 0 && (
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70"
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className="max-w-[60vw] truncate font-medium text-foreground sm:max-w-none"
                >
                  {crumb.name}
                </span>
              ) : (
                <Link
                  href={crumb.path}
                  className="rounded-sm transition-colors hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function PageHero({
  title,
  description,
  breadcrumb,
}: {
  title: string;
  description: string;
  breadcrumb?: string;
}) {
  return (
    <section className="flex min-h-[260px] items-center border-b border-border/60 bg-secondary/40 md:min-h-[300px]">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 md:py-20">
        <Breadcrumbs label={breadcrumb} />
        <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
          {title}
        </h1>
        <p className="prose-readable mt-4 text-base text-muted-foreground md:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
