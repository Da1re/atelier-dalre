import type { Project } from '@/models/project'

interface ProjectCoverProps {
  project: Project
  companyLabel?: string
}

function coverColors(textColor?: string) {
  const isDark = !!textColor
  return {
    fg: textColor ?? 'var(--foreground)',
    fgMuted: isDark ? 'rgba(255,255,255,0.5)' : 'color-mix(in srgb, var(--foreground) 50%, transparent)',
    fgSub: isDark ? 'rgba(255,255,255,0.6)' : 'color-mix(in srgb, var(--foreground) 60%, transparent)',
    borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'color-mix(in srgb, var(--foreground) 10%, transparent)',
  }
}

export function ProjectCover({ project, companyLabel = 'Company' }: ProjectCoverProps) {
  const { fg, fgMuted, fgSub, borderColor } = coverColors(project.textColor)
  const meta = [
    { label: companyLabel, value: project.company },
    { label: 'Period', value: project.period },
    { label: 'Scope', value: project.contribution },
  ]

  return (
    <div
      className="mx-5 md:mx-15 rounded-[10px] p-6 md:p-15 mb-15"
      style={{ backgroundColor: project.coverColor }}
    >
      <div className="flex items-center gap-2.5 mb-4">
        <span
          className="text-xs font-semibold tracking-[2px] uppercase"
          style={{ color: fgMuted }}
        >
          {project.tag}
        </span>
        {project.status === 'in-progress' && (
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-primary text-background">
            진행중
          </span>
        )}
      </div>
      <h1
        className="text-[clamp(36px,10vw,56px)] font-normal tracking-[-3px] leading-none mb-4"
        style={{ color: fg }}
      >
        {project.title}
      </h1>
      <div className="flex items-center gap-4 mb-8">
        <p className="text-lg" style={{ color: fgSub }}>
          {project.subtitle}
        </p>
        {project.siteUrl && (
          <a
            href={project.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 flex items-center gap-1.5 text-[12px] font-semibold px-3.5 py-1.5 rounded-full border transition-opacity hover:opacity-70"
            style={{ borderColor, color: fg }}
          >
            사이트 바로가기 ↗
          </a>
        )}
      </div>

      <div
        className="flex flex-wrap gap-x-10 gap-y-4 text-sm pt-6"
        style={{ borderTop: `1px solid ${borderColor}`, color: fgMuted }}
      >
        {meta.map((item) => (
          <div key={item.label}>
            <span className="block text-[11px] tracking-[1px] uppercase mb-1">{item.label}</span>
            <span className="font-semibold" style={{ color: fg }}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
