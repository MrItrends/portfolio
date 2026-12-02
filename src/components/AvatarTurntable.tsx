"use client";

import { useEffect, useRef } from "react";
import { BODIES, BODY_UNITS } from "@/lib/avatar/sprites";
import { hideChatWhileVisible } from "@/lib/hideChat";
import styles from "./AvatarTurntable.module.css";

/**
 * A turntable for the digital Joshua. Drag (or hover) to turn him: three real
 * views (front, and a three-quarter turn each way — the second is the first,
 * mirrored) are cross-faded and given true 3D perspective between them. It
 * sways gently on its own until you touch it. Not a full 360: the sheet only
 * has front and three-quarter views.
 */

const FRONT = BODIES.front;
const TQ = BODIES.threeQuarter;
const SWITCH = 0.34; // |yaw| beyond which the three-quarter view takes over
const DEG = 34; // degrees of perspective rotation per unit of yaw

const clamp = (n: number, a = -1, b = 1) => Math.min(b, Math.max(a, n));

type View = "front" | "tq" | "tqm";

export default function AvatarTurntable() {
  const stageRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let yaw = 0;
    let target = 0;
    let view: View = "front";
    let dragging = false;
    let hovering = false;
    let startX = 0;
    let startYaw = 0;
    let lastTouch = -1e9; // time of the last interaction, for resuming the sway
    let visible = true;
    let raf = 0;

    const apply = () => {
      const next: View = Math.abs(yaw) < SWITCH ? "front" : yaw > 0 ? "tq" : "tqm";
      if (next !== view) {
        view = next;
        stage.dataset.view = view;
      }
      // Each view keeps the figure's rotation continuous across the hand-over.
      const rot =
        view === "front" ? yaw * DEG : view === "tq" ? (yaw - 0.64) * DEG : (yaw + 0.64) * DEG;
      stage.style.setProperty("--rot", `${rot.toFixed(2)}deg`);
      stage.style.setProperty("--spread", (1 + Math.abs(yaw) * 0.12).toFixed(3));
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;

      if (!dragging && !hovering) {
        const idle = now - lastTouch > 1400;
        target = idle && !reduce ? 0.3 * Math.sin(now / 1900) : idle ? 0 : target;
      }
      yaw += (target - yaw) * (dragging ? 0.3 : 0.1);
      const settled = Math.abs(target - yaw) < 0.0005;
      if (settled && (reduce || dragging || hovering)) return; // nothing moving: skip the work
      apply();
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      startX = e.clientX;
      startYaw = yaw;
      lastTouch = performance.now();
      stage.setPointerCapture(e.pointerId);
      stage.classList.add(styles.grabbing);
      if (hintRef.current) hintRef.current.style.opacity = "0";
    };
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      if (dragging) {
        target = clamp(startYaw + ((e.clientX - startX) / (r.width * 0.55)) * 1);
        lastTouch = performance.now();
      } else if (fine && e.pointerType === "mouse") {
        hovering = true;
        target = clamp(((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 0.45);
        lastTouch = performance.now();
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      lastTouch = performance.now();
      target = clamp(target) * 0.6; // settle partway back, then resume the sway
      stage.classList.remove(styles.grabbing);
      if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
    };
    const onLeave = () => {
      hovering = false;
      lastTouch = performance.now();
    };

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(stage);
    const unhide = hideChatWhileVisible(stage);

    apply();
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      unhide();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Heights are relative to the standing figure (522 units = 100% of the figure box).
  const size = (h: number) => ({ height: `${((h / BODY_UNITS) * 100).toFixed(2)}%` });

  return (
    <div ref={stageRef} className={styles.stage} data-view="front">
      <div className={styles.shadow} aria-hidden="true" />

      <div className={`${styles.layer} ${styles.front}`}>
        <div className={styles.pos}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={FRONT.src} alt="Joshua Jumbo's digital avatar" style={size(FRONT.h)} draggable={false} />
        </div>
      </div>
      <div className={`${styles.layer} ${styles.tq}`} aria-hidden="true">
        <div className={styles.pos}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={TQ.src} alt="" style={size(TQ.h)} draggable={false} />
        </div>
      </div>
      <div className={`${styles.layer} ${styles.tqm}`} aria-hidden="true">
        <div className={styles.pos}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={TQ.src} alt="" style={{ ...size(TQ.h), transform: "scaleX(-1)" }} draggable={false} />
        </div>
      </div>

      <span ref={hintRef} className={styles.hint}>
        Drag to turn
      </span>
    </div>
  );
}
