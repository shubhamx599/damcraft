import { useEffect, useState } from "react";

/**
 * Single source of truth for confetti theming + motion preferences.
 *
 * Colours are read from CSS variables (see index.css) so light/dark switching
 * is instant and never flashes during hydration — the browser resolves the
 * variables against whatever theme class is already on <html>.
 *
 * The hook also reports the initially-resolved theme (read synchronously from
 * the DOM, not from state that settles after mount) and whether the user has
 * `prefers-reduced-motion` enabled.
 */

export const CONFETTI_COLORS = [
  "hsl(var(--confetti-1))",
  "hsl(var(--confetti-2))",
  "hsl(var(--confetti-3))",
  "hsl(var(--confetti-4))",
  "hsl(var(--confetti-5))",
  "hsl(var(--confetti-6))",
] as const;

const CONFETTI_SHAPES = ["circle", "square", "triangle", "line"] as const;

type ConfettiShape = (typeof CONFETTI_SHAPES)[number];

function readInitialTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function readInitialReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useConfettiTheme() {
  // Read once, synchronously, from the DOM class that next-themes sets before
  // paint. This is the single source of truth, so there is no light -> dark flash.
  const [theme, setTheme] = useState<"light" | "dark">(readInitialTheme);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(readInitialReducedMotion);

  useEffect(() => {
    const el = document.documentElement;
    const observer = new MutationObserver(() => {
      setTheme(el.classList.contains("dark") ? "dark" : "light");
    });
    observer.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return {
    theme,
    isDark: theme === "dark",
    prefersReducedMotion,
    colors: CONFETTI_COLORS,
    shapes: CONFETTI_SHAPES,
  };
}
