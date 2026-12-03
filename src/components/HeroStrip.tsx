"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/lib/projects";
import styles from "./HeroStrip.module.css";

/** The five tiles, in order. `ratio` is the clip's own width ÷ height. */
const TILES = [
  { slug: "nomnom", ratio: 960 / 720 },
  { slug: "spal", ratio: 560 / 840 },
  { slug: "moodoo", ratio: 520 / 832 },
  { slug: "skillspace", ratio: 960 / 700 },
  { slug: "nedi", ratio: 960 / 720 },
] as const;

/**
 * Real work, in the first screen. A row of short silent loops of the actual
 * products, side by side at one height. Each tile opens its case study. On wide
 * screens the loops play on their own once the page has loaded; on phones, with
 * reduced motion, Save-Data, or in in-app browsers they stay as still pictures.
 */
export default function HeroStrip() {
  const listRef = useRef<HTMLUListElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const inApp = /Instagram|FBAN|FBAV|FB_IAB/i.test(navigator.userAgent);
    const wide = window.matchMedia("(min-width: 901px)").matches;
    if (reduce || nav.connection?.saveData || inApp || !wide) return;

    // Wait until the page has finished loading, then a beat more: the words come first.
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setPlay(true), 700);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);

  // Only run the loops while the strip is on screen.
  useEffect(() => {
    const list = listRef.current;
    if (!list || !play) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        list.querySelectorAll("video").forEach((v) => {
          if (entry.isIntersecting) v.play().catch(() => {});
          else v.pause();
        });
      },
      { threshold: 0.05 },
    );
    io.observe(list);
    return () => io.disconnect();
  }, [play]);

  return (
    <div className={styles.wrap}>
      <ul ref={listRef} className={styles.strip} aria-label="Selected projects">
        {TILES.map(({ slug, ratio }) => {
          const p = PROJECTS.find((x) => x.slug === slug);
          if (!p || !p.video) return null;
          return (
            <li
              key={slug}
              className={styles.tile}
              style={{ ["--r" as string]: ratio.toFixed(4) }}
            >
              <Link href={`/work/${slug}`} className={styles.link}>
                <div className={styles.media}>
                  <Image
                    src={`/work-video/poster-${p.video}.jpg`}
                    alt={`${p.title} — ${p.category}`}
                    fill
                    quality={75}
                    loading="eager"
                    sizes="(max-width: 900px) 70vw, 28vw"
                    className={styles.poster}
                  />
                  {play && (
                    <video
                      className={styles.clip}
                      muted
                      loop
                      autoPlay
                      playsInline
                      preload="auto"
                      aria-hidden="true"
                      tabIndex={-1}
                      onPlaying={(e) => e.currentTarget.classList.add(styles.clipOn)}
                    >
                      <source src={`/work-video/${p.video}.webm`} type="video/webm" />
                      <source src={`/work-video/${p.video}.mp4`} type="video/mp4" />
                    </video>
                  )}
                </div>
                <span className={`mono ${styles.cap}`}>
                  {p.title}
                  <span className={styles.capCat}> {p.category}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
