"use client";

import clsx from "clsx";
import { useState } from "react";
import type { MouseEvent } from "react";
import { BadgeLanyard } from "./badge-lanyard";
import { FlipHint } from "./flip-hint";
import { IdCardBack } from "./id-card-back";
import { IdCardFront } from "./id-card-front";

export function IdBadge() {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((prev) => !prev);

  const handleCardClick = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("a")) return;
    toggle();
  };

  return (
    <div
      role="group"
      aria-label="목걸이 사원증: Subin Yoo, Frontend Developer, Since 2022"
      className="pointer-events-none absolute top-[-44px] left-[-1.5%] z-2 h-[640px] w-[36%] @max-[760px]:top-[-20px] @max-[760px]:left-1/2 @max-[760px]:h-[520px] @max-[760px]:w-[min(300px,84%)] @max-[760px]:-translate-x-1/2"
    >
      <div className="pointer-events-auto absolute top-[84px] left-1/2 w-[min(262px,80%)] origin-[50%_-20px] -translate-x-1/2 -rotate-5 animate-[k-sway_2.8s_cubic-bezier(.3,.6,.4,1)_.3s_both] @max-[760px]:top-[96px] @max-[760px]:w-[min(240px,80%)]">
        <BadgeLanyard />
        <div onClick={handleCardClick} className="group/fw cursor-pointer perspective-[1400px]">
          <div
            className={clsx(
              "grid transition-[rotate] duration-800 ease-[cubic-bezier(.3,1.25,.5,1)] transform-3d group-hover/fw:animate-none group-hover/fw:[rotate:y_180deg] has-focus-visible:animate-none motion-reduce:transition-none [&:has([data-back]_:focus-visible)]:[rotate:y_180deg] [&:has([data-front]_:focus-visible)]:[rotate:y_0deg]",
              flipped ? "[rotate:y_180deg]" : "animate-[k-peek_5.5s_ease-in-out_2.5s_infinite]",
            )}
          >
            <IdCardFront />
            <IdCardBack />
          </div>
        </div>
        <FlipHint pressed={flipped} onToggle={toggle} />
      </div>
    </div>
  );
}
