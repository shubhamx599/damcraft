import { useEffect, useState } from "react";

/**
 * Single source of truth for confetti theming + motion preferences.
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

function readInitialTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function readInitialReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useConfettiTheme() {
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
