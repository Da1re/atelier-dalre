import Link from "next/link";
import type { Project } from "@/models/project";

interface SideProjectCardProps {
  project: Project;
}

function cardColors(textColor?: string) {
  const isDark = !!textColor;
  return {
    fg: textColor ?? "var(--foreground)",
    fgMuted: isDark
      ? "rgba(255,255,255,0.6)"
      : "color-mix(in srgb, var(--foreground) 60%, transparent)",
    fgSubtle: isDark
      ? "rgba(255,255,255,0.4)"
      : "color-mix(in srgb, var(--foreground) 40%, transparent)",
    tagBg: isDark
      ? "rgba(255,255,255,0.15)"
      : "color-mix(in srgb, var(--background) 85%, transparent)",
    keywordBorder: isDark
      ? "rgba(255,255,255,0.3)"
      : "color-mix(in srgb, var(--foreground) 25%, transparent)",
  };
}

export function SideProjectCard({ project }: SideProjectCardProps) {
  const c = cardColors(project.textColor);

  return (
    <Link
      href={`/side-projects/${project.slug}`}
      className="group relative rounded-[10px] overflow-hidden min-h-80 md:min-h-95 flex flex-col justify-between p-6 md:p-10 cursor-pointer transition-transform duration-300 hover:scale-[1.015] hover:z-10"
      style={{ backgroundColor: project.coverColor }}
    >
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span
            className="text-xs font-semibold tracking-[2px] uppercase"
            style={{ color: c.fgMuted }}
          >
            {project.tag}
          </span>
          {project.status === "in-progress" && (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-primary text-background">
              진행중
            </span>
          )}
        </div>
        <p className="text-xs" style={{ color: c.fgSubtle }}>
          {project.period} · {project.company}
        </p>
      </div>

      <div>
        <h2
          className="text-lg md:text-2xl font-normal tracking-[-0.5px] md:tracking-[-1.5px] leading-[1.1] mb-2.5 group-hover:opacity-70 transition-opacity"
          style={{ color: c.fg }}
        >
          {project.title}
        </h2>
        <p className="text-sm leading-[1.6] mb-4" style={{ color: c.fgMuted }}>
          {project.subtitle}
        </p>
        <KeywordChips
          keywords={project.retroKeywords ?? []}
          color={c.fg}
          borderColor={c.keywordBorder}
        />
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-semibold px-2.5 py-0.75 rounded-full"
              style={{ backgroundColor: c.tagBg, color: c.fg }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <span
        aria-hidden
        className="absolute top-6 right-6 md:top-10 md:right-10 text-lg group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
        style={{ color: c.fgSubtle }}
      >
        ↗
      </span>
    </Link>
  );
}

interface KeywordChipsProps {
  keywords: string[];
  color: string;
  borderColor: string;
}

function KeywordChips({ keywords, color, borderColor }: KeywordChipsProps) {
  if (keywords.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 mb-3">
      {keywords.slice(0, 2).map((kw) => (
        <span
          key={kw}
          className="text-[10.5px] font-medium px-2.5 py-1 rounded-full border"
          style={{ borderColor, color }}
        >
          {kw}
        </span>
      ))}
    </div>
  );
}
