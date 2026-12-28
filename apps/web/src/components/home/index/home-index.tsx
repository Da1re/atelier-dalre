import Image from "next/image";
import type { CSSProperties } from "react";
import { RevealSection } from "../shared/reveal-section";

const CHAPTERS = [
  { label: "design system", href: "#design-system", x: "42%", y: "12%", xm: "6%", ym: "52%", r: "-7deg", c: "#1fe0f0" },
  { label: "public sector", href: "#public-sector", x: "58%", y: "40%", xm: "40%", ym: "68%", r: "9deg", c: "#ffe11a" },
  { label: "side projects", href: "#side-projects", x: "67%", y: "21%", xm: "36%", ym: "37%", r: "4deg", c: "#22e01f" },
];

const stickerStyle = (chapter: (typeof CHAPTERS)[number], i: number) =>
  ({
    "--x": chapter.x,
    "--y": chapter.y,
    "--xm": chapter.xm,
    "--ym": chapter.ym,
    "--r": chapter.r,
    "--c": chapter.c,
    animationDelay: `${0.5 + i * 0.12}s`,
  }) as CSSProperties;

export function HomeIndex() {
  return (
    <RevealSection
      aria-labelledby="home-index-title"
      data-header-tone="photo"
      className="aspect-[2.5] overflow-hidden bg-[#2b8fd0] @max-[760px]:aspect-[.95]"
    >
      <Image
        src="/images/con2_1.jpg"
        alt=""
        data-header-tone="photo"
        fill
        sizes="100vw"
        className="object-cover object-[50%_72%] [filter:saturate(1.3)_brightness(.78)]"
      />
      <h2
        id="home-index-title"
        className="absolute top-[9%] left-[4.5%] m-0 font-lexend text-[13cqi] leading-none font-extrabold tracking-[-.075em] text-white [filter:url(#grain)] animate-[k-pop_.8s_cubic-bezier(.3,1.4,.5,1)_.1s_both] @max-[760px]:top-[8%] @max-[760px]:text-[22cqi]"
      >
        index
      </h2>
      <nav aria-label="목차">
        {CHAPTERS.map((chapter, i) => (
          <a
            key={chapter.href}
            href={chapter.href}
            style={stickerStyle(chapter, i)}
            className="absolute top-(--y) left-(--x) inline-block cursor-pointer rounded-[50%] border-[.09em] border-[#111] bg-(--c) px-[.62em] pt-[.28em] pb-[.4em] font-mono text-[3.1cqi] leading-none font-medium tracking-[-.05em] whitespace-nowrap text-[#111] rotate-(--r) hover:scale-106 animate-[k-stk_.6s_cubic-bezier(.3,1.6,.5,1)_both] @max-[760px]:top-(--ym) @max-[760px]:left-(--xm) @max-[760px]:text-[6cqi]"
          >
            {chapter.label}
          </a>
        ))}
      </nav>
      <span
        aria-hidden="true"
        className="absolute right-0 -bottom-px left-0 h-[12%] rounded-tr-[clamp(24px,4cqi,56px)] bg-[#232427] @max-[760px]:h-[6%]"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[26%] w-[40%] bg-[#232427] [clip-path:polygon(0_0,82%_0,100%_100%,0_100%)] @max-[760px]:h-[12%] @max-[760px]:w-[56%]"
      />
    </RevealSection>
  );
}
