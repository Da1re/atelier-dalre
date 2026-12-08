import Link from 'next/link'
import { PROJECTS } from '@/models/project-data'

interface OtherProjectsProps {
  currentSlug: string
}

export function OtherProjects({ currentSlug }: OtherProjectsProps) {
  const others = PROJECTS.filter((p) => p.slug !== currentSlug).slice(0, 3)

  return (
    <div className="px-5 md:px-15 border-t border-foreground/10 pt-10">
      <h2 className="text-[13px] font-semibold tracking-[2px] text-foreground/40 uppercase mb-6">
        Other Projects
      </h2>
      <div className="flex gap-4">
        {others.map((p) => {
          const isDark = !!p.textColor
          const fg = p.textColor ?? 'var(--foreground)'
          const fgMuted = isDark ? 'rgba(255,255,255,0.5)' : 'color-mix(in srgb, var(--foreground) 50%, transparent)'

          return (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              className="group flex-1 p-6 rounded-[10px] hover:opacity-80 transition-opacity"
              style={{ backgroundColor: p.coverColor }}
            >
              <span
                className="block text-[11px] font-semibold tracking-[1px] uppercase mb-2"
                style={{ color: fgMuted }}
              >
                {p.tag}
              </span>
              <h3
                className="text-base font-normal tracking-[-0.5px] leading-[1.3]"
                style={{ color: fg }}
              >
                {p.title}
              </h3>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
