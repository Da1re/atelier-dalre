import { HomeAbout } from "@/components/home/about/home-about";
import {
  DesignSystemChapter,
  PublicSectorChapter,
  SideProjectsChapter,
} from "@/components/home/chapter/chapters";
import { HomeHero } from "@/components/home/hero/home-hero";
import { HomeIndex } from "@/components/home/index/home-index";
import { DesignSystemProjects } from "@/components/home/projects/design-system-projects";
import { PublicSectorProjects } from "@/components/home/projects/public-sector-projects";
import { SideProjectsShowcase } from "@/components/home/projects/side-projects-showcase";
import { KitschDefs } from "@/components/home/shared/kitsch-defs";
import { HomeThanks } from "@/components/home/thanks/home-thanks";
import { HomeTools } from "@/components/home/tools/home-tools";

export default function MainPage() {
  return (
    <div
      data-kitsch
      className="@container relative w-full overflow-clip bg-white font-lexend text-[#111] [color-scheme:light] dark:bg-background dark:text-foreground dark:[color-scheme:dark]"
    >
      <KitschDefs />
      <HomeHero />
      <HomeAbout />
      <HomeTools />
      <HomeIndex />
      <DesignSystemChapter />
      <DesignSystemProjects />
      <PublicSectorChapter />
      <PublicSectorProjects />
      <SideProjectsChapter />
      <SideProjectsShowcase />
      <HomeThanks />
    </div>
  );
}
