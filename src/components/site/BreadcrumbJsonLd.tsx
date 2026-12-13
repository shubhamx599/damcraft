import { buildBreadcrumbList } from "@/lib/breadcrumbs";

export function BreadcrumbJsonLd({
  path,
  label,
}: {
  path: string;
  label?: string;
}) {
  const data = buildBreadcrumbList(path, label);
  if (!data) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
