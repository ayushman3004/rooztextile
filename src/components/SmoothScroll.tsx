"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const preference = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let instance: Lenis | null = null;
    let generation = 0;

    const configure = async () => {
      const current = ++generation;
      instance?.destroy();
      instance = null;

      if (!preference.matches) return;

      const { default: Lenis } = await import("lenis");
      if (current !== generation || !preference.matches) return;

      instance = new Lenis({
        autoRaf: true,
        smoothWheel: true,
        syncTouch: false,
        lerp: 0.12,
        wheelMultiplier: 0.9,
      });
    };

    void configure();
    preference.addEventListener("change", configure);
    return () => {
      generation++;
      preference.removeEventListener("change", configure);
      instance?.destroy();
    };
  }, []);

  return null;
}
