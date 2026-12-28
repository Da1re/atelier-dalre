interface FlowCardBodyProps {
  label: string;
  steps: string[];
}

export function FlowCardBody({ label, steps }: FlowCardBodyProps) {
  return (
    <>
      <small className="font-lexend text-[12px] leading-none font-semibold tracking-[.12em] opacity-70">{label}</small>
      <ol aria-label="배포 흐름" className="my-auto grid list-none gap-[10px] p-0">
        {steps.map((step, i) => (
          <li
            key={step}
            className="flex items-center gap-[10px] rounded-full border-2 border-[#111] bg-white px-[12px] py-[8px] font-sans text-[clamp(13px,1.3cqi,15px)] leading-[1.2] font-semibold tracking-[-.03em]"
          >
            <span
              aria-hidden="true"
              className="grid size-[22px] flex-none place-items-center rounded-full bg-[#111] font-lexend text-[12px] leading-none font-bold text-white"
            >
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </>
  );
}
