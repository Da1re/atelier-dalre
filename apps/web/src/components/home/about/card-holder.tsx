import clsx from "clsx";
import type { ComponentProps } from "react";

export function CardHolder({ className, children, ...rest }: ComponentProps<"div">) {
  return (
    <div
      className={clsx(
        "relative col-start-1 row-start-1 rounded-[18px] border border-[#ffffffe6] bg-[linear-gradient(160deg,#ffffffb3,#ffffff4d_45%,#ffffff8c)] px-[10px] pt-[30px] pb-[10px] shadow-[inset_0_0_0_1px_#1d212914,0_30px_40px_-24px_#1d212980,0_2px_4px_#0000001a] backface-hidden after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-[linear-gradient(115deg,#0000_30%,#ffffff99_37%,#0000_45%,#0000_62%,#ffffff4d_65%,#0000_69%)]",
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="absolute top-[10px] left-1/2 h-[11px] w-[64px] -translate-x-1/2 rounded-[8px] bg-[#e6e6ec] shadow-[inset_0_2px_3px_#0005]"
      />
      <div className="relative flex aspect-[.63] flex-col rounded-[10px] bg-white text-[#111] shadow-[0_1px_2px_#0002]">
        {children}
      </div>
    </div>
  );
}
