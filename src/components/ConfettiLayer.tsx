import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useConfettiTheme } from "@/hooks/useConfettiTheme";

export type ConfettiLayerProps = {
  /** Scale multiplier for each confetti piece. */
  size?: number;
  opacity?: number;
  /** Base number of pieces per corner cluster (max 8). */
  count?: number;
  /** Multiplier on how far pieces sit from their corner. */
  spread?: number;
  /** Multiplier on `count` — handy to thin out / thicken the field per page. */
  density?: number;
  /** Fly-in duration in seconds (ignored when prefers-reduced-motion). */
  animationDuration?: number;
  /**
   * Gate rendering behind an action (e.g. successful signup). Defaults to true
   * (render immediately). Flipping false -> true replays the fly-in.
   */
  active?: boolean;
  /** Delay before the first piece flies in, in seconds. */
  startDelay?: number;
  /** Unmount the pieces once the burst finishes so it can be retriggered cleanly. */
  autoReset?: boolean;
  /** Extra seconds to keep the settled confetti on screen before auto-reset. */
  holdDuration?: number;
  /** Ignore re-triggers that arrive within this many milliseconds of the last burst. */
  cooldownMs?: number;
  /** Fired when a burst actually starts (after cooldown filtering). */
  onActivate?: (runId: number) => void;
  /** Fired when the burst animation (plus hold) has finished. */
  onComplete?: (runId: number) => void;
  /** Fired when a trigger was swallowed by the cooldown. */
  onSkipped?: (msRemaining: number) => void;
  /** Optional fixed field size; defaults to filling the parent (inset-0). */
  width?: number | string;
  height?: number | string;
  className?: string;
};

// Seeded positions for each corner cluster
const cornerSeeds = [
  // top-left
  [
    { x: -40, y: -20, shape: 0, color: 0, rot: 12, baseSize: 12 },
    { x: 220, y: -30, shape: 1, color: 1, rot: 45, baseSize: 8 },
    { x: -25, y: 200, shape: 2, color: 2, rot: -20, baseSize: 14 },
    { x: 240, y: 50, shape: 0, color: 3, rot: 0, baseSize: 5 },
    { x: -30, y: 100, shape: 3, color: 4, rot: 30, baseSize: 10 },
    { x: 200, y: 200, shape: 1, color: 1, rot: 15, baseSize: 6 },
    { x: 100, y: -35, shape: 0, color: 5, rot: 0, baseSize: 7 },
    { x: -45, y: 150, shape: 2, color: 0, rot: 55, baseSize: 9 },
  ],
  // bottom-left
  [
    { x: 230, y: -20, shape: 1, color: 1, rot: 22, baseSize: 7 },
    { x: -35, y: 40, shape: 2, color: 3, rot: 15, baseSize: 12 },
    { x: 40, y: -30, shape: 0, color: 0, rot: 0, baseSize: 10 },
    { x: 220, y: 190, shape: 3, color: 2, rot: -40, baseSize: 10 },
    { x: -20, y: 200, shape: 1, color: 4, rot: 60, baseSize: 6 },
    { x: 150, y: -40, shape: 0, color: 5, rot: 0, baseSize: 8 },
    { x: -50, y: 120, shape: 2, color: 1, rot: 35, baseSize: 11 },
    { x: 250, y: 80, shape: 3, color: 0, rot: -15, baseSize: 9 },
  ],
  // top-right
  [
    { x: 230, y: -25, shape: 0, color: 4, rot: 0, baseSize: 10 },
    { x: -35, y: 70, shape: 1, color: 1, rot: 35, baseSize: 7 },
    { x: 40, y: -30, shape: 2, color: 2, rot: 40, baseSize: 13 },
    { x: 240, y: 180, shape: 0, color: 3, rot: 0, baseSize: 5 },
    { x: -25, y: 190, shape: 3, color: 0, rot: -25, baseSize: 10 },
    { x: 100, y: -40, shape: 1, color: 5, rot: 20, baseSize: 8 },
    { x: -50, y: 140, shape: 0, color: 4, rot: 0, baseSize: 6 },
    { x: 250, y: 60, shape: 2, color: 2, rot: -50, baseSize: 11 },
  ],
  // bottom-right
  [
    { x: -40, y: 30, shape: 1, color: 3, rot: 18, baseSize: 8 },
    { x: 230, y: -25, shape: 2, color: 1, rot: -30, baseSize: 14 },
    { x: 50, y: 200, shape: 0, color: 4, rot: 0, baseSize: 8 },
    { x: 240, y: 100, shape: 3, color: 2, rot: 50, baseSize: 10 },
    { x: 20, y: -30, shape: 0, color: 0, rot: 0, baseSize: 6 },
    { x: -30, y: 160, shape: 1, color: 5, rot: -40, baseSize: 7 },
    { x: 180, y: -45, shape: 2, color: 3, rot: 25, baseSize: 10 },
    { x: -45, y: 90, shape: 0, color: 1, rot: 0, baseSize: 9 },
  ],
] as const;

export function ConfettiLayer({
  size = 1,
  opacity = 1,
  count = 8,
  spread = 1,
  density = 1,
  animationDuration = 0.5,
  active = true,
  startDelay = 0.8,
  autoReset = false,
  holdDuration = 0,
  cooldownMs = 0,
  onActivate,
  onComplete,
  onSkipped,
  width,
  height,
  className,
}: ConfettiLayerProps) {
  const { colors, shapes, prefersReducedMotion } = useConfettiTheme();

  const perCorner = Math.max(0, Math.min(8, Math.round(count * density)));

  // `runId` doubles as the React key seed, so each burst replays the fly-in.
  const [runId, setRunId] = useState(0);
  const [visible, setVisible] = useState(false);
  const wasActive = useRef(false);
  const lastFiredAt = useRef(-Infinity);

  // Keep callbacks fresh without restarting the burst timer.
  const cb = useRef({ onActivate, onComplete, onSkipped });
  cb.current = { onActivate, onComplete, onSkipped };

  const lastDelay = startDelay + (perCorner - 1) * 0.06 + 3 * 0.04;
  const burstMs = prefersReducedMotion
    ? holdDuration * 1000
    : (lastDelay + animationDuration + holdDuration) * 1000;

  useEffect(() => {
    if (!active) {
      wasActive.current = false;
      setVisible(false);
      return;
    }
    if (wasActive.current) return;
    wasActive.current = true;

    const now = Date.now();
    const since = now - lastFiredAt.current;
    if (cooldownMs > 0 && since < cooldownMs) {
      cb.current.onSkipped?.(cooldownMs - since);
      return;
    }
    lastFiredAt.current = now;

    const id = runId + 1;
    setRunId(id);
    setVisible(true);
    cb.current.onActivate?.(id);

    const t = window.setTimeout(() => {
      cb.current.onComplete?.(id);
      if (autoReset) setVisible(false);
    }, Math.max(0, burstMs));
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, autoReset, burstMs, cooldownMs]);

  if (!visible) return null;

  const corners = [
    { side: "left" as const, vSide: "top" as const, originX: 105, originY: 95 },
    { side: "left" as const, vSide: "bottom" as const, originX: 95, originY: -95 },
    { side: "right" as const, vSide: "top" as const, originX: -105, originY: 95 },
    { side: "right" as const, vSide: "bottom" as const, originX: -105, originY: -95 },
  ];

  return (
    <div
      className={`hidden md:block absolute inset-0 pointer-events-none overflow-visible ${className ?? ""}`}
      style={width || height ? { width, height } : undefined}
      data-testid="confetti-layer"
      aria-hidden="true"
    >
      {corners.map((corner, ci) =>
        cornerSeeds[ci].slice(0, perCorner).map((seed, si) => {
          const s = seed.baseSize * size;
          const finalX = seed.x * spread;
          const finalY = seed.y * spread;
          const color = colors[seed.color % colors.length];
          const shape = shapes[seed.shape % shapes.length];

          const resting = {
            [corner.side]: finalX,
            [corner.vSide]: finalY < 0 ? Math.abs(finalY) : finalY,
            opacity: prefersReducedMotion ? opacity * 0.7 : opacity,
            scale: 1,
            rotate: seed.rot,
          };

          // Reduced motion: render the confetti already settled, no fly-in.
          const sharedMotion = prefersReducedMotion
            ? { initial: resting, animate: resting, transition: { duration: 0 } }
            : {
                initial: {
                  [corner.side]: corner.originX,
                  [corner.vSide]: Math.abs(corner.originY),
                  opacity: 0,
                  scale: 0,
                  rotate: 0,
                },
                animate: resting,
                transition: {
                  delay: startDelay + si * 0.06 + ci * 0.04,
                  duration: animationDuration,
                  type: "spring" as const,
                  stiffness: 200,
                  damping: 15,
                },
              };

          const posStyle: React.CSSProperties = { position: "absolute" };
          const common = { "data-testid": "confetti-piece", "data-shape": shape };

          if (shape === "circle") {
            return <motion.div key={`${runId}-${ci}-${si}`} {...common} {...sharedMotion} style={{ ...posStyle, width: s, height: s, borderRadius: "50%", backgroundColor: color }} />;
          }
          if (shape === "square") {
            return <motion.div key={`${runId}-${ci}-${si}`} {...common} {...sharedMotion} style={{ ...posStyle, width: s, height: s, borderRadius: 2, backgroundColor: color }} />;
          }
          if (shape === "line") {
            return <motion.div key={`${runId}-${ci}-${si}`} {...common} {...sharedMotion} style={{ ...posStyle, width: s, height: s * 0.25, borderRadius: 99, backgroundColor: color }} />;
          }
          // triangle
          const half = s / 2;
          return (
            <motion.div
              key={`${runId}-${ci}-${si}`}
              {...common}
              {...sharedMotion}
              style={{
                ...posStyle,
                width: 0,
                height: 0,
                borderLeft: `${half}px solid transparent`,
                borderRight: `${half}px solid transparent`,
                borderBottom: `${s * 0.85}px solid ${color}`,
                backgroundColor: "transparent",
              }}
            />
          );
        })
      )}
    </div>
  );
}
