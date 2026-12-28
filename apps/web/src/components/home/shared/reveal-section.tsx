"use client";

import clsx from "clsx";
import type { ComponentProps } from "react";
import { useReveal } from "@/hooks/use-reveal";
import type { RevealMode } from "@/hooks/use-reveal";

interface RevealSectionProps extends ComponentProps<"section"> {
  mode?: RevealMode;
  as?: "section" | "article";
}

export function RevealSection({
  mode = "body",
  as: Tag = "section",
  className,
  children,
  ...rest
}: RevealSectionProps) {
  const { ref, started } = useReveal<HTMLElement>(mode);
  return (
    <Tag
      ref={ref}
      data-go={started ? "" : undefined}
      className={clsx("group/rv relative", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
