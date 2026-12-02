"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

/**
 * The hero film — a short, muted, looping clip inside a pill. The poster is
 * always painted first, so the hero is never empty; the video only plays when
 * the visitor hasn't asked for reduced motion.
 */
export default function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
  }, []);

  return (
    <div className={styles.film}>
      <video
        ref={ref}
        className={styles.filmVideo}
        src="/media/joshuajumbovideointro.mp4"
        poster="/media/joshuajumbo-reel-poster.webp"
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
    </div>
  );
}
