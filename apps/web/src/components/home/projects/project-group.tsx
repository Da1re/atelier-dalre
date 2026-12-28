import clsx from "clsx";
import type { ReactNode } from "react";
import { RevealSection } from "../shared/reveal-section";
import { ProjectTitleLink } from "./project-title-link";

const SPACING = {
  default: "mt-[clamp(64px,9cqi,120px)]",
  near: "mt-[clamp(48px,6cqi,80px)]",
  none: "mt-0",
} as const;

interface ProjectGroupProps {
  children: ReactNode;
  label?: string;
  heading?: { id: string; href: string; title: string; info: string };
  alignRight?: boolean;
  spacing?: keyof typeof SPACING;
  compact?: boolean;
}

export function ProjectGroup({
  children,
  label,
  heading,
  alignRight = false,
  spacing = "default",
  compact = false,
}: ProjectGroupProps) {
  const height = compact ? "h-[clamp(210px,19cqi,250px)]" : "h-[clamp(230px,22cqi,290px)]";
  const headingAlign = alignRight ? "text-right @max-[760px]:text-left" : "";
  return (
    <RevealSection
      as="article"
      aria-label={label}
      aria-labelledby={heading?.id}
      className={SPACING[spacing]}
    >
      {heading && (
        <div
          className={clsx("mx-[clamp(0px,3cqi,40px)] mb-[clamp(44px,4.6cqi,60px)]", headingAlign)}
        >
          <h3
            id={heading.id}
            className="m-0 font-lexend text-[clamp(26px,3.6cqi,46px)] leading-[1.12] font-extrabold tracking-[-.055em]"
          >
            <ProjectTitleLink href={heading.href}>{heading.title}</ProjectTitleLink>
          </h3>
          <p className="mt-[8px] mb-0 font-lexend text-[clamp(15px,1.4cqi,17px)] leading-[1.45] tracking-[-.03em] text-(--sub)">
            {heading.info}
          </p>
        </div>
      )}
      <div
        data-compact={compact ? "" : undefined}
        className={clsx(
          "group/pgf relative flex items-center justify-center rounded-[clamp(28px,4cqi,54px)] border-[1.5px] border-current px-[2%] @max-[760px]:h-auto @max-[760px]:flex-wrap @max-[760px]:gap-y-[16px] @max-[760px]:px-[4%] @max-[760px]:py-[26px]",
          height,
        )}
      >
        {children}
      </div>
    </RevealSection>
  );
}
