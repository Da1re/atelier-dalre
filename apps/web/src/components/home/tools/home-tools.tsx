import { Pill } from "../shared/pill";
import { RevealSection } from "../shared/reveal-section";
import { ToolKeycap } from "./tool-keycap";

const KEYS = [
  { label: "Re", name: "React", colors: ["#4a5060", "#2a2e38", "#15171c", "#2b2f3a", "#20232a", "#61dafb"], r: "-7deg", y: "0px" },
  { label: "Ts", name: "TypeScript", colors: ["#86b6f0", "#3f86d6", "#1f5aa3", "#3b82d4", "#2f74c2", "#ffffff"], r: "6deg", y: "18px" },
  { label: "Nx", name: "Next.js", colors: ["#5c5c60", "#2a2a2d", "#0c0c0d", "#252528", "#111113", "#ffffff"], r: "-4deg", y: "-10px" },
  { label: "Tw", name: "Tailwind CSS", colors: ["#fffaf2", "#efe6d8", "#c4b69e", "#f5eee3", "#e8dfd1", "#0e7490"], r: "9deg", y: "22px" },
  { label: "Rq", name: "React Query", colors: ["#ffc27e", "#ff9a3d", "#c45f10", "#ff9541", "#f57f22", "#5a1500"], r: "-6deg", y: "-4px" },
  { label: "Zu", name: "Zustand", colors: ["#a88560", "#7c5a39", "#4a3218", "#7a5735", "#69492a", "#ffe2b0"], r: "3deg", y: "14px" },
];

const CAPS = [
  "Turborepo Monorepo",
  "Module Federation",
  "React Query",
  "Zustand · Jotai",
  "React Hook Form",
  "SSE · WebSocket",
  "i18n",
  "KWCAG 2.2",
  "Storybook",
  "GitLab CI",
];

export function HomeTools() {
  return (
    <RevealSection aria-labelledby="home-tools-title">
      <div className="mx-auto flex max-w-[1180px] items-center gap-[clamp(24px,4cqi,60px)] px-[clamp(16px,5cqi,64px)] pt-[clamp(20px,4cqi,56px)] @max-[760px]:flex-col @max-[760px]:items-start @max-[760px]:gap-[6px]">
        <h2
          id="home-tools-title"
          className="m-0 flex-none font-lexend text-[clamp(40px,5.6cqi,76px)] leading-[.92] font-extrabold tracking-[-.075em] @max-[760px]:text-[12cqi]"
        >
          Works <br className="@max-[760px]:hidden" />
          with:
        </h2>
        <div className="flex flex-1 items-center justify-between gap-[clamp(8px,1.4cqi,18px)] pt-[20px] pb-[30px] @max-[760px]:grid @max-[760px]:w-full @max-[760px]:grid-cols-3 @max-[760px]:justify-items-center @max-[760px]:gap-x-[10px] @max-[760px]:gap-y-[22px]">
          {KEYS.map((key, i) => (
            <ToolKeycap key={key.name} index={i} {...key} />
          ))}
        </div>
      </div>
      <ul
        aria-label="다뤄 본 것"
        className="mx-auto flex max-w-[1180px] list-none flex-wrap justify-center gap-x-[8px] gap-y-[10px] px-[clamp(16px,5cqi,64px)] pt-[clamp(16px,2.4cqi,28px)] pb-[clamp(56px,8cqi,100px)]"
      >
        {CAPS.map((cap) => (
          <li key={cap}>
            <Pill className="pt-[.5em]! pb-[.55em]! px-[1em]! text-[15px] dark:border-[#cfd2d6] dark:bg-transparent dark:text-[#efefef] @max-[760px]:text-[14px]">{cap}</Pill>
          </li>
        ))}
      </ul>
    </RevealSection>
  );
}
