import Image from "next/image";
import { ChapterSection } from "./chapter-section";
import { DesignSystemArt } from "./design-system-art";
import { PublicSectorArt } from "./public-sector-art";

export function DesignSystemChapter() {
  return (
    <ChapterSection
      id="design-system"
      number="01"
      title="design system"
      topics="Design System · Monorepo · AI Chat"
      colors={{ selection: "#0e6a8ca6", word: "#fff", note: "#a9bccb", noteBg: "#232427" }}
      className="bg-[#232427]"
      art={<DesignSystemArt />}
    />
  );
}

export function PublicSectorChapter() {
  return (
    <ChapterSection
      id="public-sector"
      number="02"
      title="public sector"
      topics="Multi-step Forms · Role-based Auth · Dynamic WYSIWYG"
      colors={{ selection: "#c9d8f6", word: "#0d0d0d", note: "#0d0d0d", noteBg: "#fff" }}
      className="[background:linear-gradient(#dbe3f4_1px,#0000_1px)_0_0/28px_28px,linear-gradient(90deg,#dbe3f4_1px,#0000_1px)_0_0/28px_28px,#eef2fb] dark:[background:linear-gradient(#283042_1px,#0000_1px)_0_0/28px_28px,linear-gradient(90deg,#283042_1px,#0000_1px)_0_0/28px_28px,#161a23]"
      art={<PublicSectorArt />}
    />
  );
}

export function SideProjectsChapter() {
  return (
    <ChapterSection
      id="side-projects"
      number="03"
      title="side projects"
      topics="Accessibility Tool · Tech Blog"
      colors={{ selection: "#ffffff80", word: "#0d0d0d", note: "#0d0d0d", noteBg: "#fff", handle: "#6a9858" }}
      className="bg-white"
      art={
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 isolate bg-[#8db57c]">
          <div className="absolute inset-0 bg-[radial-gradient(circle,#000_0,#fff_3.6px)] bg-[length:7px_7px] mix-blend-lighten [filter:grayscale(1)_contrast(16)]">
            <Image src="/images/hero-park.jpg" alt="" fill sizes="100vw" className="object-cover opacity-50 grayscale" />
          </div>
        </div>
      }
    />
  );
}
