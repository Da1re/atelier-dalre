"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

function isPastStart() {
  const start = document.querySelector<HTMLElement>("[data-top-start]");
  if (!start) return window.scrollY > 400;
  return -start.getBoundingClientRect().top > start.offsetHeight * 0.4;
}

function stopLine() {
  const stop = document.querySelector("[data-top-stop]");
  if (!stop) return Infinity;
  return stop.getBoundingClientRect().top - 18;
}

export function useScrollTopState(buttonRef: RefObject<HTMLElement | null>) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [lift, setLift] = useState(0);
  const liftRef = useRef(0);

  useEffect(() => {
    let frame = 0;
    const sync = () => {
      frame = 0;
      setVisible(isPastStart());
      const button = buttonRef.current;
      if (!button) return;
      const next = Math.max(0, button.getBoundingClientRect().bottom + liftRef.current - stopLine());
      liftRef.current = next;
      setLift(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("animationend", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("animationend", schedule);
    };
  }, [buttonRef, pathname]);

  return { visible, lift };
}
