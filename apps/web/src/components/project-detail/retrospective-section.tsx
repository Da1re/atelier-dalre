import type { ReactNode } from 'react'

interface RetrospectiveSectionProps {
  children: ReactNode
}

export function RetrospectiveSection({ children }: RetrospectiveSectionProps) {
  return (
    <div className="px-5 md:px-15 mb-15">
      <h2 className="text-[13px] font-semibold tracking-[2px] text-foreground/65 uppercase mb-8">
        Retrospective
      </h2>
      {children}
    </div>
  )
}
