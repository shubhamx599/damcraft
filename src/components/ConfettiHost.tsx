import { useCallback, useEffect, useRef, useState } from "react";
import { LazyConfettiLayer, prefetchConfetti } from "@/components/LazyConfettiLayer";
import {
  emitConfettiEvent,
  onConfetti,
  type ConfettiBurst,
} from "@/lib/confettiBus";

export type ConfettiHostProps = {
  /** Ignore bursts arriving within this many ms of the previous one. */
  cooldownMs?: number;
  /** Warm the confetti chunk as soon as the host mounts. */
  prefetch?: boolean;
  /** Max bursts kept waiting in the queue. */
  maxQueue?: number;
};

/**
 * Mount once near the app root. Listens on the confetti bus and plays queued
 * bursts sequentially, each with its own props, auto-resetting between runs.
 */
export function ConfettiHost({
  cooldownMs = 0,
  prefetch = true,
  maxQueue = 5,
}: ConfettiHostProps = {}) {
  const [current, setCurrent] = useState<ConfettiBurst | null>(null);
  const queue = useRef<ConfettiBurst[]>([]);

  const next = useCallback(() => {
    const item = queue.current.shift() ?? null;
    setCurrent(item);
  }, []);

  useEffect(() => {
    if (prefetch) void prefetchConfetti();
    const unsubscribe = onConfetti((burst) => {
      queue.current = [...queue.current, burst].slice(-maxQueue);
      emitConfettiEvent({ type: "queued", burst, queueLength: queue.current.length });
      setCurrent((c) => (c ? c : (queue.current.shift() ?? null)));
    });
    return () => {
      unsubscribe();
    };
  }, [prefetch, maxQueue]);

  if (!current) return null;

  const { id, ...layerProps } = current;

  return (
    <div className="pointer-events-none fixed inset-0 z-[60]" aria-hidden="true">
      <LazyConfettiLayer
        key={id ?? "burst"}
        {...layerProps}
        active
        autoReset
        cooldownMs={cooldownMs}
        onActivate={(runId) => emitConfettiEvent({ type: "activated", burst: current, runId })}
        onSkipped={(msRemaining) => {
          emitConfettiEvent({ type: "skipped", burst: current, msRemaining });
          next();
        }}
        onComplete={(runId) => {
          emitConfettiEvent({ type: "completed", burst: current, runId });
          next();
        }}
      />
    </div>
  );
}
