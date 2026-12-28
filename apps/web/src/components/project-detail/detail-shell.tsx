import clsx from 'clsx'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { HIGHLIGHT_SWIPE } from '@/components/shared/constants/highlight'

interface DetailShellProps {
  backHref: string
  backLabel: string
  children: ReactNode
}

export function DetailShell({ backHref, backLabel, children }: DetailShellProps) {
  return (
    <div className="pt-30 pb-25 max-w-screen-2xl mx-auto w-full">
      <div className="px-5 md:px-15 mb-10">
        <Link href={backHref} className={clsx('cursor-pointer text-[13px] text-foreground/65 hover:text-foreground', HIGHLIGHT_SWIPE)}>
          {backLabel}
        </Link>
      </div>
      {children}
    </div>
  )
}
