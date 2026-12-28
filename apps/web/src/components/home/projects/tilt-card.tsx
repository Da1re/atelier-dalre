import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";

const KIND_CLASS = {
  text: "flex flex-col p-[clamp(14px,1.8cqi,24px)]",
  flow: "grid p-[clamp(14px,1.8cqi,24px)]",
  shot: "grid place-items-center px-[14px] pt-[14px] pb-[44px]",
} as const;

interface TiltCardProps {
  bg: string;
  fg?: string;
  r: string;
  y: string;
  fx: string;
  index: number;
  kind: keyof typeof KIND_CLASS;
  children: ReactNode;
}

export function TiltCard({ bg, fg = "#111", r, y, fx, index, kind, children }: TiltCardProps) {
  const style = {
    "--bg": bg,
    "--fg": fg,
    "--r": r,
    "--y": y,
    "--fx": fx,
    animationDelay: `${0.2 + index * 0.06}s`,
  } as CSSProperties;

  return (
    <div
      style={style}
      className={clsx(
        "relative mx-[-.5%] aspect-[.8] w-[23.5%] flex-none translate-y-(--y) rotate-(--r) overflow-hidden rounded-[8px] bg-(--bg) text-(--fg) shadow-[0_18px_28px_-16px_#0009] animate-[k-fan_.9s_cubic-bezier(.3,1.2,.5,1)_both] @min-[760px]:group-data-[compact]/pgf:mx-[.6%] @min-[760px]:group-data-[compact]/pgf:w-[22%] @max-[760px]:mx-[1.5%] @max-[760px]:aspect-auto @max-[760px]:min-h-[210px] @max-[760px]:w-[47%] @max-[760px]:translate-y-0",
        KIND_CLASS[kind],
      )}
    >
      {children}
    </div>
  );
}
