import clsx from 'clsx'
import type { Project } from '@/models/project'

function CoverTape({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={clsx(
        'absolute h-[24px] w-[88px] bg-[#efe2bccc] [clip-path:polygon(0_10%,5%_0,10%_12%,15%_0,85%_0,90%_12%,95%_0,100%_10%,100%_90%,95%_100%,90%_88%,85%_100%,15%_100%,10%_88%,5%_100%,0_90%)] animate-[k-pop_.5s_cubic-bezier(.3,1.4,.5,1)_both] motion-reduce:animate-none md:h-[30px] md:w-[124px]',
        className,
      )}
    />
  )
}

interface ProjectCoverProps {
  project: Project
  companyLabel?: string
}

function coverColors(textColor?: string) {
  const isDark = !!textColor
  return {
    fg: textColor ?? 'var(--foreground)',
    fgMuted: isDark ? 'rgba(255,255,255,0.5)' : 'color-mix(in srgb, var(--foreground) 65%, transparent)',
    fgSub: isDark ? 'rgba(255,255,255,0.6)' : 'color-mix(in srgb, var(--foreground) 65%, transparent)',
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
      className="relative mx-5 md:mx-15 rounded-[10px] p-6 md:p-15 mb-15"
      style={{ backgroundColor: project.coverColor }}
    >
      <CoverTape className="-top-[11px] left-[20px] -rotate-7 [animation-delay:.3s] md:-top-[14px] md:left-[34px]" />
      <CoverTape className="-top-[10px] right-[24px] rotate-5 [animation-delay:.42s] md:-top-[13px] md:right-[46px]" />
      <div className="flex items-center gap-2.5 mb-4">
        <span
          className="text-xs font-semibold tracking-[2px] uppercase"
          style={{ color: fgMuted }}
        >
          {project.tag}
        </span>
        {project.status === 'in-progress' && (
          <span className="inline-block -rotate-8 rounded-[50%] border-2 border-[#111] bg-[#d9f2bf] px-[13px] pt-[5px] pb-[7px] font-lexend text-[13px] leading-none font-semibold tracking-[-.03em] text-[#111] animate-[k-stk_.55s_cubic-bezier(.3,1.6,.5,1)_.65s_both] motion-reduce:animate-none">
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
