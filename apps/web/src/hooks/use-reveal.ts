"use client";

import { useEffect, useRef, useState } from "react";

export type RevealMode = "hero" | "body";

function isFiniteCssAnimation(animation: Animation) {
  if (!(animation instanceof CSSAnimation)) return false;
  return animation.effect?.getComputedTiming().endTime !== Infinity;
}

function playFrom(el: HTMLElement, rate: number) {
  const animations = el
    .getAnimations({ subtree: true })
    .filter(isFiniteCssAnimation);
  const time = Math.max(0, ...animations.map((a) => Number(a.currentTime ?? 0)));
  animations.forEach((animation) => {
    animation.playbackRate = rate;
    animation.play();
    animation.currentTime = time;
  });
}

function shouldShow(el: HTMLElement, mode: RevealMode, shown: boolean) {
  const rect = el.getBoundingClientRect();
  const viewport = window.innerHeight;
  if (mode === "hero") return rect.bottom > viewport * 0.35 && rect.top < viewport;
  if (rect.bottom <= 0) return shown;
  return rect.top < viewport * 0.88;
}

export function useReveal<T extends HTMLElement>(mode: RevealMode = "body") {
  const ref = useRef<T>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let shown = false;
    let begun = false;
    let frame = 0;

    const sync = () => {
      frame = 0;
      const next = shouldShow(el, mode, shown);
      if (next === shown) return;
      shown = next;
      if (shown && !begun) {
        begun = true;
        setStarted(true);
        return;
      }
      playFrom(el, shown ? 1 : -1.6);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [mode]);

  return { ref, started };
}
