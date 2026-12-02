"use client";

import { useEffect, useRef, useState } from "react";
import FadeImage from "./FadeImage";
import styles from "./SelectedWork.module.css";

/**
 * A project card's picture. With a mouse, hovering the card plays a short muted
 * loop of the real product over the picture. On a touch screen the loop plays
 * while the card is mostly in view. The loop is only downloaded the first time it
 * is needed, and never when the visitor prefers reduced motion or Save-Data.
 */
export default function CardMedia({
  src,
  alt,
  video,
  priority,
}: {
  src?: string;
  alt: string;
  video?: string;
  priority?: boolean;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const vidRef = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false); // video element mounted (first use)
  const [on, setOn] = useState(false); // video visible

  useEffect(() => {
    const box = boxRef.current;
    if (!box || !video) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (reduce || nav.connection?.saveData) return;

    const inApp = /Instagram|FBAN|FBAV|FB_IAB/i.test(navigator.userAgent);
    const link = box.closest("a");
    let hovering = false;

    const start = () => {
      setArmed(true);
      setOn(true);
    };
    const stop = () => setOn(false);

    const enter = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      hovering = true;
      start();
    };
    const leave = () => {
      hovering = false;
      stop();
    };
    link?.addEventListener("pointerenter", enter);
    link?.addEventListener("pointerleave", leave);
    link?.addEventListener("focusin", start);
    link?.addEventListener("focusout", stop);

    // True touch screens have no hover: play while the card is mostly on screen.
    let io: IntersectionObserver | undefined;
    const touchOnly =
      window.matchMedia("(hover: none) and (pointer: coarse)").matches && !inApp;
    if (touchOnly) {
      io = new IntersectionObserver(
        ([entry]) => {
          if (hovering) return;
          if (entry.isIntersecting) start();
          else stop();
        },
        { threshold: 0.65 },
      );
      io.observe(box);
    }

    return () => {
      link?.removeEventListener("pointerenter", enter);
      link?.removeEventListener("pointerleave", leave);
      link?.removeEventListener("focusin", start);
      link?.removeEventListener("focusout", stop);
      io?.disconnect();
    };
  }, [video]);

  // Play / pause the clip as it appears and disappears.
  useEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    if (on) {
      v.play().catch(() => {});
    } else {
      const t = window.setTimeout(() => v.pause(), 380); // after the fade-out
      return () => clearTimeout(t);
    }
  }, [on, armed]);

  return (
    <div ref={boxRef} className={styles.media}>
      {src && (
        <FadeImage
          src={src}
          alt={alt}
          fill
          quality={90}
          priority={priority}
          sizes="(max-width: 900px) 100vw, 45vw"
          className={styles.img}
        />
      )}
      {video && armed && (
        <video
          ref={vidRef}
          className={`${styles.clip} ${on ? styles.clipOn : ""}`}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={`/work-video/${video}.webm`} type="video/webm" />
          <source src={`/work-video/${video}.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
