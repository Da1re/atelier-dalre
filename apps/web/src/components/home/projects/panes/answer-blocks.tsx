const LINES = ["w-[88%]", "w-[62%]"];
const SOURCES = ["w-[32%]", "w-[22%]"];

export function AnswerBlocks() {
  return (
    <div aria-hidden="true" className="grid w-full gap-[8px]">
      <i className="block h-[24px] w-[54%] justify-self-end rounded-[12px] bg-[#cfe7ea] shadow-[0_4px_10px_-6px_#0006]" />
      <div className="grid gap-[6px] rounded-[12px] bg-white p-[10px] shadow-[0_4px_10px_-6px_#0006]">
        {LINES.map((line) => (
          <b key={line} className={`block h-[7px] rounded-full bg-[#e3e5ea] ${line}`} />
        ))}
        <i className="block h-[36px] rounded-[6px] border border-[#e3e5ea] [background:linear-gradient(#f3f4f6,#f3f4f6)_0_0/100%_33%_no-repeat,linear-gradient(90deg,#0000_calc(50%-.5px),#e3e5ea_0,#e3e5ea_calc(50%+.5px),#0000_0),linear-gradient(#0000_calc(66%-.5px),#e3e5ea_0,#e3e5ea_calc(66%+.5px),#0000_0)]" />
        <span className="flex gap-[5px]">
          {SOURCES.map((source) => (
            <i key={source} className={`block h-[12px] rounded-full bg-[#e1f1f3] ${source}`} />
          ))}
        </span>
      </div>
    </div>
  );
}
