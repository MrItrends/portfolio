"use client";

import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

const LEAD = "Product designer for";

/** Every field I work in. Keep each short enough to sit on one line at desktop. */
const PHRASES = [
  "fintech, edtech & AI.",
  "healthtech, SaaS & AI.",
  // U+2060 (word joiner) after the hyphen: "e-commerce" can never split across lines.
  "e-\u2060commerce & HR tech.",
  "wellbeing & games.",
];

// Narrow, code-like characters only, so a scrambling line is never wider than the real one.
const GLYPHS = "abcdeghknopqsuvxz0123456789";
const FIRST_HOLD = 3200; // ms the first phrase stays still on load
const HOLD = 3000; // ms each phrase stays
const DURATION = 950; // ms for one scramble
const FRAME = 45; // ms between glyph changes
const FIXED = /[^A-Za-z0-9]/; // spaces and punctuation never scramble

const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/**
 * The headline. "Product designer for" is fixed; the fields I work in scramble
 * like code and resolve into the next set. All phrases are laid out invisibly
 * underneath so the headline never changes height, and the live text sits on
 * top, so nothing below it ever jumps. With reduced motion it stays static.
 */
export default function HeroHeadline() {
  const [text, setText] = useState(PHRASES[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let raf = 0;
    let timer = 0;
    let cancelled = false;

    const scrambleTo = (from: string, to: string) => {
      const len = Math.max(from.length, to.length);
      // When each character locks in: left to right, with jitter.
      const lock = Array.from(
        { length: len },
        (_, i) => (i / len) * DURATION * 0.6 + Math.random() * DURATION * 0.4,
      );
      const start = performance.now();
      let last = 0;

      const tick = (now: number) => {
        if (cancelled) return;
        const t = now - start;
        if (now - last >= FRAME || t >= DURATION) {
          last = now;
          let out = "";
          for (let i = 0; i < len; i++) {
            const target = to[i] ?? "";
            if (t >= lock[i]) out += target;
            else if (FIXED.test(target)) out += target; // keep spaces/punctuation where the target has them
            else out += glyph();
          }
          setText(out);
        }
        if (t < DURATION) raf = requestAnimationFrame(tick);
        else {
          setText(to);
          timer = window.setTimeout(next, HOLD);
        }
      };
      raf = requestAnimationFrame(tick);
    };

    const next = () => {
      if (cancelled) return;
      const from = PHRASES[index];
      index = (index + 1) % PHRASES.length;
      scrambleTo(from, PHRASES[index]);
    };

    timer = window.setTimeout(next, FIRST_HOLD);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, []);

  return (
    <h1
      className={`display ${styles.headline}`}
      aria-label={`${LEAD} fintech, edtech, healthtech, SaaS and AI.`}
    >
      {/* Invisible: reserves the height of the tallest phrase at any width. */}
      <span className={styles.sizer} aria-hidden="true">
        {PHRASES.map((p) => (
          <span key={p}>
            <span className={styles.lead}>{LEAD}</span> {p}
          </span>
        ))}
      </span>
      <span className={styles.live} aria-hidden="true">
        <span className={styles.lead}>{LEAD}</span> {text}
      </span>
    </h1>
  );
}
