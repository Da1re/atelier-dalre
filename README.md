<div align="center">

<img src="./assets/readme-hero.jpg" alt="Dalre 포트폴리오 메인 화면" width="100%" />

**Frontend Developer 유수빈의 포트폴리오 — 회사 프로젝트, 디자인시스템 설계 노트, 사이드 프로젝트, 글.**

**[ Live — atelier-dalre.vercel.app ](https://atelier-dalre.vercel.app/)**

</div>

---

## Overview

Next.js 16 App Router로 만든 정적 포트폴리오입니다. 모든 상세 페이지를 `generateStaticParams`로 빌드 시점에 미리 만들고, 화면 내용은 `models/`의 데이터 파일에서 읽습니다.

## Site Map

| 페이지 | 경로 | 설명 |
| --- | --- | --- |
| **Home** | `/` | 히어로 · 소개와 사원증 · 도구 키캡 · 목차 · design system · public sector · side projects · Thank you |
| **About** | `/about` | 소개 · 경력 · 스킬 · 자격증 · 학력 |
| **Work** | `/work`, `/work/[slug]` | 회사 프로젝트 목록과 상세(Highlights · 회고 · Retro Keywords) |
| **Side Projects** | `/side-projects`, `/side-projects/[slug]` | 직접 기획하고 만든 개인 프로젝트(semantic-a11y) |
| **Design System** | `/design`, `/design/system/[topic]`, `/design/[slug]` | 디자인시스템 패키지화 주제 5편과 컴포넌트별 설계 노트 |

## Tech Stack

| Layer | Stack |
| --- | --- |
| **Framework** | Next.js 16 (App Router, RSC, View Transitions) · React 19 |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS v4 · `clsx` · Pretendard · Google Fonts(Lexend · DM Mono · Yellowtail 등) |
| **Animation** | CSS keyframes · GSAP 3(About Archive) |
| **Theming** | `next-themes` (class strategy) |
| **Metadata** | `next/og` OG 이미지 · `sitemap.ts` · `robots.ts` |
| **Tooling** | Turborepo · pnpm workspace · Prettier · ESLint |

## Project Structure

```
atelier-dalre/
├─ apps/
│  └─ web/
│     └─ src/
│        ├─ app/
│        │  ├─ (main)/            # 홈
│        │  ├─ about/
│        │  ├─ work/              # /work, /work/[slug]
│        │  ├─ side-projects/     # /side-projects, /side-projects/[slug]
│        │  ├─ design/            # /design, /design/[slug], /design/system/[topic]
│        │  ├─ opengraph-image.tsx
│        │  ├─ sitemap.ts
│        │  └─ robots.ts
│        ├─ components/
│        │  ├─ layout/            # header, footer, mega-menu-*, theme-toggle
│        │  ├─ home/              # 홈 섹션(hero, about, tools, index, chapter, projects, thanks)
│        │  ├─ sections/          # About의 Archive(section-other-projects)
│        │  ├─ project-detail/    # Work·Side Projects 상세가 함께 쓰는 섹션
│        │  ├─ design/            # 디자인시스템 카탈로그·설계 노트
│        │  ├─ providers/         # theme-provider
│        │  └─ shared/
│        ├─ hooks/                # use-mega-menu, use-header-tones, use-reveal ...
│        └─ models/               # 프로젝트·디자인시스템·글 데이터, 메타데이터 헬퍼
└─ packages/
   └─ tsconfig/                   # 공용 TS 설정
```

## Getting Started

```bash
pnpm install
pnpm dev
# → http://localhost:3000
```

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | 로컬 개발 서버 |
| `pnpm build` | 프로덕션 빌드 |
| `pnpm lint` | ESLint |
| `pnpm tsc:check` | 라우트 타입 생성(`next typegen`) 후 타입 체크 |
| `pnpm format` | Prettier 포맷 |

## Highlights

- **데이터와 화면 분리** — 프로젝트는 `project-data.ts`에 적으면 Work 목록·상세·메가메뉴 미리보기·sitemap이 함께 읽고, 디자인시스템 주제는 `design-topics/`의 순서대로 허브·메가메뉴·이전/다음 이동이 따라갑니다.
- **상세 페이지 공용 컴포넌트** — Work와 Side Projects 상세가 `project-detail/`의 같은 섹션 컴포넌트를 조합해 씁니다.
- **배경에 맞춰 바뀌는 헤더 색** — 헤더 뒤에 깔린 배경을 읽어 로고·메뉴·아이콘 색을 각각 바꿉니다(`use-header-tones`).
- **접근성 점검** — 직접 만든 [semantic-a11y](https://github.com/Da1re/semantic-a11y)로 이 사이트를 점검해 명도 대비·캐러셀 접근 이름·초점 잘림을 고쳤습니다.
- **링크 미리보기** — `next/og`로 OG 이미지를 빌드 시점에 만들고, 하위 페이지도 같은 이미지와 각자의 제목·설명을 갖습니다.

## Author

**유수빈 (SUBIN YOO)** · Frontend Developer

[![Github](https://img.shields.io/badge/@Da1re-111010?style=flat-square&logo=github&logoColor=white)](https://github.com/Da1re)

---

<div align="center">

<sub>© 2026 Atelier Dalre</sub>

</div>
