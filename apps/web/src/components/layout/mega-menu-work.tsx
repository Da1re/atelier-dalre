"use client";

import clsx from "clsx";
import Link from "next/link";
import { HIGHLIGHT_SWIPE } from "@/components/shared/constants/highlight";
import { PROJECTS } from "@/models/project-data";
import type { Project } from "@/models/project";

interface Props {
  onItemClick: () => void;
}

const PREVIEW_PROJECTS: Project[] = PROJECTS.filter(
  (project) => project.starred,
).slice(0, 3);

export const MegaMenuWork = ({ onItemClick }: Props) => {
  return (
    <div className="border-t border-foreground/8 px-5 md:px-10 py-8 md:py-10">
      <div className="grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 md:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] font-medium tracking-[.12em] uppercase text-foreground/65 mb-3">
                Selected Work
              </p>
              <h3
                className="font-mono font-normal tracking-[-.07em] text-foreground leading-[0.95]"
                style={{ fontSize: "clamp(28px, 3.5vw, 48px)" }}
              >
                Work
              </h3>
              <p className="text-xs text-foreground/65 mt-3 leading-[1.6]">
                프론트엔드 개발자로서의 기록.
              </p>
            </div>
            <Link
              href="/work"
              onClick={onItemClick}
              className={clsx(
                "inline-flex items-center gap-2 text-[12px] font-semibold tracking-[1px] uppercase text-foreground self-start border-b border-foreground/30 pb-1 cursor-pointer dark:bg-[length:0%_100%] dark:duration-200 dark:hover:bg-[length:100%_100%]",
                HIGHLIGHT_SWIPE,
              )}
            >
              모두 보기 <span aria-hidden>↗</span>
            </Link>
          </div>

          <div className="col-span-12 md:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
            {PREVIEW_PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                onClick={onItemClick}
                className="group relative rounded-[10px] overflow-hidden p-5 min-h-44 md:min-h-52 flex flex-col justify-between transition-all duration-200 hover:scale-[1.015]"
                style={{ backgroundColor: project.coverColor }}
              >
                <span className="font-mono text-[10px] font-medium tracking-[.12em] uppercase text-foreground/65">
                  {project.tag}
                </span>
                <div>
                  <h4 className="text-base md:text-lg font-normal tracking-[-0.5px] leading-[1.2] text-foreground mb-1.5 line-clamp-2 group-hover:opacity-70 transition-opacity">
                    {project.title}
                  </h4>
                  <p className="text-[11px] text-foreground/65 leading-normal line-clamp-2">
                    {project.subtitle}
                  </p>
                </div>
                <span className="absolute top-4 right-4 text-sm text-foreground/30 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
  );
};
