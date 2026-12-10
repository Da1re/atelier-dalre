import type { Project } from "@/models/project";

export const SIDE_PROJECTS: Project[] = [
  {
    slug: "semantic-a11y",
    title: "semantic-a11y",
    subtitle:
      "자동 검사기가 통과시킨 접근성 문제를 AI가 뜻으로 판정하는 검증 도구",
    company: "개인 프로젝트",
    period: "2026.10 ~ 현재",
    status: "in-progress",
    size: "medium",
    contribution: "혼자 기획 · 개발 · 배포 (웹 · CLI · MCP 서버)",
    siteUrl: "https://semantic-a11y.vercel.app",
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Query",
      "Zustand",
      "React Hook Form",
      "axe-core",
      "Playwright",
      "MCP SDK",
      "rolldown",
      "pnpm",
      "Vercel",
    ],
    highlights: [
      {
        title: "규칙 · AI · 키보드 판정을 KWCAG 2.2 리포트 하나로",
        description:
          "axe-core 규칙 점검, AI 의미 판정, Playwright 키보드 실측이 각자 정확한 영역을 나눠 맡고, 결과는 KWCAG 2.2 검사항목 · WCAG 성공기준 번호로 묶어 한 리포트(한 · 영, md · json · pdf)로 출력. 대체 텍스트 · 링크 문구 · 색 의존처럼 뜻을 봐야 하는 항목은 AI가, Tab 순서처럼 직접 눌러 확인할 수 있는 항목은 코드가 판정. 판정 엔진은 packages/core 하나로 두고 웹 체험 화면 · CLI · MCP 서버가 함께 사용.",
      },
      {
        title: "AI 판정 검증 — 기준서 · 응답 검증 · 정답표 채점 · 사람 확인",
        description:
          "같은 화면에도 판정이 조금씩 달라지는 문제를 모델 바깥의 장치로 보완. 판정 기준서(rubric)를 함께 넘기고, 돌아온 답은 형식과 판정 대상을 검증기로 확인한 뒤에만 리포트에 반영. 이미지를 직접 보지 못한 대체 텍스트 판정은 신뢰도를 낮춰 사람 확인으로 분류. 실제 모델(Claude Code + MCP)로 쇼핑몰 샘플을 정답표로 채점해 규칙 4/4 · AI 14/14 · 오탐 0, 두 번 실행해 같은 결과.",
      },
      {
        title:
          "Playwright 키보드 실측 — Tab 순서 · 초점 표시 · 초점 잘림 · 트랩 · 건너뛰기 링크",
        description:
          "키보드 항목은 AI에 묻지 않고 Playwright로 Tab을 직접 눌러 PC · 모바일 화면에서 측정해 토큰이 들지 않음. 결함 8개 · 정상 3개를 심은 시험 페이지에서 11/11, 트랩 1/1, 정상 대화상자 1/1. W3C BAD 공개 데모(AI 끔)는 고치기 전 KWCAG 위반 171건에서 고친 뒤 0건. 페이지당 약 9초(PC · 모바일 키보드 실측 포함).",
      },
      {
        title: "로그인 뒤 화면 점검 — 비밀번호를 받지 않는 --login",
        description:
          "CLI에서 보이는 크롬 창에 사람이 직접 로그인하면, 그 창의 쿠키와 저장소(IndexedDB 포함)를 검사 창으로 옮겨 로그인 뒤 화면부터 점검. 비밀번호를 입력받지 않고 로그인 상태를 파일로 남기지 않음(웹 · MCP는 지원 예정). 종료 코드로 CI에서 PR을 막을 수 있음.",
      },
      {
        title: "자기 사이트 접근성 — 40가지 조합 점검 위반 0",
        description:
          "알림은 토스트 대신 화면 안 상태 문장(role=\"status\")으로, 결과는 색과 글자를 함께 써서 표시하고, 모든 기능을 키보드만으로 쓸 수 있게 구성. 5페이지 × 한 · 영 × PC · 폰 × 밝은 · 어두운 화면 40가지를 자기 도구로 점검해 위반 0.",
      },
      {
        title: "이 포트폴리오 점검 — 확정 위반 283건 → 0건",
        description:
          "이 포트폴리오를 CLI로 점검(AI 끔, 규칙 · PC · 모바일 키보드 실측). 9페이지에서 확정 위반 283건 — 연한 글자 명도 대비 272, 홈 캐러셀 접근 이름 불일치 4 · 점 버튼 크기 3 · 초점 잘림 4. 연한 글자를 65% 이상으로 올리고, 슬라이드를 role=\"group\"으로 감싸 링크 이름이 보이는 글자에서 나오게, 점 버튼은 누르는 영역을 24px로, 초점 테두리는 카드 안쪽에 그림. 고친 뒤 같은 9페이지를 포함한 16페이지 확정 위반 0, 어두운 화면도 axe-core(WCAG 2.2 AA)로 16페이지 0.",
      },
    ],
    retrospective: `이 도구는 자동 검사기가 통과라고 한 화면에서도 실제로는 틀린 곳이 보이는 걸 겪으면서 시작했습니다. 대체 텍스트가 이미지와 맞지 않거나 링크 문구만으로는 어디로 가는지 알 수 없는 문제는 규칙으로는 잡히지 않았고, 그 빈칸을 개발하는 동안 옆에서 늘 확인할 수 있게 하고 싶었습니다.

만들면서 판정을 AI에 다 맡기지 않고 나눠 맡겼습니다. 대체 텍스트가 이미지와 맞는지 같은 뜻은 AI가 잘 봤고, Tab을 눌러 초점이 어디로 가는지는 코드로 직접 재는 쪽이 더 정확했고 토큰도 들지 않았습니다.

AI 답을 믿을 수 있게 만든 건 AI 바깥의 장치였습니다. 같은 화면을 넣어도 답이 조금씩 달라서, 판정 기준서를 함께 넘기고, 답의 형식과 대상을 검증하고, 정답표로 채점하고, 확신하기 어려운 판정은 사람에게 넘기는 단계를 붙였습니다.

아쉬운 점은 아직 실제 서비스로 재 보지 못한 것입니다. 정확도는 가상 샘플과 공개 데모로만 확인했고, 실제 모델 채점도 샘플 한 종류뿐입니다. 키보드 실측은 초점을 받자마자 빼앗는 링크를 놓쳤습니다. 그래서 리포트와 이 페이지에는 직접 잰 숫자만 쓰고, 웹 체험 화면의 AI 판정은 mock이라고 표시해 두었습니다.`,
    retroKeywords: [
      "axe-core 밖의 의미 판정 — 대체 텍스트 · 링크 문구",
      "판정 분담 — 의미는 LLM · 키보드는 Playwright",
      "rubric · 응답 검증 · 정답표 채점 · 사람 확인",
      "실측 수치만 공개 · mock 표시",
    ],
    relatedLinks: [
      { label: "체험하기", href: "https://semantic-a11y.vercel.app/try" },
      { label: "GitHub", href: "https://github.com/Da1re/semantic-a11y" },
      {
        label: "npm",
        href: "https://www.npmjs.com/package/@dalre/semantic-a11y",
      },
    ],
    screenshots: [
      {
        src: "/images/side-projects/semantic-a11y/result-summary.webp",
        alt: "터미널에서 가상 쇼핑몰 페이지를 점검한 결과 요약. 위반 17건(규칙 3, AI 판정 12, 키보드 2) 중 2건은 사람 확인이 필요하다는 안내와, 심각도 · KWCAG 번호 · 위치 · 문제를 적은 바로 고칠 항목 표.",
        caption: "점검 결과 요약 — 가상 쇼핑몰 데모 실행 화면",
        width: 1730,
        height: 878,
      },
      {
        src: "/images/side-projects/semantic-a11y/ai-judgements.webp",
        alt: "코딩 AI가 MCP 도구로 제출한 판정 JSON. 항목마다 선택자, KWCAG 번호, 판정, 신뢰도, 심각도, 한 · 영 근거, 수정 전후 코드가 들어 있다.",
        caption: "코딩 AI가 MCP로 제출한 판정 — 검증기를 통과해야 리포트에 실림",
        width: 1730,
        height: 1440,
      },
      {
        src: "/images/side-projects/semantic-a11y/ask-human.webp",
        alt: "사람 확인이 필요한 항목을 사용자에게 묻는 화면. 고정 탭이 초점 받은 요소를 가릴 수 있다는 설명과 위반 아님 + 가림 방지, 위반 아님 그대로 둠, 위반으로 보고 구조 변경 세 가지 선택지.",
        caption: "사람 확인 — 확신하기 어려운 판정은 묻고 넘어감",
        width: 1730,
        height: 1440,
      },
      {
        src: "/images/side-projects/semantic-a11y/recheck.webp",
        alt: "확정 위반 15건을 고친 뒤 다시 점검한 결과. 규칙 0, AI 판정 0, 키보드 2(처음부터 사람 확인 대상)와 고친 항목 표.",
        caption: "고친 뒤 재점검 — 가상 쇼핑몰 데모 실행 화면",
        width: 1730,
        height: 1142,
      },
    ],
    tag: "A11y Checker / LLM Judge",
    coverColor: "color-mix(in srgb, var(--foreground) 4%, transparent)",
    accentColor: "var(--primary)",
  },
];
