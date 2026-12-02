"use client";

import { useEffect, useRef, useState } from "react";
import { BUILDS } from "@/lib/builds";
import { setChatHidden } from "@/lib/hideChat";
import styles from "./BuiltWithAI.module.css";

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

/**
 * Products built with AI — a quiet list. Hover (or focus) a row and it lifts while
 * the others dim, and a screenshot of that product glides in on the right, centred
 * on the row. Every row opens the real product.
 */
export default function BuiltWithAI() {
  const [active, setActive] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<number>>(() => new Set());
  const wrapRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [y, setY] = useState(0);

  // Keep the floating chat avatar off the screenshot while a row is hovered.
  useEffect(() => {
    const key = wrapRef.current;
    if (!key) return;
    setChatHidden(key, active !== null);
    return () => setChatHidden(key, false);
  }, [active]);

  const show = (i: number) => {
    const row = rowRefs.current[i];
    const wrap = wrapRef.current;
    if (row && wrap) {
      const r = row.getBoundingClientRect();
      const w = wrap.getBoundingClientRect();
      setY(r.top - w.top + r.height / 2);
    }
    setActive(i);
    // Screenshots load the first time a row is hovered, not on page load.
    setSeen((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
  };

  return (
    <section id="built" className={styles.section} aria-label="Built with AI">
      <div className={styles.head}>
        <h2 className={`display ${styles.title}`}>Built with AI</h2>
        <span className={styles.count}>{BUILDS.length} products</span>
      </div>
      <p className={styles.lede}>None were promoted. Usage is word of mouth.</p>

      <div ref={wrapRef} className={styles.wrap} onMouseLeave={() => setActive(null)}>
        <ul className={styles.list} data-active={active !== null ? "" : undefined}>
          {BUILDS.map((b, i) => (
            <li key={b.url}>
              <a
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                className={`${styles.row} ${active === i ? styles.current : ""}`}
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${b.name} — ${b.short} (${host(b.url)})`}
                onMouseEnter={() => show(i)}
                onFocus={() => show(i)}
                onBlur={() => setActive(null)}
              >
                {/* Phones and touch screens have no hover, so the screenshot sits in the row. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.inline} src={b.thumb} alt="" loading="lazy" decoding="async" />
                <span className={styles.name}>{b.name}</span>
                <span className={styles.short}>{b.short}</span>
                {b.stat ? <span className={styles.stat}>{b.stat}</span> : <span />}
                <span className={styles.arrow} aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div
          className={styles.preview}
          data-on={active !== null ? "" : undefined}
          style={{ transform: `translateY(calc(${y}px - 50%))` }}
          aria-hidden="true"
        >
          {BUILDS.map((b, i) =>
            seen.has(i) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={b.url}
                className={`${styles.shot} ${active === i ? styles.shotOn : ""}`}
                src={b.thumb}
                alt=""
                decoding="async"
              />
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}
