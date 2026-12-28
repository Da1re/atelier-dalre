import { SectionOtherProjects } from "@/components/sections/section-other-projects";
import { pageMetadata } from "@/models/site-meta";
import { CertificationList } from "./certification-list";
import { EducationList } from "./education-list";
import { CAREER, SKILLS } from "./models";

export const metadata = pageMetadata("About | Dalre", "유수빈 — FE Developer");

export default function AboutPage() {
  return (
    <div className="pt-30 px-5 md:px-15 pb-25 max-w-screen-2xl mx-auto w-full">
      {/* 헤더 */}
      <div className="mb-20 border-b border-foreground/10 pb-15">
        <p className="text-[13px] font-semibold tracking-[3px] text-foreground/65 uppercase mb-4">
          About
        </p>
        <h1 className="font-normal tracking-[-2px] md:tracking-[-4px] text-foreground leading-none mb-8" style={{ fontSize: "clamp(48px, 8vw, 80px)" }}>
          유수빈
        </h1>
        <div className="max-w-2xl">
          <p className="text-xl text-foreground leading-[1.7] mb-4">
            <span className="bg-[linear-gradient(100deg,#fff19a00,#fff19a_2%,#ffe97c_50%,#fff19a_98%,#fff19a00)] bg-no-repeat bg-[position:0_88%] bg-[length:100%_58%] px-[.06em] font-semibold [box-decoration-break:clone] transition-[background-size] delay-300 duration-800 ease-[cubic-bezier(.3,.8,.3,1)] starting:bg-[length:0%_58%] motion-reduce:transition-none dark:bg-[length:100%_100%] dark:text-[#111] dark:delay-0 dark:duration-500 dark:starting:bg-[length:0%_100%]">
              디자인 시스템과 공통 모듈을 만들고 운영하는 FE 개발자
            </span>
            입니다.
          </p>
          <p className="text-base text-foreground/65 leading-[1.8] mb-4">
            레포마다 복사돼 갈라지던 사내 디자인 시스템을 설치형 패키지로 분리해 버전을
            관리하고, 실제 프로젝트를 그 패키지로 옮기는 작업까지 진행했습니다.
          </p>
          <p className="text-base text-foreground/65 leading-[1.8]">
            공공기관 포털에서는 공통 에디터 패키지, 역할 기반 인증 구조, 동적 메뉴
            시스템처럼 여러 화면이 함께 쓰는 모듈을 맡았습니다.
          </p>
        </div>
      </div>

      {/* 경력 */}
      <div className="mb-20">
        <h2 className="text-[13px] font-semibold tracking-[3px] text-foreground/65 uppercase mb-8">
          Career
        </h2>
        <ul className="border-t border-foreground/10">
          {CAREER.map((c) => (
            <li
              key={c.company}
              className="border-b border-foreground/10 py-8 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4 md:gap-10"
            >
              <div>
                <p className="text-lg font-normal text-foreground tracking-[-0.5px] mb-1">
                  {c.company}
                </p>
                <p className="text-sm text-foreground/65">{c.role}</p>
                <p className="text-xs text-foreground/65 mt-2 font-mono">
                  {c.period}
                </p>
              </div>
              <p className="text-sm text-foreground/65 leading-[1.8] self-center">
                {c.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* 스킬 */}
      <div className="mb-20">
        <h2 className="text-[13px] font-semibold tracking-[3px] text-foreground/65 uppercase mb-8">
          Skills
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 md:gap-x-10 gap-y-8">
          {SKILLS.map((group) => (
            <div key={group.category}>
              <p className="text-xs font-semibold tracking-[1.5px] text-foreground/65 uppercase mb-3">
                {group.category}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-[13px] font-semibold px-3 py-1.5 rounded-full border border-foreground/15 text-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <CertificationList />
      <EducationList />

      <SectionOtherProjects />
    </div>
  );
}
