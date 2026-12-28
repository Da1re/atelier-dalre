import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";
import { RevealSection } from "../shared/reveal-section";
import { ProjectTitleLink } from "./project-title-link";

interface ProjectFeatureProps {
  id: string;
  href: string;
  title: ReactNode;
  summary: string;
  meta: ReactNode;
  fitContent?: boolean;
  contentStyle?: CSSProperties;
  children: ReactNode;
  after?: ReactNode;
}

export function ProjectFeature({
  id,
  href,
  title,
  summary,
  meta,
  fitContent = false,
  contentStyle,
  children,
  after,
}: ProjectFeatureProps) {
  const minHeight = fitContent ? "min-h-0" : "min-h-[clamp(300px,36cqi,470px)]";
  return (
    <RevealSection as="article" aria-labelledby={id}>
      <header className="mb-[clamp(26px,3.6cqi,48px)] flex items-start justify-between gap-x-[48px] gap-y-[22px] @max-[760px]:flex-col">
        <h3
          id={id}
          className="m-0 flex-none font-lexend text-[clamp(34px,5cqi,66px)] leading-[1.04] font-extrabold tracking-[-.06em]"
        >
          <ProjectTitleLink href={href}>{title}</ProjectTitleLink>
        </h3>
        <div className="max-w-[33em] text-right font-lexend text-[clamp(16px,1.65cqi,21px)] leading-[1.5] font-light tracking-[-.03em] @max-[760px]:text-left">
          <p className="m-0">{summary}</p>
          <p className="mt-[.8em] mb-0 text-[.82em] leading-[1.55] text-(--sub)">{meta}</p>
        </div>
      </header>
      <div
        style={contentStyle}
        className={clsx(
          "relative grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] overflow-hidden rounded-[clamp(28px,4.6cqi,62px)] animate-[k-rise_.9s_cubic-bezier(.2,.8,.2,1)_.2s_both] @max-[760px]:grid-cols-1",
          minHeight,
        )}
      >
        {children}
      </div>
      {after}
    </RevealSection>
  );
}
