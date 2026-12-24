const LETTERS = [
  {
    char: "h",
    className:
      "-translate-y-[.04em] -rotate-7 bg-[#f6f1e4] [background-image:repeating-linear-gradient(0deg,#0000_0_9px,#0000000d_9px_10px)] px-[.24em] pt-[.06em] pb-[.1em] font-abril text-[.8em] font-normal not-italic text-[#141414] [clip-path:polygon(0_4%,8%_0,22%_3%,38%_0,54%_4%,70%_0,86%_3%,100%_0,98%_18%,100%_36%,97%_54%,100%_72%,98%_90%,100%_100%,84%_97%,66%_100%,50%_96%,32%_100%,16%_97%,0_100%,2%_82%,0_64%,3%_46%,0_28%)]",
  },
  {
    char: "e",
    className:
      "translate-y-[.03em] rotate-5 rounded-[3px] bg-[#ffc8dc] pt-0 pr-[.26em] pb-[.06em] pl-[.22em] font-serif text-[.9em] font-normal text-[#1d1d1d] italic",
  },
  {
    char: "L",
    className:
      "-translate-y-[.1em] -rotate-3 bg-white [background-image:radial-gradient(#0000001a_1.2px,#0000_1.6px)] bg-[length:7px_7px] px-[.24em] pt-[.08em] pb-[.02em] font-bebas text-[.84em] font-normal not-italic text-[#e0362c]",
  },
  {
    char: "l",
    className:
      "relative z-1 translate-y-[.02em] rotate-9 bg-[#ffe58a] pt-[.1em] pr-[.3em] pb-[.18em] pl-[.24em] font-script text-[.66em] font-normal not-italic text-[#1d1d1d] [clip-path:polygon(0_4%,8%_0,22%_3%,38%_0,54%_4%,70%_0,86%_3%,100%_0,98%_18%,100%_36%,97%_54%,100%_72%,98%_90%,100%_100%,84%_97%,66%_100%,50%_96%,32%_100%,16%_97%,0_100%,2%_82%,0_64%,3%_46%,0_28%)]",
  },
  {
    char: "o",
    className:
      "-translate-y-[.12em] -rotate-6 rounded-[2px] bg-[#232427] dark:bg-[#45474e] px-[.26em] pt-[.02em] pb-[.12em] font-lexend text-[.7em] font-extrabold not-italic text-[#f7f5ef]",
  },
];

export function AboutHello() {
  return (
    <h2 id="home-about-title" className="m-0 mb-[clamp(34px,4.6cqi,60px)] flex items-end font-lexend text-[clamp(58px,8.6cqi,116px)] leading-[.9] font-extrabold tracking-[-.075em] @max-[760px]:mb-[clamp(22px,3cqi,38px)] @max-[760px]:text-[17cqi]">
      <span className="sr-only">hello</span>
      <span aria-hidden="true" className="flex items-end gap-[.06em] tracking-normal">
        {LETTERS.map(({ char, className }, i) => (
          <i
            key={char}
            style={{ animationDelay: `${0.5 + i * 0.08}s` }}
            className={`inline-grid place-items-center leading-none shadow-[0_3px_6px_-2px_#0004] animate-[k-flip_.6s_cubic-bezier(.3,1.5,.5,1)_both] ${className}`}
          >
            {char}
          </i>
        ))}
      </span>
      <span
        aria-hidden="true"
        className="mb-[-.08em] ml-[.08em] inline-grid h-[1.04em] w-[.62em] rotate-7 place-items-center bg-[#a9c8ec] text-[.92em] text-[#1b2f6b] [clip-path:polygon(4%_2%,18%_0,30%_3%,46%_0,60%_2%,76%_0,92%_3%,100%_10%,97%_24%,100%_38%,96%_52%,100%_66%,97%_80%,100%_94%,88%_100%,72%_97%,58%_100%,42%_97%,26%_100%,10%_97%,0_92%,3%_76%,0_62%,3%_46%,0_30%,3%_16%)] animate-[k-flip_.7s_cubic-bezier(.3,1.5,.5,1)_.9s_both]"
      >
        !
      </span>
    </h2>
  );
}
