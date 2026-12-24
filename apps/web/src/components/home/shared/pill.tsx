import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";

interface PillProps {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function Pill({ className, style, children }: PillProps) {
  return (
    <span
      style={style}
      className={clsx(
        "inline-block rounded-full border-[.1em] border-[#111] bg-white px-[1.25em] pt-[.42em] pb-[.5em] font-lexend font-medium leading-none tracking-[-.06em] whitespace-nowrap text-[#111]",
        className,
      )}
    >
      {children}
    </span>
  );
}
