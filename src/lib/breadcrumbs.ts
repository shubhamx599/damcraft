/**
 * Single source of truth for the breadcrumb trail.
 * Both the visible <Breadcrumbs /> UI and the BreadcrumbList JSON-LD are
 * generated from `buildTrail`, so the two can never drift apart.
 */

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Human labels for known path segments. */
export const SEGMENT_LABELS: Record<string, string> = {
  services: "Services",
  work: "Work",
  gallery: "Gallery",
  about: "About",
  contact: "Contact",
};

export interface Crumb {
  /** Visible label. */
  name: string;
  /** Absolute in-app path. */
  path: string;
}

function titleCase(segment: string) {
  return segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Strip a page title down to a short breadcrumb label ("About Us — Team" -> "About Us"). */
export function shortLabel(value: string) {
  return value.split(/\s+[\u2014\u2013-]\s+/)[0].trim();
}

/**
 * Build the full trail for a path, starting at Home.
 * Returns `[]` for the home page (no breadcrumb needed).
 *
 * @param path      Route pathname, e.g. "/work" or "/work/case-study".
 * @param leafLabel Optional override for the final crumb's label.
 */
export function buildTrail(path: string, leafLabel?: string): Crumb[] {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, "");
  if (!clean || clean === "/") return [];

  const segments = clean.split("/").filter(Boolean);
  const crumbs: Crumb[] = [{ name: "Home", path: "/" }];

  segments.forEach((segment, index) => {
    const isLeaf = index === segments.length - 1;
    const fallback = SEGMENT_LABELS[segment] ?? titleCase(segment);
    crumbs.push({
      name: isLeaf && leafLabel ? shortLabel(leafLabel) : fallback,
      path: `/${segments.slice(0, index + 1).join("/")}`,
    });
  });

  return crumbs;
}

/** Schema.org BreadcrumbList for a path, or null when there is nothing to describe. */
export function buildBreadcrumbList(path: string, leafLabel?: string) {
  const trail = buildTrail(path, leafLabel);
  if (trail.length < 2) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path === "/" ? "/" : crumb.path}`,
    })),
  };
}
