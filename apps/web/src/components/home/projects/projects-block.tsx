import clsx from "clsx";
import type { ReactNode } from "react";

interface ProjectsBlockProps {
  dark?: boolean;
  children: ReactNode;
}

export function ProjectsBlock({ dark = false, children }: ProjectsBlockProps) {
  const tone = dark ? "bg-[#232427] text-white [--sub:#b8bec8]" : "bg-white text-[#111] [--sub:#4a4f58] dark:bg-background dark:text-foreground dark:[--sub:#b8bec8]";
  return <div className={clsx("px-[clamp(16px,5cqi,64px)] py-[clamp(56px,8cqi,110px)]", tone)}>{children}</div>;
}
