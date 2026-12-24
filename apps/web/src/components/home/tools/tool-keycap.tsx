import type { CSSProperties } from "react";

interface ToolKeycapProps {
  label: string;
  name: string;
  colors: string[];
  r: string;
  y: string;
  index: number;
}

export function ToolKeycap({ label, name, colors, r, y, index }: ToolKeycapProps) {
  const [light, base, dark, topLight, topDark, ink] = colors;
  const style = {
    "--kl": light,
    "--kb": base,
    "--kd": dark,
    "--ki": topLight,
    "--kj": topDark,
    "--kf": ink,
    "--kr": r,
    "--ky": y,
    animationDelay: `${index * 0.08 + 0.25}s`,
  } as CSSProperties;

  return (
    <span
      role="img"
      aria-label={name}
      style={style}
      className="relative aspect-square w-[clamp(64px,10cqi,128px)] flex-none translate-y-(--ky) rotate-(--kr) rounded-[24%] bg-[linear-gradient(180deg,var(--kl)_0,var(--kb)_26%,var(--kd)_100%)] shadow-[inset_0_2px_1px_#ffffff80,inset_0_-5px_7px_#00000038,0_3px_0_var(--kd),0_18px_22px_-12px_#000000a6] animate-[k-tumble_.9s_cubic-bezier(.3,1.5,.5,1)_both] @max-[760px]:w-[min(96px,100%)]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-[10%] top-[10%] bottom-[15%] grid place-items-center rounded-[20%] bg-[linear-gradient(180deg,var(--ki),var(--kj))] font-lexend text-[clamp(25px,4.1cqi,52px)] leading-none font-bold tracking-[-.04em] text-(--kf) shadow-[0_0_0_1.5px_#ffffff66,inset_0_2px_3px_#ffffff4d,inset_0_-3px_5px_#00000026,0_2px_4px_#00000040] @max-[760px]:text-[9cqi]"
      >
        {label}
      </span>
    </span>
  );
}
