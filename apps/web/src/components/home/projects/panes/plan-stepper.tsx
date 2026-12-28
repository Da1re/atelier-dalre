import { MiniWindow } from "../mini-window";
import { PlanStep } from "./plan-step";

const STEPS = [
  { label: "1", done: true },
  { label: "2", done: true },
  { label: "3", done: false },
  { label: "4", done: false },
];

export function PlanStepper() {
  return (
    <div aria-hidden="true" className="grid w-[min(100%,560px)] justify-items-center">
      <div className="mb-[22px] flex items-center">
        {STEPS.map((step, i) => (
          <PlanStep key={step.label} {...step} first={i === 0} />
        ))}
      </div>
      <MiniWindow />
    </div>
  );
}
