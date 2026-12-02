"use client";

import { useEffect, useRef } from "react";
import { BODIES } from "@/lib/avatar/sprites";
import styles from "./ScanStage.module.css";

/**
 * The scan. A pinned scene: the digital Joshua stands as a field of dots, a scan
 * line travels up his body (feet to head) turning the dots into the real figure,
 * a counter runs 000 → 100, and facts appear on leader lines as the line passes
 * them. Everything is real DOM text; without JS (or with reduced motion) the
 * scene is simply complete: figure resolved, every fact visible.
 */

const SPRITE = BODIES.front; // 177 × 522
const CELL = 6; // dot grid size, CSS px
const BAND = 0.12; // fraction of height above the line where dots scatter
const START = 0.1; // scroll progress where the scan starts
const END = 0.9; // …and where it completes

// `at` = how far up the figure (0 = feet, 1 = head) the fact sits.
const FACTS = [
  { at: 0.4, side: "left", label: "Experience", text: "Six years designing web and mobile products" },
  { at: 0.6, side: "right", label: "Fields", text: "Fintech · Edtech · Healthtech · AI" },
  { at: 0.84, side: "left", label: "Proof", text: "MVP presented to Nigeria’s Vice President" },
] as const;

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

// Deterministic 0..1 noise per cell, so the scatter is stable frame to frame.
const hash = (x: number, y: number, k: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453;
  return n - Math.floor(n);
};

export default function ScanStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const factRefs = useRef<(HTMLLIElement | null)[]>([]);
  const doneRef = useRef<HTMLParagraphElement>(null);

  // Hide the floating chat avatar while this scene is on screen.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const root = document.documentElement;
    // Only once the scene reaches the middle of the screen — not while its top edge peeks in.
    const io = new IntersectionObserver(
      ([e]) => root.classList.toggle("scan-active", e.isIntersecting),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    io.observe(section);
    return () => {
      io.disconnect();
      root.classList.remove("scan-active");
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const figure = figureRef.current;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!section || !figure || !canvas || !img) return;

    // Only animate when the page asked for motion (see the inline script in layout).
    const animated = document.documentElement.classList.contains("js-motion");
    if (!animated) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Start from "nothing scanned yet": facts and the closing line wait for the line.
    factRefs.current.forEach((el) => el?.classList.remove(styles.on));
    doneRef.current?.classList.remove(styles.on);

    let cols = 0;
    let rows = 0;
    let cells: { x: number; y: number; r: number }[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let last = -1;
    let raf = 0;
    let visible = true;
    let ready = false;
    let dotColor = "#f4f4f2";

    // Sample the sprite into a grid of dot sizes (alpha × brightness).
    const build = () => {
      if (!img.complete || !img.naturalWidth) return;
      w = figure.clientWidth;
      h = figure.clientHeight;
      if (!w || !h) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const off = document.createElement("canvas");
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      off.width = cols;
      off.height = rows;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.drawImage(img, 0, 0, cols, rows);
      const data = o.getImageData(0, 0, cols, rows).data;

      cells = [];
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = (j * cols + i) * 4;
          const a = data[k + 3] / 255;
          if (a < 0.35) continue;
          const lum = (0.2126 * data[k] + 0.7152 * data[k + 1] + 0.0722 * data[k + 2]) / 255;
          cells.push({ x: i, y: j, r: (CELL / 2) * a * (0.4 + 0.6 * lum) + 0.5 });
        }
      }
      dotColor = getComputedStyle(figure).getPropertyValue("--dot").trim() || dotColor;
      ready = true;
      last = -1;
    };

    const draw = (p: number) => {
      // 0 at START, 1 at END.
      const s = clamp((p - START) / (END - START));
      const scanY = (1 - s) * h; // y of the scan line, measured from the top
      const band = h * BAND;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = dotColor;

      if (s < 1) {
        for (const c of cells) {
          const cy = c.y * CELL + CELL / 2;
          const cx = c.x * CELL + CELL / 2;
          if (cy > scanY && s > 0) continue; // already scanned: the real figure shows through
          const d = scanY - cy; // distance above the line (<= 0 means above)
          let ox = 0;
          let oy = 0;
          let alpha = 1;
          if (s > 0 && -d < band) {
            const near = 1 - -d / band; // 1 at the line, 0 at the edge of the band
            ox = (hash(c.x, c.y, 1) - 0.5) * 38 * near;
            oy = (hash(c.x, c.y, 2) - 0.5) * 38 * near;
            alpha = 1 - near * 0.55;
          }
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(cx + ox, cy + oy, c.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // Real figure: revealed from the feet up to the scan line.
      img.style.clipPath = s >= 1 ? "none" : `inset(${s > 0 ? scanY : h}px 0 0 0)`;
      img.style.opacity = s > 0 ? "1" : "0";

      // Scan line + counter.
      if (lineRef.current) {
        lineRef.current.style.transform = `translateY(${scanY}px)`;
        lineRef.current.style.opacity = s > 0 && s < 1 ? "1" : "0";
      }
      if (counterRef.current) {
        counterRef.current.textContent = String(Math.round(s * 100)).padStart(3, "0");
      }
      FACTS.forEach((f, i) => {
        factRefs.current[i]?.classList.toggle(styles.on, s >= f.at);
      });
      doneRef.current?.classList.toggle(styles.on, s >= 1);
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible || !ready) return;
      const rect = section.getBoundingClientRect();
      const span = Math.max(rect.height - window.innerHeight, 1);
      const p = clamp(-rect.top / span);
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      draw(p);
    };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), {
      rootMargin: "200px 0px",
    });
    io.observe(section);

    const ro = new ResizeObserver(build);
    ro.observe(figure);

    if (img.complete) build();
    else img.addEventListener("load", build, { once: true });

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.stage} aria-label="About, at a glance">
      <div className={styles.pin}>
        <p className={styles.tag}>
          <span>Joshua Jumbo</span>
          <span>Product designer</span>
        </p>

        <div className={styles.scene}>
          <div ref={figureRef} className={styles.figure}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={imgRef}
              className={styles.sprite}
              src={SPRITE.src}
              alt="Joshua Jumbo, standing"
              width={SPRITE.w}
              height={SPRITE.h}
              draggable={false}
            />
            <canvas ref={canvasRef} className={styles.dots} aria-hidden="true" />
            <div ref={lineRef} className={styles.scanLine} aria-hidden="true" />

            <ul className={styles.facts}>
              {FACTS.map((f, i) => (
                <li
                  key={f.label}
                  ref={(el) => {
                    factRefs.current[i] = el;
                  }}
                  className={`${styles.fact} ${styles[f.side]} ${styles.on}`}
                  style={{ ["--at" as string]: String(1 - f.at) }}
                >
                  <span className={styles.factLabel}>{f.label}</span>
                  <span className={styles.factText}>{f.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.ground} aria-hidden="true" />
          <p className={styles.counter} aria-hidden="true">
            <span ref={counterRef}>100</span>%
          </p>
        </div>

        <p ref={doneRef} className={`${styles.done} ${styles.on}`}>
          Scan complete. <a href="#work">See the work ↓</a>
        </p>
      </div>
    </section>
  );
}
