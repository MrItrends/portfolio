"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import styles from "./NomnomFeature.module.css";

/**
 * The feature tile. Three real screens of the app, shown large and bleeding off
 * the bottom edge; the middle phone plays the actual walkthrough while the tile
 * is on screen. Name, one line and a quiet link sit underneath.
 */
export default function NomnomFeature({ project }: { project: Project }) {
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
    <Link href={`/work/${project.slug}`} className={styles.feature}>
      <div ref={stageRef} className={styles.stage}>
        <Image
          src="/work/nomnom-panel.webp"
          alt="NomNom — sign-in, interest picker and market feed"
          fill
          priority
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

      <div className={styles.caption}>
        <div className={styles.text}>
          <span className={styles.name}>{project.title}</span>
          <span className={styles.category}>{project.category}</span>
          {project.tagline && <p className={styles.tagline}>{project.tagline}</p>}
        </div>
        <span className={styles.cta}>
          Read case study <span aria-hidden="true">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}
