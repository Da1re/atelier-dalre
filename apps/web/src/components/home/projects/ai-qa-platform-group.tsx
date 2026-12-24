import { AnswerBlocks } from "./panes/answer-blocks";
import { ProjectGroup } from "./project-group";
import { TextCardBody } from "./text-card";
import { TiltCard } from "./tilt-card";

export function AiQaPlatformGroup() {
  return (
    <ProjectGroup
      alignRight
      heading={{
        id: "project-ai-qa-platform",
        href: "/work/ai-qa-platform",
        title: "사내 문서 기반 AI 질의응답 플랫폼",
        info: "(주)세이코어 · 2026.10 ~ 현재 · 프론트엔드 단독 담당",
      }}
    >
      <TiltCard kind="text" bg="#d9eef0" fg="#0e4650" r="5deg" y="-8px" fx="108%" index={0}>
        <TextCardBody title="폐쇄망 납품용 이미지 빌드" note="사내망 빌드 & 사내 패키지 tgz 설치" />
      </TiltCard>
      <TiltCard kind="shot" bg="#f1f8f9" r="-4deg" y="10px" fx="36%" index={1}>
        <AnswerBlocks />
      </TiltCard>
      <TiltCard kind="text" bg="#c4e3e7" fg="#0e4650" r="3deg" y="-12px" fx="-36%" index={2}>
        <TextCardBody title="블록 단위 답변 렌더링" note="끊긴 답변 복구" />
      </TiltCard>
      <TiltCard kind="text" bg="#e6e7ea" fg="#33363d" r="-6deg" y="8px" fx="-108%" index={3}>
        <TextCardBody title="참고 문서·폴더 권한 관리" note="탐색기형 폴더 & 무한 스크롤" />
      </TiltCard>
    </ProjectGroup>
  );
}
