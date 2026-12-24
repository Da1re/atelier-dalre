const STICKER_POP = "animate-[k-stk_.55s_cubic-bezier(.3,1.6,.5,1)_1.2s_both]";

export function AboutStickers() {
  return (
    <>
      <div
        aria-hidden="true"
        className={`absolute bottom-[22px] left-[-2.5%] z-3 grid -rotate-8 gap-[6px] bg-[#ffd400] px-[14px] pt-[12px] pb-[8px] text-[#111] shadow-[0_6px_10px_-6px_#0007] @max-[760px]:bottom-[-30px] @max-[760px]:left-[-3%] ${STICKER_POP}`}
      >
        <i className="block h-[clamp(48px,5.6cqi,70px)] w-[clamp(96px,11cqi,136px)] [background:linear-gradient(90deg,#111_0_3px,#0000_3px_5px,#111_5px_6px,#0000_6px_9px,#111_9px_13px,#0000_13px_15px,#111_15px_16px,#0000_16px_19px,#111_19px_21px,#0000_21px_24px)_0_0/24px_100%_repeat-x] @max-[760px]:h-[40px] @max-[760px]:w-[84px]" />
        <span className="font-mono text-[11px] leading-none font-medium tracking-[.12em]">DA1RE · 2022</span>
      </div>
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        style={{ animationDelay: "1.32s" }}
        className={`absolute bottom-[-40px] left-[25%] z-3 h-auto w-[clamp(74px,9.4cqi,124px)] rotate-14 drop-shadow-[0_6px_6px_#0005] @max-[760px]:right-[28%] @max-[760px]:bottom-[-34px] @max-[760px]:left-auto @max-[760px]:w-[66px] ${STICKER_POP}`}
      >
        <defs>
          <linearGradient id="kab-jean" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4f78d0" />
            <stop offset=".5" stopColor="#2c55b4" />
            <stop offset="1" stopColor="#1c3a86" />
          </linearGradient>
          <path id="kab-star" d="M45.8 14.9Q50 3 54.2 14.9L59.8 30.9Q62 37 68.5 37L85.4 37Q98 37 87.8 44.7L74.2 55Q69 59 71 65.5L76.2 82.4Q80 95 69.5 87.3L55.4 77Q50 73 44.6 77L30.5 87.3Q20 95 23.9 82.4L29 65.5Q31 59 25.8 55L12.1 44.7Q2 37 14.6 37L31.5 37Q38 37 40.2 30.9Z" />
        </defs>
        <use href="#kab-star" fill="url(#kab-jean)" filter="url(#jag2)" />
        <use
          href="#kab-star"
          transform="translate(12 12) scale(.76)"
          fill="none"
          stroke="#fff"
          strokeWidth="2.2"
          strokeDasharray="4 3"
        />
      </svg>
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className={`absolute right-[-3.5%] bottom-[-44px] z-3 h-auto w-[clamp(112px,13cqi,172px)] -rotate-14 opacity-[.88] mix-blend-multiply dark:mix-blend-normal @max-[760px]:right-[-4%] @max-[760px]:bottom-[-22px] @max-[760px]:w-[108px] ${STICKER_POP}`}
      >
        <defs>
          <clipPath id="kab-crc">
            <path d="M72 38L72 168L101 141L122 186L146 176L126 131L168 130Z" />
          </clipPath>
        </defs>
        <g filter="url(#inkt)" stroke="#3563c4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M72 38L72 168L101 141L122 186L146 176L126 131L168 130Z" fill="#aec4ee" strokeWidth="6" />
          <path
            clipPath="url(#kab-crc)"
            d="M-200 0l200 200M-189 0l200 200M-178 0l200 200M-167 0l200 200M-156 0l200 200M-145 0l200 200M-134 0l200 200M-123 0l200 200M-112 0l200 200M-101 0l200 200M-90 0l200 200M-79 0l200 200M-68 0l200 200M-57 0l200 200M-46 0l200 200M-35 0l200 200M-24 0l200 200M-13 0l200 200M-2 0l200 200M9 0l200 200M20 0l200 200M31 0l200 200M42 0l200 200M53 0l200 200M64 0l200 200M75 0l200 200M86 0l200 200M97 0l200 200M108 0l200 200M119 0l200 200M130 0l200 200M141 0l200 200M152 0l200 200M163 0l200 200"
            strokeWidth="2.6"
          />
          <path d="M82 68L82 132" stroke="#fff" strokeWidth="5" />
          <path d="M62 28L48 14M58 46L38 46M74 24L74 6" strokeWidth="5" fill="none" />
        </g>
      </svg>
    </>
  );
}
