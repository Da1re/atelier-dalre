import type { CSSProperties } from "react";

interface SwatchProps {
  a: string;
  c: string;
  fill: string;
  pinned: boolean;
}

export function Swatch({ a, c, fill, pinned }: SwatchProps) {
  return (
    <g
      style={{ "--a": a, "--c": c } as CSSProperties}
      className="origin-[232px_470px] rotate-(--a) [transform-box:view-box] animate-[k-dsw_5s_ease-in-out_1.2s_infinite]"
    >
      <rect x="176" y="150" width="112" height="320" rx="14" fill="#fff" />
      <rect x="186" y="160" width="92" height="190" rx="8" fill={fill} />
      <rect x="190" y="372" width="56" height="10" rx="5" fill="#cfd5e0" />
      <rect x="190" y="394" width="38" height="10" rx="5" fill="#e2e6ee" />
      {pinned && <circle cx="232" cy="446" r="7" fill="#fff" stroke="#cfd5e0" strokeWidth="3" />}
    </g>
  );
}
