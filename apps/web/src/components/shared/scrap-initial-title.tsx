import clsx from "clsx";
import type { CSSProperties } from "react";

const PAPER_CLASS = {
  news: "-translate-y-[.04em] -rotate-7 bg-[#f6f1e4] [background-image:repeating-linear-gradient(0deg,#0000_0_9px,#0000000d_9px_10px)] px-[.2em] pt-[.08em] pb-[.12em] font-abril text-[.78em] text-[#141414] not-italic [clip-path:polygon(0_4%,8%_0,22%_3%,38%_0,54%_4%,70%_0,86%_3%,100%_0,98%_18%,100%_36%,97%_54%,100%_72%,98%_90%,100%_100%,84%_97%,66%_100%,50%_96%,32%_100%,16%_97%,0_100%,2%_82%,0_64%,3%_46%,0_28%)]",
  pink: "translate-y-[.02em] rotate-5 rounded-[3px] bg-[#ffc8dc] pt-0 pr-[.2em] pb-[.06em] pl-[.16em] font-serif text-[.92em] text-[#1d1d1d] italic",
  dots: "-translate-y-[.06em] -rotate-3 bg-white [background-image:radial-gradient(#0000001a_1.2px,#0000_1.6px)] bg-[length:7px_7px] px-[.2em] pt-[.1em] pb-[.02em] font-bebas text-[.86em] text-[#e0362c] not-italic",
} as const;

interface ScrapInitialTitleProps {
  title: string;
  paper: keyof typeof PAPER_CLASS;
  className?: string;
  style?: CSSProperties;
}

export function ScrapInitialTitle({ title, paper, className, style }: ScrapInitialTitleProps) {
  const initial = title.slice(0, 1);
  const rest = title.slice(1);

  return (
    <h1 className={className} style={style}>
      <span className="sr-only">{title}</span>
      <span aria-hidden="true">
        <i
          className={clsx(
            "mr-[.04em] inline-grid place-items-center leading-none font-normal tracking-normal shadow-[0_3px_6px_-2px_#0004] animate-[k-flip_.6s_cubic-bezier(.3,1.5,.5,1)_.2s_both] motion-reduce:animate-none",
            PAPER_CLASS[paper],
          )}
        >
          {initial}
        </i>
        {rest}
      </span>
    </h1>
  );
}
