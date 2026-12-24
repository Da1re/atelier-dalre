import type { CSSProperties } from "react";
import { RevealSection } from "../shared/reveal-section";
import { AboutHello } from "./about-hello";
import { AboutStickers } from "./about-stickers";
import { IdBadge } from "./id-badge";

const LINES = [
  "디자인 시스템과 공통 모듈을 만들고 운영하는 FE 개발자입니다.",
  "레포마다 복사돼 갈라지던 사내 디자인 시스템을 설치형 패키지로 분리해 버전을 관리하고, 실제 프로젝트를 그 패키지로 옮기는 작업까지 진행했습니다.",
  "공공기관 포털에서는 공통 에디터 패키지, 역할 기반 인증 구조, 동적 메뉴 시스템처럼 여러 화면이 함께 쓰는 모듈을 맡았습니다.",
];

export function HomeAbout() {
  return (
    <RevealSection
      aria-labelledby="home-about-title"
      className="overflow-clip px-[clamp(16px,5cqi,64px)] pt-[clamp(110px,13cqi,170px)] pb-[clamp(70px,9cqi,120px)] @max-[760px]:pt-[60px]"
    >
      <div className="relative mx-auto max-w-[1120px] @max-[760px]:pt-[500px]">
        <div className="drop-shadow-[0_14px_18px_#00000033] animate-[k-rise_.9s_cubic-bezier(.2,.8,.2,1)_.1s_both]">
          <div className="[mask:radial-gradient(circle_at_0_50%,#0000_12px,#000_12.5px)_0_50%/51%_34px_repeat-y,radial-gradient(circle_at_100%_50%,#0000_12px,#000_12.5px)_100%_50%/51%_34px_repeat-y]">
            <div
              style={{ "--noise": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .13 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" } as CSSProperties}
              className="[background:var(--noise),linear-gradient(165deg,#f3f3f1,#e2e2df)] dark:[background:var(--noise),linear-gradient(165deg,#2a2b2e,#1f2022)] min-h-[620px] pt-[clamp(60px,7cqi,92px)] pr-[clamp(44px,6cqi,84px)] pb-[clamp(64px,7.4cqi,96px)] pl-[41%] [mask:radial-gradient(circle_at_50%_0,#0000_12px,#000_12.5px)_50%_0/34px_51%_repeat-x,radial-gradient(circle_at_50%_100%,#0000_12px,#000_12.5px)_50%_100%/34px_51%_repeat-x] @max-[760px]:min-h-0 @max-[760px]:px-[26px] @max-[760px]:pt-[60px] @max-[760px]:pb-[76px]"
            >
              <AboutHello />
              {LINES.map((line) => (
                <p
                  key={line}
                  className="m-0 mb-[1.05em] max-w-[25em] font-lexend text-[clamp(16px,1.48cqi,18.5px)] leading-[1.66] tracking-[-.045em] first-of-type:font-semibold @min-[760px]:first-of-type:mb-[1.2em] @min-[760px]:first-of-type:text-[clamp(17px,1.6cqi,20px)] @max-[760px]:mb-[.85em] @max-[760px]:max-w-[27em] @max-[760px]:text-[17px] @max-[760px]:leading-[1.48]"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
        <IdBadge />
        <AboutStickers />
      </div>
    </RevealSection>
  );
}
