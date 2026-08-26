import type { ConfettiLayerProps } from "@/components/ConfettiLayer";

/**
 * Lightweight app-level confetti bus.
 *
 * Any module can call `fireConfetti({...})` — no props drilling, no context.
 * A single <ConfettiHost /> mounted near the app root listens and plays the
 * bursts one after another (queued), so sequential actions (signup, then
 * profile save) each get their own celebration with their own props.
 */

export type ConfettiBurst = Omit<
  ConfettiLayerProps,
  "active" | "onActivate" | "onComplete" | "onSkipped"
> & {
  /** Free-form label used in lifecycle events (analytics / debugging). */
  id?: string;
};

export type ConfettiEvent =
  | { type: "queued"; burst: ConfettiBurst; queueLength: number }
  | { type: "activated"; burst: ConfettiBurst; runId: number }
  | { type: "completed"; burst: ConfettiBurst; runId: number }
  | { type: "skipped"; burst: ConfettiBurst; msRemaining: number };

type Listener<T> = (payload: T) => void;

const burstListeners = new Set<Listener<ConfettiBurst>>();
const eventListeners = new Set<Listener<ConfettiEvent>>();

/** Trigger a confetti burst from anywhere in the app. */
export function fireConfetti(burst: ConfettiBurst = {}) {
  burstListeners.forEach((l) => l(burst));
}

/** Subscribe the host to incoming bursts. Returns an unsubscribe fn. */
export function onConfetti(listener: Listener<ConfettiBurst>) {
  burstListeners.add(listener);
  return () => burstListeners.delete(listener);
}

/** Subscribe to lifecycle events (queued / activated / completed / skipped). */
export function onConfettiEvent(listener: Listener<ConfettiEvent>) {
  eventListeners.add(listener);
  return () => eventListeners.delete(listener);
}

export function emitConfettiEvent(event: ConfettiEvent) {
  eventListeners.forEach((l) => l(event));
}
