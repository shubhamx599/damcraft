import { Suspense, lazy } from "react";
import type { ConfettiLayerProps } from "@/components/ConfettiLayer";

const importConfetti = () => import("@/components/ConfettiLayer");

/**
 * Route-level lazy wrapper: the confetti bundle (and framer-motion work it does)
 * is only fetched on pages that actually render it, keeping initial load light.
 */
const ConfettiLayer = lazy(() =>
  importConfetti().then((m) => ({ default: m.ConfettiLayer }))
);

let prefetched: Promise<unknown> | null = null;

/**
 * Warm the confetti chunk on user intent (link/button hover, focus, pointerdown)
 * so the burst is instant when it is actually triggered. Safe to call repeatedly.
 */
export function prefetchConfetti() {
  if (!prefetched) prefetched = importConfetti().catch(() => { prefetched = null; });
  return prefetched;
}

/** Spread onto any element to prefetch on hover/focus/touch intent. */
export const confettiPrefetchProps = {
  onMouseEnter: () => void prefetchConfetti(),
  onFocus: () => void prefetchConfetti(),
  onTouchStart: () => void prefetchConfetti(),
} as const;

export function LazyConfettiLayer(props: ConfettiLayerProps) {
  return (
    <Suspense fallback={null}>
      <ConfettiLayer {...props} />
    </Suspense>
  );
}
