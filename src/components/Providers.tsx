"use client";

import { ThemeProvider } from "next-themes";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { ConfettiHost } from "@/components/ConfettiHost";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      storageKey="app-theme"
    >
      <Sonner />
      <ConfettiHost />
      <SmoothScroll />
      {children}
    </ThemeProvider>
  );
}
