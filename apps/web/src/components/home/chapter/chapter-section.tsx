import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";
import { RevealSection } from "../shared/reveal-section";

interface ChapterColors {
  selection: string;
  word: string;
  note: string;
  noteBg?: string;
  handle?: string;
}

interface ChapterSectionProps {
  id: string;
  number: string;
  title: string;
  topics: string;
  colors: ChapterColors;
  art: ReactNode;
  className?: string;
}

export function ChapterSection({ id, number, title, topics, colors, art, className }: ChapterSectionProps) {
  const style = {
    "--sb": colors.selection,
    "--cw": colors.word,
    "--cn": colors.note,
    "--cnb": colors.noteBg ?? "transparent",
    "--sel": colors.handle ?? "#1597d1",
  } as CSSProperties;

  return (
    <RevealSection
      id={id}
      aria-labelledby={`${id}-title`}
      style={style}
      className={clsx(
        "grid min-h-[clamp(340px,42cqi,540px)] place-items-center overflow-clip px-[clamp(16px,5cqi,64px)] pt-[clamp(70px,10cqi,130px)] pb-[clamp(80px,11cqi,140px)] @max-[760px]:min-h-[300px] @max-[760px]:px-[16px] @max-[760px]:pt-[70px] @max-[760px]:pb-[90px]",
        className,
      )}
    >
      {art}
      <div className="relative z-1 px-[.28em] pt-[.1em] pb-[.2em] text-center font-lexend text-[9.4cqi] leading-[1.05] font-extrabold tracking-[-.07em] before:absolute before:inset-0 before:origin-[0_50%] before:bg-(--sb) before:animate-[k-sweep_.9s_cubic-bezier(.6,0,.3,1)_.35s_both] @max-[760px]:text-[12.5cqi]">
        <span
          aria-hidden="true"
          className="absolute -top-[.46em] bottom-0 -left-[.03em] w-[.06em] bg-(--sel) after:absolute after:-top-[.2em] after:left-1/2 after:-ml-[.2em] after:size-[.4em] after:rounded-full after:bg-(--sel) animate-[k-hd_.45s_cubic-bezier(.3,1.6,.5,1)_1.15s_both]"
        />
        <h2
          id={`${id}-title`}
          className="relative m-0 whitespace-nowrap text-(--cw) [filter:url(#grain)] @max-[760px]:whitespace-normal"
        >
          {title}
        </h2>
        <span
          aria-hidden="true"
          className="absolute top-0 -right-[.03em] -bottom-[.46em] w-[.06em] bg-(--sel) after:absolute after:-bottom-[.2em] after:left-1/2 after:-ml-[.2em] after:size-[.4em] after:rounded-full after:bg-(--sel) animate-[k-hd_.45s_cubic-bezier(.3,1.6,.5,1)_1.15s_both]"
        />
      </div>
      <p className="absolute bottom-[clamp(20px,2.8cqi,34px)] left-[clamp(16px,5cqi,64px)] z-1 m-0 rounded-full bg-(--cnb) px-[10px] py-[6px] font-mono text-[clamp(14px,1.4cqi,17px)] leading-[1.2] font-medium tracking-[-.02em] text-(--cn)">
        <b className="mr-[.6em] font-bold">{number}</b>
        {topics}
      </p>
    </RevealSection>
  );
}
