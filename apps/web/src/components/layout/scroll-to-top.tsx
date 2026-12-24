"use client";

import clsx from "clsx";
import { useRef } from "react";
import { useScrollTopState } from "@/hooks/use-scroll-top-state";

function focusPageHeading() {
  const heading = document.querySelector<HTMLElement>("main h1");
  if (!heading) return;
  heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
  heading.addEventListener("blur", () => heading.removeAttribute("tabindex"), { once: true });
}

export const ScrollToTop = () => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { visible, lift } = useScrollTopState(buttonRef);

  const handleClick = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
    focusPageHeading();
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      aria-label="맨 위로"
      style={{ transform: `translateY(${-lift}px) rotate(-5deg)` }}
      className={clsx(
        "group/top fixed right-[clamp(14px,2vw,26px)] bottom-[clamp(14px,2vw,26px)] z-40 aspect-square w-[56px] cursor-pointer rounded-[24%] border-0 bg-[linear-gradient(180deg,#fff_0,#f1eee7_26%,#cdc7ba_100%)] p-0 shadow-[inset_0_2px_1px_#fff,inset_0_-5px_7px_#0000002e,0_3px_0_#b7b0a2,0_14px_18px_-10px_#0009] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#1597d1] active:shadow-[inset_0_2px_1px_#fff,inset_0_-4px_6px_#0000002e,0_1px_0_#b7b0a2,0_8px_12px_-8px_#0009] motion-reduce:transition-none max-[760px]:right-[14px] max-[760px]:bottom-[14px] max-[760px]:w-[48px]",
        visible
          ? "visible translate-y-0 opacity-100 [transition:opacity_.3s,translate_.4s_cubic-bezier(.3,1.5,.5,1),visibility_0s]"
          : "invisible translate-y-[16px] opacity-0 [transition:opacity_.3s,translate_.4s_cubic-bezier(.3,1.5,.5,1),visibility_0s_.4s]",
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-[10%] top-[9%] bottom-[16%] grid place-content-center justify-items-center gap-[2px] rounded-[20%] bg-[linear-gradient(180deg,#fff,#f3f0ea)] text-[#232427] shadow-[0_0_0_1.5px_#ffffffb3,inset_0_-3px_5px_#0000001a,0_2px_4px_#0003] transition-[translate] duration-[120ms] group-active/top:translate-y-[2px] motion-reduce:transition-none"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-[17px] fill-none stroke-current stroke-[2.4] transition-[translate] duration-[250ms] ease-[cubic-bezier(.3,1.5,.5,1)] [stroke-linecap:round] [stroke-linejoin:round] group-hover/top:-translate-y-[3px] motion-reduce:transition-none max-[760px]:size-[15px]"
        >
          <path d="M12 19V6M6.5 11.5L12 6l5.5 5.5" />
        </svg>
        <b className="font-mono text-[10px] leading-none font-medium tracking-[.06em] max-[760px]:text-[9px]">TOP</b>
      </span>
    </button>
  );
};
