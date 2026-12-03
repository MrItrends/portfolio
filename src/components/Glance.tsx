"use client";

import { useEffect, useRef } from "react";
import { BODIES } from "@/lib/avatar/sprites";
import { BUILDS } from "@/lib/builds";
import { hideChatWhileVisible } from "@/lib/hideChat";
import styles from "./Glance.module.css";

const SPRITE = BODIES.front; // 177 × 522

const STATS = [
  "6 years in product design",
  `${BUILDS.length} products built with AI`,
  "500+ students on RoboLearn",
];

/**
 * A calm dark break between the hero and the work. Small mono labels in a left
 * column, big plain statements beside them, and the digital Joshua standing on
 * the section's floor. Everything is real text and always visible; the only motion
 * is a one-time ease-up as it scrolls into view (see MotionReveal).
 */
export default function Glance() {
  const ref = useRef<HTMLElement>(null);

  // Step the floating chat avatar aside while this section is on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return hideChatWhileVisible(el);
  }, []);

  return (
    <section ref={ref} className={styles.glance} aria-label="About, at a glance">
      <div className={styles.inner}>
        <h2 className={`mono ${styles.label}`} data-reveal="fade">
          About, at a glance
        </h2>

        <div className={styles.main}>
          <ul className={styles.stats}>
            {STATS.map((s, i) => (
              <li key={s} data-reveal="" data-d={String(i * 110)}>
                {s}
              </li>
            ))}
          </ul>

          <dl className={styles.facts}>
            <div data-reveal="" data-d="120">
              <dt className="mono">Fields</dt>
              <dd>Fintech, edtech, healthtech, SaaS and AI.</dd>
            </div>
            <div data-reveal="" data-d="200">
              <dt className="mono">Now</dt>
              <dd>UI/UX Designer at Idealoft Studio.</dd>
            </div>
            <div data-reveal="" data-d="280">
              <dt className="mono">Open to</dt>
              <dd>Full-time and freelance product design roles.</dd>
            </div>
          </dl>

          <a className={`mono ${styles.more}`} href="#work" data-reveal="fade">
            See the work <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={styles.figure}
        src={SPRITE.src}
        alt="Joshua Jumbo's digital avatar, standing"
        width={SPRITE.w}
        height={SPRITE.h}
        draggable={false}
        data-reveal="fade"
        data-d="260"
      />
    </section>
  );
}
