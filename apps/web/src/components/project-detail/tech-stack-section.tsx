import type { CSSProperties } from 'react'

interface TechStackSectionProps {
  techStack: string[]
}

export function TechStackSection({ techStack }: TechStackSectionProps) {
  return (
    <div className="px-5 md:px-15 mb-15">
      <h2 className="text-[13px] font-semibold tracking-[2px] text-foreground/65 uppercase mb-4">
        Tech Stack
      </h2>
      <div className="flex flex-wrap gap-x-3.5 gap-y-3 pt-1">
        {techStack.map((tech, i) => {
          const style = {
            '--kr': `${[-2.5, 1.5, -1, 2][i % 4]}deg`,
            '--ky': '0px',
            animationDelay: `${i * 0.07 + 0.2}s`,
          } as CSSProperties

          return (
            <span
              key={tech}
              style={style}
              className="relative inline-block rotate-(--kr) rounded-[12px] bg-[linear-gradient(180deg,#fffaf2,#efe6d8_30%,#c4b69e)] px-[19px] pt-[10px] pb-[15px] font-mono text-[13px] font-medium text-[#2c2a25] shadow-[inset_0_2px_1px_#fff9,inset_0_-4px_6px_#0000002e,0_2px_0_#b3a48a,0_14px_16px_-11px_#000a] before:absolute before:inset-[4px_5px_9px] before:rounded-[9px] before:bg-[linear-gradient(180deg,#faf5ec,#e8dfd1)] before:shadow-[0_0_0_1px_#fff8,inset_0_-2px_3px_#0000001f] before:content-[''] animate-[k-tumble_.8s_cubic-bezier(.3,1.5,.5,1)_both] motion-reduce:animate-none"
            >
              <span className="relative">{tech}</span>
            </span>
          )
        })}
      </div>
    </div>
  )
}
