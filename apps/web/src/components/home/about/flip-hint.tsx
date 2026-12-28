interface FlipHintProps {
  pressed: boolean;
  onToggle: () => void;
}

export function FlipHint({ pressed, onToggle }: FlipHintProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-label="사원증 뒤집어서 지금 하는 일 보기"
      onClick={onToggle}
      className="absolute top-[-30px] left-[calc(100%-8px)] z-4 w-[100px] cursor-pointer border-0 bg-transparent p-0 @max-[760px]:top-[-24px] @max-[760px]:w-[66px]"
    >
      <svg viewBox="0 0 110 60" aria-hidden="true" className="block h-auto w-full overflow-visible">
        <g
          fill="none"
          strokeWidth="3.2"
          strokeLinecap="round"
          className="origin-[4px_46px] stroke-[#111] dark:stroke-[#efefef] animate-[k-ray_1.8s_ease-in-out_infinite] [transform-box:view-box]"
        >
          <path d="M6 34L18 20M14 44L30 40M2 26L4 10" />
        </g>
      </svg>
    </button>
  );
}
