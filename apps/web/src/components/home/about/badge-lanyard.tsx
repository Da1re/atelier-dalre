export function BadgeLanyard() {
  return (
    <>
      <svg
        viewBox="0 0 300 600"
        aria-hidden="true"
        className="absolute bottom-[calc(100%+34px)] left-1/2 -ml-[150px] h-[600px] w-[300px] overflow-visible"
      >
        <defs>
          <linearGradient id="kab-sat" x1="0" x2="1">
            <stop offset="0" stopColor="#0b0b0d" />
            <stop offset=".28" stopColor="#2b2b31" />
            <stop offset=".5" stopColor="#50505a" />
            <stop offset=".72" stopColor="#25252a" />
            <stop offset="1" stopColor="#09090a" />
          </linearGradient>
          <g id="kab-strap">
            <rect x="-14" y="-700" width="28" height="700" fill="url(#kab-sat)" />
            <path d="M-10.5-700V0M10.5-700V0" stroke="#fff" strokeOpacity=".32" strokeWidth="1" strokeDasharray="4 3" />
          </g>
        </defs>
        <use href="#kab-strap" transform="translate(140 572) rotate(-9.28)" />
        <use href="#kab-strap" transform="translate(160 572) rotate(9.28)" />
        <path d="M126 548h48v36a8 8 0 0 1-8 8h-32a8 8 0 0 1-8-8z" fill="#1c1c20" />
        <path d="M131 553h38v31h-38z" fill="none" stroke="#fff" strokeOpacity=".32" strokeDasharray="4 3" />
      </svg>
      <svg
        viewBox="0 0 40 68"
        aria-hidden="true"
        className="absolute top-[-52px] left-1/2 -ml-[20px] h-[68px] w-[40px] overflow-visible drop-shadow-[0_2px_2px_#0004]"
      >
        <defs>
          <linearGradient id="kab-met" x1="0" x2="1">
            <stop offset="0" stopColor="#7d838b" />
            <stop offset=".4" stopColor="#f4f5f7" />
            <stop offset=".62" stopColor="#c3c7cc" />
            <stop offset="1" stopColor="#6f757c" />
          </linearGradient>
        </defs>
        <path d="M11 13V9a9 9 0 0 1 18 0v4" fill="none" stroke="url(#kab-met)" strokeWidth="3.2" />
        <rect x="9" y="12" width="22" height="5" rx="2" fill="url(#kab-met)" />
        <rect x="16" y="17" width="8" height="8" rx="2" fill="url(#kab-met)" />
        <path d="M20 25c-8 0-12 7-12 17 0 11 5 20 12 20s12-9 12-20c0-10-4-17-12-17z" fill="url(#kab-met)" />
        <path d="M20 33c-3 0-5 4-5 9 0 6 2 11 5 11" fill="none" stroke="#5f656c" strokeWidth="2" strokeLinecap="round" />
        <path d="M27 37l4-6" stroke="#5f656c" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </>
  );
}
