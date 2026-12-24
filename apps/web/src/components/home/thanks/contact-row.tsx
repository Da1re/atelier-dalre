import clsx from "clsx";
import { HIGHLIGHT_SWIPE } from "@/components/shared/constants/highlight";

interface ContactRowProps {
  label: string;
  href: string;
  address: string;
  external: boolean;
}

export function ContactRow({ label, href, address, external }: ContactRowProps) {
  const target = external ? "_blank" : undefined;
  const rel = external ? "noopener noreferrer" : undefined;
  return (
    <li
      className="grid gap-[4px] border-b border-dashed border-[#00000026] py-[11px] last:border-b-0 last:pb-0"
    >
      <span className="font-mono text-[11px] leading-none font-medium tracking-[.16em] text-[#666] uppercase">
        {label}
      </span>
      <a
        href={href}
        target={target}
        rel={rel}
        className={clsx(
          "cursor-pointer justify-self-start font-lexend text-[14.5px] leading-[1.3] font-semibold tracking-[-.02em] text-[#111] underline decoration-1 underline-offset-4 [overflow-wrap:anywhere] @max-[760px]:text-[13.5px]",
          HIGHLIGHT_SWIPE,
        )}
      >
        {address}
        {external && (
          <>
            <span aria-hidden="true"> ↗</span>
            <span className="sr-only">(새 창)</span>
          </>
        )}
      </a>
    </li>
  );
}
