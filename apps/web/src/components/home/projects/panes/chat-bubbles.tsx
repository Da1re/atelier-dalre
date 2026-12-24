const BUBBLES = [
  "h-[28px] w-[62%] justify-self-end bg-[#d9d4ff]",
  "h-[44px] w-[86%] bg-white",
  "h-[28px] w-[46%] justify-self-end bg-[#d9d4ff]",
  "h-[28px] w-[30%] [background:radial-gradient(circle_closest-side,#8b8fa0_70%,#0000)_22%_50%/16%_40%_no-repeat,radial-gradient(circle_closest-side,#8b8fa0_70%,#0000)_50%_50%/16%_40%_no-repeat,radial-gradient(circle_closest-side,#8b8fa0_70%,#0000)_78%_50%/16%_40%_no-repeat,#fff]",
];

export function ChatBubbles() {
  return (
    <div aria-hidden="true" className="grid w-full gap-[8px]">
      {BUBBLES.map((bubble) => (
        <i key={bubble} className={`block rounded-[14px] shadow-[0_4px_10px_-6px_#0006] ${bubble}`} />
      ))}
    </div>
  );
}
