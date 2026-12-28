import { ScrapInitialTitle } from "@/components/shared/scrap-initial-title";
import { SIDE_PROJECTS } from "@/models/side-project-data";
import { pageMetadata } from "@/models/site-meta";
import { SideProjectCard } from "./side-project-card";

export const metadata = pageMetadata(
  "Side Projects | Dalre",
  "유수빈이 직접 기획하고 만든 개인 프로젝트",
);

export default function SideProjectsPage() {
  return (
    <div className="pt-30 px-5 md:px-15 pb-25 max-w-screen-2xl mx-auto w-full">
      <div className="mb-20">
        <ScrapInitialTitle
          title="Side Projects"
          paper="pink"
          className="font-normal tracking-[-3px] md:tracking-[-5px] text-foreground leading-[0.9]"
          style={{ fontSize: "clamp(56px, 10vw, 100px)" }}
        />
        <p className="text-xl text-foreground/65 mt-5">
          직접 기획하고 만든 개인 프로젝트
        </p>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SIDE_PROJECTS.map((project) => (
          <li key={project.slug}>
            <SideProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}
