import { Swatch } from "./swatch";

const SWATCHES = [
  { a: "-34deg", c: "-13deg", fill: "#d8e5fd" },
  { a: "-19deg", c: "-10deg", fill: "#cef1f0" },
  { a: "-4deg", c: "-7deg", fill: "#fcddb1" },
  { a: "11deg", c: "-4deg", fill: "#f5d6d9" },
];

export function DesignSystemArt() {
  return (
    <svg
      viewBox="0 0 1000 700"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="pointer-events-none absolute top-[-4%] left-[8%] h-[108%] w-[84%] overflow-visible animate-[k-drift_1.2s_cubic-bezier(.2,.8,.2,1)_both] @max-[760px]:left-[-10%] @max-[760px]:w-[120%]"
    >
      <g transform="translate(8 -64)">
        {SWATCHES.map((swatch, i) => (
          <Swatch key={swatch.fill} {...swatch} pinned={i === SWATCHES.length - 1} />
        ))}
      </g>
      <g transform="rotate(-8 745 186)">
        <rect
          x="650"
          y="140"
          width="190"
          height="92"
          rx="46"
          fill="#cde7a7"
          className="animate-[k-dtt_3.4s_ease_1.4s_infinite]"
        />
        <circle
          cx="794"
          cy="186"
          r="36"
          fill="#fff"
          className="animate-[k-dtk_3.4s_cubic-bezier(.5,0,.3,1)_1.4s_infinite]"
        />
      </g>
      <g transform="rotate(9 928 178)">
        <rect x="880" y="130" width="96" height="96" rx="20" fill="#fff" />
        <path
          pathLength={1}
          d="M902 178l18 18 34-38"
          fill="none"
          stroke="#111"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="[stroke-dasharray:1] animate-[k-dck_3.4s_ease_1.4s_infinite]"
        />
      </g>
      <g transform="rotate(-6 350 560)">
        <g className="origin-center [transform-box:fill-box] animate-[k-daa_3.8s_ease-in-out_1.2s_infinite]">
          <rect x="250" y="476" width="210" height="176" rx="18" fill="#fff" />
          <text x="274" y="590" fontFamily="Lexend,sans-serif" fontWeight="800" fontSize="96" letterSpacing="-6" fill="#111">
            Aa
          </text>
          <rect x="276" y="614" width="120" height="10" rx="5" fill="#cfd5e0" />
        </g>
      </g>
      <g transform="rotate(4 700 540)">
        <g className="origin-center [transform-box:fill-box] animate-[k-dbt_3.6s_ease_1.6s_infinite]">
          <rect
            x="580"
            y="500"
            width="250"
            height="80"
            rx="40"
            fill="#e4ddff"
            className="animate-[k-dbr_3.6s_ease_1.6s_infinite]"
          />
          <rect x="650" y="534" width="110" height="12" rx="6" fill="#2a1a80" opacity=".55" />
        </g>
      </g>
      <path
        d="M800 560l0 74 18-17 13 30 14-6-13-29 25-1z"
        fill="#fff"
        stroke="#111"
        strokeWidth="5"
        strokeLinejoin="round"
        className="origin-[0_0] [transform-box:fill-box] animate-[k-dcur_3.6s_cubic-bezier(.5,0,.3,1)_1.6s_infinite]"
      />
    </svg>
  );
}
