const BARS = ["mr-[38%] bg-[#c9d2e6]", "mr-[8%] bg-[#e3e6ee]", "mr-[50%] bg-[#e3e6ee]"];

export function MiniWindow() {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[1.4] w-full flex-col gap-[9%] overflow-hidden rounded-[8px] bg-white pb-[9%] shadow-[0_12px_20px_-12px_#0007]"
    >
      <i className="relative block h-[15%] flex-none bg-[#eceef3] before:absolute before:top-1/2 before:left-[5%] before:h-[34%] before:w-[16%] before:-translate-y-1/2 before:[background:radial-gradient(circle_closest-side,#ff6159_92%,#0000)_0_50%/30%_100%_no-repeat,radial-gradient(circle_closest-side,#ffbd2e_92%,#0000)_50%_50%/30%_100%_no-repeat,radial-gradient(circle_closest-side,#28c840_92%,#0000)_100%_50%/30%_100%_no-repeat]" />
      {BARS.map((bar) => (
        <b key={bar} className={`ml-[8%] block h-[9%] rounded-[4px] ${bar}`} />
      ))}
    </div>
  );
}
