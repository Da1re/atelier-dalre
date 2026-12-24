import clsx from "clsx";
import type { ReactNode } from "react";

interface FeaturePaneProps {
  background: string;
  full?: boolean;
  caption?: string;
  children: ReactNode;
}

export function FeaturePane({ background, full = false, caption, children }: FeaturePaneProps) {
  return (
    <div
      style={{ background }}
      className={clsx(
        "relative grid place-items-center px-[clamp(20px,3cqi,40px)] pt-[clamp(28px,3.6cqi,48px)] pb-[clamp(52px,5cqi,64px)] text-[#111] @max-[760px]:px-[16px] @max-[760px]:pt-[30px] @max-[760px]:pb-[60px]",
        full && "col-span-full",
      )}
    >
      {children}
      {caption && (
        <span className="absolute bottom-[14px] left-[14px] rounded-full bg-[#ffffffe0] px-[10px] py-[6px] font-sans text-[14px] leading-none font-medium whitespace-nowrap text-[#3a3f48]">
          {caption}
        </span>
      )}
    </div>
  );
}
