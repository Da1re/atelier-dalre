import clsx from "clsx";

interface PlanStepProps {
  label: string;
  done: boolean;
  first: boolean;
}

export function PlanStep({ label, done, first }: PlanStepProps) {
  const fill = done ? "bg-[#054937]" : "bg-[#ffffffb3]";
  return (
    <>
      {!first && <b className="h-[3px] w-[clamp(30px,6cqi,80px)] bg-[#054937a6]" />}
      <i
        className={clsx(
          "grid size-[30px] place-items-center rounded-full border-[3px] border-[#054937] font-lexend text-[13px] leading-none font-bold text-white not-italic",
          fill,
        )}
      >
        {label}
      </i>
    </>
  );
}
