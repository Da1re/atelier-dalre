import type { CSSProperties } from "react";

const VARIANTS = [
  { color: "#256ef4", code: "기본값\n#256ef4" },
  { color: "#0a805e", code: "#0a805e" },
  { color: "#6d4bff", code: "#6d4bff" },
];

export function BrandVariants() {
  return (
    <div
      role="img"
      aria-label="같은 버튼이 --color-primary-50 값만 바꿔 파랑, 초록, 보라로 보이는 그림"
      className="grid w-[min(100%,440px)] justify-items-center gap-[clamp(16px,2cqi,24px)]"
    >
      <span className="rounded-[8px] border-[1.5px] border-[#111] bg-white px-[12px] py-[9px] font-mono text-[clamp(13px,1.3cqi,15px)] leading-none font-medium text-[#1d2129] shadow-[0_3px_0_#111]">
        <b className="font-semibold text-[#1d4ed8]">--color-primary-50</b>: 프로젝트마다 다름
      </span>
      <div className="grid w-full grid-cols-3 gap-[10px]">
        <svg viewBox="0 0 300 34" preserveAspectRatio="none" aria-hidden="true" className="col-span-full h-[34px] w-full fill-none stroke-[#111] stroke-2">
          <path vectorEffect="non-scaling-stroke" d="M150 0V14M50 34V14H250V34M150 14V34" />
        </svg>
        {VARIANTS.map(({ color, code }, i) => (
          <div
            key={color}
            style={{ "--p": color, animationDelay: `${0.9 + i * 0.12}s` } as CSSProperties}
            className="grid justify-items-center gap-[10px] animate-[k-stk_.5s_cubic-bezier(.3,1.6,.5,1)_both]"
          >
            <span className="inline-grid min-h-[44px] min-w-[88%] place-items-center rounded-[10px] bg-(--p) font-sans text-[clamp(14px,1.4cqi,17px)] leading-none font-bold text-white shadow-[inset_0_-3px_0_#00000033,0_6px_12px_-6px_var(--p)] @max-[760px]:min-w-full">
              확인
            </span>
            <code className="text-center font-mono text-[12px] leading-[1.2] font-medium whitespace-pre-line text-[#3a3f48] @max-[760px]:text-[10.5px]">
              {code}
            </code>
          </div>
        ))}
      </div>
    </div>
  );
}
