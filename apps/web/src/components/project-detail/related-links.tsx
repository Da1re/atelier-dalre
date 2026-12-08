import Link from 'next/link'
import type { ProjectLink } from '@/models/project'

interface RelatedLinksProps {
  links?: ProjectLink[]
  title?: string
}

export function RelatedLinks({ links, title = 'Design Notes' }: RelatedLinksProps) {
  if (!links || links.length === 0) return null

  return (
    <div className="px-5 md:px-15 mb-15">
      <h2 className="text-[13px] font-semibold tracking-[2px] text-foreground/40 uppercase mb-6">
        {title}
      </h2>
      <ul className="flex flex-wrap gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <LinkChip link={link} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function linkBehavior(href: string) {
  if (!href.startsWith('http')) return { arrow: '→' }
  return { arrow: '↗', target: '_blank', rel: 'noopener noreferrer', note: '(새 창)' }
}

interface LinkChipProps {
  link: ProjectLink
}

function LinkChip({ link }: LinkChipProps) {
  const behavior = linkBehavior(link.href)

  return (
    <Link
      href={link.href}
      target={behavior.target}
      rel={behavior.rel}
      className="inline-flex items-center gap-1.5 font-ui text-[13px] font-semibold px-4 py-2 rounded-full border border-primary/25 text-primary hover:bg-primary hover:text-background transition-colors"
    >
      {link.label}
      <span aria-hidden>{behavior.arrow}</span>
      {behavior.note && <span className="sr-only">{behavior.note}</span>}
    </Link>
  )
}
