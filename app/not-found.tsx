import type { Metadata } from "next";
import Link from "next/link";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for does not exist. Return to the DAM Craft Events home page.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <SiteLayout>
      <div
        className="flex min-h-[60vh] items-center justify-center px-5 py-20"
        data-testid="page-not-found"
      >
        <div className="text-center">
          <h1 className="mb-4 text-5xl font-bold text-foreground">404</h1>
          <p className="mb-6 text-xl text-muted-foreground">
            Oops! Page not found
          </p>
          <Button asChild className="rounded-full px-8">
            <Link href="/" data-testid="not-found-home-link">
              Return to Home
            </Link>
          </Button>
        </div>
      </div>
    </SiteLayout>
  );
}
