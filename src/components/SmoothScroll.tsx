"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Smooth, inertial scrolling for the whole site. Skipped for reduced motion and
 * for in-app browsers (Instagram, Facebook), where native scrolling is the safer
 * and smoother choice. Touch devices keep their native momentum.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (/Instagram|FBAN|FBAV|FB_IAB/i.test(navigator.userAgent)) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
