const FIELD = { fill: "#f4f6fb", stroke: "#d3dbec", strokeWidth: 2 };
const LABEL = "#c3cde3";

export function PublicSectorArt() {
  return (
    <svg
      viewBox="0 0 1000 560"
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 w-[min(820px,80%)] -translate-1/2 overflow-visible animate-[k-fly_1.1s_cubic-bezier(.2,.8,.2,1)_both] @max-[760px]:w-[128%]"
    >
      <defs>
        <filter id="kch-psh" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#1d2b55" floodOpacity=".16" />
        </filter>
      </defs>
      <g transform="rotate(-8 330 290)" filter="url(#kch-psh)">
        <rect x="110" y="70" width="430" height="440" rx="16" fill="#fff" />
        <rect x="150" y="116" width="150" height="14" rx="7" fill={LABEL} />
        <rect x="150" y="150" width="350" height="46" rx="10" {...FIELD} />
        <rect x="150" y="226" width="110" height="14" rx="7" fill={LABEL} />
        <rect x="150" y="260" width="350" height="46" rx="10" {...FIELD} />
        <rect x="150" y="336" width="160" height="46" rx="10" {...FIELD} />
        <rect x="330" y="336" width="170" height="46" rx="10" {...FIELD} />
      </g>
      <g transform="rotate(5 640 280)" filter="url(#kch-psh)">
        <rect x="430" y="40" width="460" height="470" rx="16" fill="#fff" />
        <path d="M520 100H800" stroke="#c9d3ea" strokeWidth="4" />
        <path
          pathLength={1}
          d="M520 100H800"
          stroke="#6f8fd8"
          strokeWidth="4"
          className="[stroke-dasharray:1] [stroke-dashoffset:.67] animate-[k-pss_5s_ease_1.4s_infinite]"
        />
        <circle cx="520" cy="100" r="16" fill="#6f8fd8" />
        <circle cx="613" cy="100" r="16" fill="#6f8fd8" />
        <circle
          cx="707"
          cy="100"
          r="16"
          fill="#fff"
          stroke="#9fb3e3"
          strokeWidth="4"
          className="animate-[k-ps3_5s_ease_1.4s_infinite]"
        />
        <circle
          cx="800"
          cy="100"
          r="16"
          fill="#fff"
          stroke="#9fb3e3"
          strokeWidth="4"
          className="animate-[k-ps4_5s_ease_1.4s_infinite]"
        />
        <rect x="480" y="160" width="120" height="14" rx="7" fill={LABEL} />
        <rect x="480" y="190" width="360" height="48" rx="10" fill="#fff" stroke="#c9d3ea" strokeWidth="2.5" />
        <rect
          x="496"
          y="208"
          width="150"
          height="12"
          rx="6"
          fill="#c9d3ea"
          className="origin-left [transform-box:fill-box] animate-[k-pty_5s_steps(8)_1.4s_infinite]"
        />
        <rect x="480" y="270" width="90" height="14" rx="7" fill={LABEL} />
        <rect x="480" y="300" width="360" height="96" rx="10" fill="#fff" stroke="#c9d3ea" strokeWidth="2.5" />
        <rect x="480" y="424" width="22" height="22" rx="5" fill="#fff" stroke="#8a97b5" strokeWidth="2.5" />
        <path
          pathLength={1}
          d="M485 435l5 5 9-10"
          fill="none"
          stroke="#6f8fd8"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="[stroke-dasharray:1] animate-[k-pck_5s_ease_1.4s_infinite]"
        />
        <rect x="514" y="429" width="140" height="12" rx="6" fill="#d7deec" />
        <g className="origin-center [transform-box:fill-box] animate-[k-pbt_5s_ease_1.4s_infinite]">
          <rect x="700" y="418" width="140" height="44" rx="22" fill="#f6c9bd" />
          <rect x="740" y="434" width="60" height="12" rx="6" fill="#fff" />
        </g>
      </g>
      <g className="origin-[50%_0] [transform-box:fill-box] animate-[k-pcl_2.6s_ease-in-out_1.4s_infinite]">
        <path
          d="M640 22v58a14 14 0 0 0 28 0V34a9 9 0 0 0-18 0v44"
          fill="none"
          stroke="#9aa3b5"
          strokeWidth="5"
          strokeLinecap="round"
          transform="rotate(12 654 50)"
        />
      </g>
    </svg>
  );
}
