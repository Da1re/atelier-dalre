'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import type { ProjectScreenshot } from '@/models/project'

interface ScreenshotsSectionProps {
  screenshots?: ProjectScreenshot[]
}

export function ScreenshotsSection({ screenshots }: ScreenshotsSectionProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const [active, setActive] = useState<ProjectScreenshot | null>(null)

  if (!screenshots || screenshots.length === 0) return null

  const openShot = (shot: ProjectScreenshot, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setActive(shot)
    dialogRef.current?.showModal()
  }
  const closeShot = () => dialogRef.current?.close()
  const handleClose = () => {
    setActive(null)
    triggerRef.current?.focus()
  }
  const closeOnBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) closeShot()
  }

  return (
    <div className="px-5 md:px-15 mb-15">
      <h2 className="text-[13px] font-semibold tracking-[2px] text-foreground/65 uppercase mb-8">
        Screenshots
      </h2>
      <ul className="grid gap-6 md:grid-cols-2">
        {screenshots.map((shot) => (
          <li key={shot.src}>
            <figure>
              <button
                type="button"
                onClick={(e) => openShot(shot, e.currentTarget)}
                className="block w-full overflow-hidden rounded-[10px] border border-foreground/10 cursor-pointer transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="w-full h-auto"
                />
                <span className="sr-only">크게 보기</span>
              </button>
              <figcaption className="mt-3 text-[13px] text-foreground/65">
                {shot.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={active?.caption}
        onClose={handleClose}
        onClick={closeOnBackdrop}
        className="m-auto max-w-[min(94vw,1400px)] max-h-[94vh] p-0 bg-transparent backdrop:bg-black/75"
      >
        <div className="flex flex-col items-end gap-3">
          <button
            type="button"
            onClick={closeShot}
            className="rounded-full bg-background px-4 py-2 text-[13px] font-semibold text-foreground cursor-pointer transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            닫기
          </button>
          {active && (
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="94vw"
              className="h-auto max-h-[84vh] w-auto max-w-full rounded-[10px]"
            />
          )}
        </div>
      </dialog>
    </div>
  )
}
