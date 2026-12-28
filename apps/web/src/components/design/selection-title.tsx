import clsx from "clsx";
import type { CSSProperties } from "react";

function SelectionHandle({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={clsx(
        "absolute h-[1.74em] w-[.05em] bg-(--sel) after:absolute after:left-1/2 after:-ml-[.15em] after:size-[.3em] after:rounded-full after:bg-(--sel) after:content-[''] animate-[k-hd_.45s_cubic-bezier(.3,1.6,.5,1)_1.05s_both] motion-reduce:animate-none",
        className,
      )}
    />
  );
}

interface SelectionTitleProps {
  title: string;
  className?: string;
  style?: CSSProperties;
}

export function SelectionTitle({ title, className, style }: SelectionTitleProps) {
  return (
    <h1
      className={clsx("mt-[.62em] [--sb:#cfe5ec] [--sel:#0e6a8c] dark:[--sb:#1f3a43] dark:[--sel:#4fa3c4]", className)}
      style={style}
    >
      <span className="relative bg-[linear-gradient(var(--sb),var(--sb))] bg-no-repeat bg-[length:100%_100%] px-[.14em] pt-[.05em] pb-[.1em] [box-decoration-break:clone] transition-[background-size] delay-250 duration-900 ease-[cubic-bezier(.6,0,.3,1)] starting:bg-[length:0%_100%] motion-reduce:transition-none">
        <SelectionHandle className="-top-[.4em] -left-[.025em] after:-top-[.15em]" />
        <SelectionHandle className="-right-[.025em] -bottom-[.4em] after:-bottom-[.15em]" />
        {title}
      </span>
    </h1>
  );
}
