"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./NomnomFeature.module.css";

/**
 * Three real NomNom screens, large and bleeding off the bottom edge. The middle
 * phone plays the actual walkthrough while the stage is on screen. Used by the
 * homepage feature tile and the NomNom case study hero.
 */
export default function NomnomStage({ priority = false }: { priority?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const vidRef = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (reduce || nav.connection?.saveData) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true);
          vidRef.current?.play().catch(() => {});
        } else {
          vidRef.current?.pause();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  // Start as soon as the element exists (first time it scrolls into view).
  useEffect(() => {
    if (armed) vidRef.current?.play().catch(() => {});
  }, [armed]);

  return (
    <div ref={stageRef} className={styles.stage}>
      <Image
        src="/work/nomnom-panel.webp"
        alt="NomNom — sign-in, interest picker and market feed"
        fill
        priority={priority}
        quality={90}
        sizes="(max-width: 900px) 100vw, 1300px"
        className={styles.panel}
      />
      {armed && (
        <div className={styles.live} aria-hidden="true">
          <video
            ref={vidRef}
            className={`${styles.clip} ${playing ? styles.clipOn : ""}`}
            muted
            loop
            playsInline
            preload="auto"
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
          >
            <source src="/work-video/nomnom-phone.webm" type="video/webm" />
            <source src="/work-video/nomnom-phone.mp4" type="video/mp4" />
          </video>
        </div>
      )}
    </div>
  );
}
