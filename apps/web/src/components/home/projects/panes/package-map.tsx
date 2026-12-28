const CONSUMERS = ["표준 레포", "첫 실서비스", "앱 4개 모노레포"];

export function PackageMap() {
  return (
    <div
      role="img"
      aria-label="디자인시스템 패키지 하나를 표준 레포, 첫 실서비스, 앱 4개 모노레포가 함께 쓰는 그림"
      className="grid w-[min(100%,470px)] grid-cols-3 gap-x-[10px] text-center">
      <span className="col-span-full justify-self-center rounded-full border-2 border-[#111] bg-[#111] px-[18px] py-[12px] font-sans text-[clamp(13px,1.3cqi,16px)] leading-[1.25] font-semibold tracking-[-.03em] text-white">
        디자인시스템 패키지
      </span>
      <svg viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true" className="col-span-full h-[56px] w-full fill-none stroke-[#111] stroke-2">
        <path vectorEffect="non-scaling-stroke" d="M150 0V22M50 60V22H250V60M150 22V60" />
      </svg>
      {CONSUMERS.map((name) => (
        <span
          key={name}
          className="rounded-full border-2 border-[#111] bg-white px-[8px] py-[10px] font-sans text-[clamp(13px,1.3cqi,16px)] leading-[1.25] font-semibold tracking-[-.03em]"
        >
          {name}
        </span>
      ))}
    </div>
  );
}
