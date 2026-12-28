"use client";

import { useSyncExternalStore, type CSSProperties } from "react";

const subscribe = () => () => {};
const currentYear = () => String(new Date().getFullYear());

export function YearSticker() {
  const year = useSyncExternalStore(subscribe, currentYear, () => "");

  if (!year) return null;

  return (
    <span
      aria-hidden="true"
      style={{ "--r": "-9deg", "--c": "#ffe11a", animationDelay: "1.26s" } as CSSProperties}
      className="absolute inline-block rounded-[50%] border-[.09em] border-[#111] px-[.62em] pt-[.28em] pb-[.4em] leading-none whitespace-nowrap text-[#111] rotate-(--r) bg-(--c) animate-[k-stk_.6s_cubic-bezier(.3,1.6,.5,1)_both] left-[73%] top-[51%] font-lexend text-[5.2cqi] font-semibold tracking-[-.06em] @max-[760px]:left-[60%] @max-[760px]:top-[50%] @max-[760px]:text-[7.8cqi]"
    >
      {year}
    </span>
  );
}
