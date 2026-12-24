import { FeaturePane } from "./feature-pane";
import { MiniWindow } from "./mini-window";
import { PlanStepper } from "./panes/plan-stepper";
import { ProjectFeature } from "./project-feature";
import { ProjectGroup } from "./project-group";
import { ProjectsBlock } from "./projects-block";
import { TextCardBody } from "./text-card";
import { TiltCard } from "./tilt-card";

export function PublicSectorProjects() {
  return (
    <>
      <ProjectsBlock dark>
        <ProjectFeature
          id="project-sports-safety"
          href="/work/sports-safety"
          title={
            <>
              스포츠안전재단
              <br />
              체육행사 안전정보시스템
            </>
          }
          summary="사용자 포털 주도 개발 — 다단계 안전관리계획서 작성·심사 흐름 설계"
          meta={
            <>
              (주)세이코어 · 프론트엔드 신규 구축, 계획서 작성·제출 흐름 담당
              <br />
              웹 접근성은 혼자 맡아 품질인증(WA 인증마크) 획득
              <br />
              2026.06 ~ 현재 · React · TypeScript · React Query · Zustand · React Hook Form
            </>
          }
        >
          <FeaturePane background="linear-gradient(135deg,#f2f9e7,#cde7a7 48%,#b0e2d2)" full>
            <PlanStepper />
          </FeaturePane>
        </ProjectFeature>
      </ProjectsBlock>

      <ProjectsBlock>
        <ProjectGroup
          alignRight
          compact
          spacing="none"
          heading={{
            id: "project-incheon-education",
            href: "/work/incheon-education",
            title: "인천교육청 몸마음건강코칭 통합지원시스템",
            info: "(주)세이코어 · 2026.02 ~ 2026.07 · 역할 기반 인증 구조와 화상회의 SDK 연동 대부분",
          }}
        >
          <TiltCard kind="text" bg="#cef1f0" fg="#0d3548" r="-5deg" y="6px" fx="104%" index={0}>
            <TextCardBody title="역할 기반 인증 구조" note="다중 회원 타입 라우팅 & 토큰·userInfo 중앙 관리" />
          </TiltCard>
          <TiltCard kind="shot" bg="#eef7f4" r="4deg" y="-8px" fx="0%" index={1}>
            <MiniWindow />
          </TiltCard>
          <TiltCard kind="text" bg="#fcddb1" fg="#3d2200" r="-2deg" y="10px" fx="-104%" index={2}>
            <TextCardBody title="화상회의 SDK 연동" note="파일 저장을 제외한 연동·매핑 로직" />
          </TiltCard>
        </ProjectGroup>

        <ProjectGroup
          compact
          heading={{
            id: "project-tech-protection",
            href: "/work/Ultari",
            title: "대·중소기업·농어업협력재단 기술보호 시스템",
            info: "(주)세이코어 · 2024.11 ~ 2025.06 · 동적 폼 빌더와 신청서 입력 컴포넌트",
          }}
        >
          <TiltCard kind="text" bg="#cfe2ff" fg="#052c65" r="5deg" y="-6px" fx="104%" index={0}>
            <TextCardBody title="DnD 동적 신청서 빌더" note="입력 컴포넌트 직접 구현 & JSON 기반 폼 흐름" />
          </TiltCard>
          <TiltCard kind="shot" bg="#f1f3f5" r="-4deg" y="8px" fx="0%" index={1}>
            <MiniWindow />
          </TiltCard>
          <TiltCard kind="text" bg="#e2e3e5" fg="#2b2f32" r="3deg" y="-10px" fx="-104%" index={2}>
            <TextCardBody title="에디터 이미지 URL 치환 로직" note="동적 위즈윅 신청서" />
          </TiltCard>
        </ProjectGroup>
      </ProjectsBlock>
    </>
  );
}
