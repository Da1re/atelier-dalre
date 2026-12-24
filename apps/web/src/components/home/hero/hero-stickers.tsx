import type { CSSProperties } from "react";

import { YearSticker } from "./year-sticker";

const STICKERS = [
  { label: "frontend", x: "10.5%", y: "18.5%", xm: "5%", ym: "15%", r: "12deg", c: "#22e01f" },
  { label: "a11y", x: "70%", y: "16%", xm: "72%", ym: "12%", r: "4deg", c: "#ff2fd2" },
  { label: "design system", x: "19%", y: "61%", xm: "4%", ym: "64%", r: "-8deg", c: "#1fe0f0" },
];

const stickerStyle = (s: (typeof STICKERS)[number], i: number) =>
  ({
    "--x": s.x,
    "--y": s.y,
    "--xm": s.xm,
    "--ym": s.ym,
    "--r": s.r,
    "--c": s.c,
    animationDelay: `${0.9 + i * 0.12}s`,
  }) as CSSProperties;

export function HeroStickers() {
  return (
    <>
      {STICKERS.map((s, i) => (
        <span
          key={s.label}
          aria-hidden="true"
          style={stickerStyle(s, i)}
          className={`absolute inline-block rounded-[50%] border-[.09em] border-[#111] px-[.62em] pt-[.28em] pb-[.4em] leading-none whitespace-nowrap text-[#111] rotate-(--r) bg-(--c) animate-[k-stk_.6s_cubic-bezier(.3,1.6,.5,1)_both] left-(--x) top-(--y) font-mono text-[3.9cqi] font-medium tracking-[-.05em] @max-[760px]:left-(--xm) @max-[760px]:top-(--ym) @max-[760px]:text-[5.9cqi]`}
        >
          {s.label}
        </span>
      ))}
      <YearSticker />
    </>
  );
}
