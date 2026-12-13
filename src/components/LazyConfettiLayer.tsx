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

export function LazyConfettiLayer(props: ConfettiLayerProps) {
  return (
    <Suspense fallback={null}>
      <ConfettiLayer {...props} />
    </Suspense>
  );
}
