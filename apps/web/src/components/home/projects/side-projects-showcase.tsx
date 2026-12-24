import Image from "next/image";
import { WRITING_POSTS } from "@/models/writing-data";
import { ProjectFeature } from "./project-feature";
import { ProjectsBlock } from "./projects-block";

export function SideProjectsShowcase() {
  const [post] = WRITING_POSTS;
  return (
    <ProjectsBlock>
      <ProjectFeature
        id="project-semantic-a11y"
        href="/side-projects/semantic-a11y"
        title="semantic-a11y"
        summary="자동 검사기가 통과시킨 접근성 문제를 AI가 뜻으로 판정하는 검증 도구"
        meta="혼자 기획 · 개발 · 배포 (웹 · CLI · MCP 서버) · 2026.10 ~ 현재"
        fitContent
        contentStyle={{ background: "#fdf6ec" }}
        after={
          <a
            href={post.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-[clamp(22px,3cqi,36px)] flex cursor-pointer flex-wrap justify-between gap-x-[20px] gap-y-[6px] rounded-full border-2 border-[#111] bg-[linear-gradient(#fff3b8,#fff3b8)] dark:border-[#cfd2d6] dark:duration-200 dark:hover:text-[#111] dark:hover:[--sub:#4a4f58] bg-[length:0%_100%] bg-[position:0_0] bg-no-repeat px-[26px] py-[16px] font-sans text-[clamp(16px,1.6cqi,19px)] leading-[1.35] font-semibold tracking-[-.03em] transition-[background-size,color] duration-500 ease-[cubic-bezier(.3,.8,.3,1)] hover:bg-[length:100%_100%] motion-reduce:transition-none @max-[760px]:rounded-[22px] @max-[760px]:px-[18px] @max-[760px]:py-[14px]"
          >
            {post.title}
            <span className="sr-only">(새 창)</span>
            <span className="font-lexend text-[15px] leading-[1.35] font-normal text-(--sub) transition-colors duration-500 dark:duration-200 motion-reduce:transition-none">
              Tistory · {post.date}
              <i aria-hidden="true" className="ml-[4px] not-italic">
                ↗
              </i>
            </span>
          </a>
        }
      >
        <Image
          src="/images/side-projects/semantic-a11y/site-home.webp"
          alt="semantic-a11y 웹사이트 첫 화면: 검사기는 못 읽는 걸 읽어요 제목과 픽셀 캐릭터 네 마리"
          width={1730}
          height={952}
          sizes="(max-width: 1240px) 92vw, 1110px"
          className="col-span-full block h-auto w-full self-start"
        />
      </ProjectFeature>
    </ProjectsBlock>
  );
}
