import { AsteriskMark } from '@/components/shared/asterisk-mark'
import type { ProjectHighlight } from '@/models/project'

interface HighlightsSectionProps {
  highlights: ProjectHighlight[]
}

export function HighlightsSection({ highlights }: HighlightsSectionProps) {
  if (highlights.length === 0) return null

  return (
    <div className="px-5 md:px-15 mb-15">
      <h2 className="text-[13px] font-semibold tracking-[2px] text-foreground/65 uppercase mb-8">
        Key Highlights
      </h2>
      <div className="grid gap-4">
        {highlights.map((highlight, i) => (
          <div key={i} className="p-8 rounded-[10px] bg-white/60 dark:bg-foreground/5 border border-foreground/8">
            <div className="flex items-start gap-4">
              <AsteriskMark className="mt-2" />
              <div>
                <h3 className="text-lg font-semibold text-foreground tracking-[-0.5px] mb-2.5">
                  {highlight.title}
                </h3>
                <p className="text-[15px] text-foreground/65 leading-[1.8]">
                  {highlight.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
