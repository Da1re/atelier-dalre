import { FeaturePane } from "./feature-pane";
import { FlowCardBody } from "./flow-card";
import { AiQaPlatformGroup } from "./ai-qa-platform-group";
import { MiniWindow } from "./mini-window";
import { ChatBubbles } from "./panes/chat-bubbles";
import { BrandVariants } from "./panes/brand-variants";
import { PackageMap } from "./panes/package-map";
import { ProjectFeature } from "./project-feature";
import { ProjectGroup } from "./project-group";
import { ProjectsBlock } from "./projects-block";
import { TextCardBody } from "./text-card";
import { TiltCard } from "./tilt-card";

export function DesignSystemProjects() {
  return (
    <ProjectsBlock>
      <ProjectFeature
        id="project-design-system-package"
        href="/work/design-system-package"
        title={
          <>
            디자인시스템
            <br />
            패키지화
          </>
        }
        summary="레포마다 복사되던 디자인시스템을 패키지로 — 설계 원칙·소비 프로젝트 전환·폐쇄망 배포 표준화"
        meta={
          <>
            (주)세이코어 · 패키지화와 프로젝트 전환 담당
            <br />
            2026.08 ~ 2026.10 · React · TypeScript · Storybook · CSS Cascade Layers · GitLab CI
          </>
        }
      >
        <FeaturePane background="#d8e5fd">
          <PackageMap />
        </FeaturePane>
        <FeaturePane background="#f4f1ea" caption="브랜드 색 · CSS 변수 창구">
          <BrandVariants />
        </FeaturePane>
      </ProjectFeature>

      <ProjectGroup label="디자인시스템 패키지화 세부" spacing="near">
        <TiltCard kind="text" bg="#d8e5fd" fg="#052561" r="-7deg" y="6px" fx="108%" index={0}>
          <TextCardBody number="01" title="접근성 전수조사" note="KWCAG 2.2 · KRDS 대조" />
        </TiltCard>
        <TiltCard kind="flow" bg="#ecf2fe" r="4deg" y="-10px" fx="36%" index={1}>
          <FlowCardBody label="02 · 배포 흐름" steps={["버전 태그", "버전 일치 검사", "레지스트리 publish"]} />
        </TiltCard>
        <TiltCard kind="text" bg="#d6e0eb" fg="#052b57" r="-3deg" y="12px" fx="-36%" index={2}>
          <TextCardBody number="03" title="AI 에이전트용 metadata.json" note="JSDoc에서 자동 생성" />
        </TiltCard>
        <TiltCard kind="text" bg="#f5d6d9" fg="#521419" r="6deg" y="-4px" fx="-108%" index={3}>
          <TextCardBody number="04" title="폐쇄망 배포 표준화" note="조달은 vendor tgz 하나, CI 도구는 둘" />
        </TiltCard>
      </ProjectGroup>

      <ProjectGroup
        alignRight
        heading={{
          id: "project-gwacheon-science",
          href: "/work/gwacheon-science",
          title: "국립과천과학관 차세대 통합 포털",
          info: "(주)세이코어 · 2025.06 ~ 2026.01 · 공통 에디터·통합검색 패키지와 동적 메뉴 설계·구현",
        }}
      >
        <TiltCard kind="text" bg="#bacbde" fg="#031f3f" r="5deg" y="-8px" fx="108%" index={0}>
          <TextCardBody title="Module Federation" note="하위 서비스 20+" />
        </TiltCard>
        <TiltCard kind="shot" bg="#eef2f7" r="-4deg" y="10px" fx="36%" index={1}>
          <MiniWindow />
        </TiltCard>
        <TiltCard kind="text" bg="#d6e0eb" fg="#031f3f" r="3deg" y="-12px" fx="-36%" index={2}>
          <TextCardBody title="공통 에디터 패키지" note="요구사항 맞춤 설계 & Module Federation 독립 배포" />
        </TiltCard>
        <TiltCard kind="text" bg="#90b0d5" fg="#031f3f" r="-6deg" y="8px" fx="-108%" index={3}>
          <TextCardBody title="동적 메뉴 시스템" note="사용자 정의 메뉴 기반 라우터 자동 생성" />
        </TiltCard>
      </ProjectGroup>

      <ProjectGroup
        heading={{
          id: "project-scoa-workmate",
          href: "/work/scoa-workmate",
          title: "SCOA WorkMate",
          info: "(주)세이코어 · 2026.03 · AI 어시스턴트 채팅 파트 설계·구현",
        }}
      >
        <TiltCard kind="text" bg="#e4ddff" fg="#2a1a80" r="-6deg" y="8px" fx="108%" index={0}>
          <TextCardBody title="GS 인증 1등급 제품의 AI 채팅 파트" note="2026.08 · KTL" />
        </TiltCard>
        <TiltCard kind="shot" bg="#f3f0ff" r="5deg" y="-10px" fx="36%" index={1}>
          <ChatBubbles />
        </TiltCard>
        <TiltCard kind="text" bg="#d6e6fd" fg="#0b2f6b" r="-2deg" y="12px" fx="-36%" index={2}>
          <TextCardBody title="SSE 기반 AI 응답 스트리밍" note="청크 처리 & 재연결 처리" />
        </TiltCard>
        <TiltCard kind="text" bg="#e6e7ea" fg="#33363d" r="7deg" y="-6px" fx="-108%" index={3}>
          <TextCardBody title="스트리밍 중 스크롤 제어" note="따라 내려가기와 위치 유지" />
        </TiltCard>
      </ProjectGroup>

      <AiQaPlatformGroup />
    </ProjectsBlock>
  );
}
