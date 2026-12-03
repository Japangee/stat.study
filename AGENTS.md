# AGENTS.md — Stat & Java Certification Study Hub

이 문서는 본 저장소에서 작업하는 AI 코딩 에이전트(Antigravity 등)와 개발자가 반드시 준수해야 하는 아키텍처, 코딩, 데이터, 검증 규칙을 정의한다.

## 1. 프로젝트 개요
- **목적:** 통계 인증시험(이론 + Python 실기) 및 Java 17+ 핵심 역량(이론 + 실전 코드 실습) 대비 개인 학습용 정적 웹 애플리케이션
- **핵심 원칙:**
  1. **콘텐츠-UI 분리:** 모든 학습 개념, Python/Java 치트시트, 결과표 해석 예제, 실습 미션(`practiceMissions`), 퀴즈 문항은 정적 데이터 파일(`src/data/`)로 관리한다. UI 컴포넌트를 수정하지 않고 데이터 파일만 추가·수정해도 화면에 자동 반영되어야 한다.
  2. **서버리스 정적 배포:** 백엔드 없이 GitHub Pages에서 동작한다. 사용자 학습 상태(오답노트, 설정, 실습 코드 임시 저장, 추후 진도/메모)는 `localStorage`에 저장하며, JSON 내보내기/불러오기를 지원한다.
  3. **정확한 수학·통계 계산 및 검증 가능한 코드:** 분포 PDF/CDF, 기각역, p-value 계산은 근사 오차를 명시하고 반드시 단위 테스트로 검증한다. Java 실습/예제 코드는 Java 17+ 문법 호환성을 검증한다.

## 2. 기술 스택 (고정)
- **Framework / Build:** React 18+, Vite, TypeScript (`strict: true`)
- **Styling:** Tailwind CSS (모바일·태블릿·데스크톱 반응형, `class` 기반 다크 모드 지원)
- **Routing:** `react-router-dom` (`HashRouter` 사용 — GitHub Pages 새로고침 404 방지)
- **Math Rendering:** `katex` (LaTeX 수식 렌더링)
- **Code Highlighting:** `prism-react-renderer` (Python/Java 코드 치트시트 및 경량 구문 강조 에디터용)
- **Charts / Visualization:** 커스텀 SVG (정규, t, 카이제곱, F 분포 곡선 및 기각역/p-value 음영 처리)
- **Icons:** `lucide-react`
- **Testing:** `vitest` (통계 유틸리티 함수, 데이터 스키마 유효성, 미션 검증기, 로컬 스토리지 직렬화 테스트)
- **Deployment:** GitHub Actions → GitHub Pages (`vite.config.ts`의 `base` 경로를 저장소명 또는 `./`로 안전하게 설정)

> 위 스택 외의 무거운 라이브러리(예: Plotly.js, Material UI, Redux 등)는 명시적 요청 없이 추가하지 않는다.

## 3. 디렉토리 구조 규칙
```text
/
├── AGENTS.md
├── implementation_plan.md
├── .github/workflows/deploy.yml   # GitHub Pages 자동 빌드/배포
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css                  # Tailwind 및 KaTeX 스타일 임포트
│   ├── context/                   # ThemeContext, SubjectContext(전체/통계/Java 전환)
│   ├── types/                     # 공통 TypeScript 인터페이스 (Topic, Quiz, PracticeMission, Storage 등)
│   ├── data/                      # 정적 학습 콘텐츠 (UI와 완전 분리)
│   │   ├── topics/                # 단원별 이론 + 코드 치트시트 + 실습 미션 데이터
│   │   ├── quizzes/               # 이론 객관식 + 결과표/실행결과 해석 퀴즈 데이터
│   │   └── index.ts               # 전체 데이터 레지스트리 및 헬퍼
│   ├── utils/
│   │   ├── statsMath.ts           # 분포 PDF/CDF/역함수/p-value 수학 함수
│   │   ├── storage.ts             # localStorage 읽기/쓰기 + JSON 백업/복원
│   │   ├── sandboxStorage.ts      # 실습 미션 코드 임시 저장 유틸리티
│   │   ├── missionEvaluator.ts    # practiceMissions validationRules 정규식 점검기
│   │   └── *.test.ts              # 단위 테스트
│   ├── components/
│   │   ├── layout/                # Navbar, Sidebar, ThemeToggle, Layout
│   │   ├── common/                # MathBlock(KaTeX), CodeBlock(복사 버튼 포함), OutputTable, SubjectSwitcher
│   │   ├── wiki/                  # 개념 카드, 치트시트 탭, 검색/필터
│   │   ├── practice/              # CodeSandbox, JavaCodeEditor (실습 미션 & OneCompiler 연동)
│   │   ├── quiz/                  # 문제 뷰어, 오답노트, 결과 요약
│   │   └── simulator/             # 분포 그래프 SVG, 슬라이더 컨트롤, 검정 선택 플로우차트
│   └── pages/                     # 라우트 단위 페이지 (Home, Wiki, TopicDetail, Quiz, Simulator)
```

## 4. 데이터 스키마 및 확장 규칙
- 모든 단원(`Topic`)과 퀴즈(`QuizQuestion`)는 `src/types/content.ts`에 정의된 타입을 엄격히 따른다.
- **멀티 과목 구분 (`subject`):** 모든 `Topic`과 `QuizQuestion`은 `subject: 'statistics' | 'java'`를 반드시 명시한다.
- **ID 규칙:** 영문 소문자 케밥 케이스(`descriptive-stats`, `java-types-memory`)를 사용하며 중복을 금지한다. 단, `order`는 과목(`subject`)별로 1부터 순차 부여한다.
- **이론·실기·실습 구분:**
  - 통계(`statistics`) 단원은 `theory`(핵심 수식 1개 이상, `examTraps` ≥ 3, `nuanceComparisons` ≥ 2쌍)와 `python`(치트시트, 결과표) 섹션을 포함한다.
  - Java(`java`) 단원은 `theory`(`examTraps` ≥ 3, `nuanceComparisons` ≥ 2쌍), `java`(Java 17+ 핵심 코드 템플릿 및 실행 결과표), 그리고 **`practiceMissions` (최소 1개 이상)**을 포함한다.
- **`CodeSandbox` / `practiceMissions` 규칙:**
  - 각 미션은 `title`, `description`, `starterCode`(OneCompiler 호환 `public class Main` 스켈레톤), `testCases`(입력/기대 출력/단위 테스트 시나리오), `validationRules`(정규식 패턴 문자열 + 안내 메시지), `solutionCode`, `solutionExplanation`을 포함한다.
  - `validationRules` 정규식은 반드시 컴파일 가능해야 하며, 해당 미션의 `solutionCode`는 모든 `validationRules`를 100% 통과해야 한다(Vitest로 자동 검증).
  - `[컴파일러에서 실제 실행]` 기능은 현재 에디터 코드를 클립보드에 복사하고 `https://onecompiler.com/java`를 새 탭으로 열어 실제 JVM 실행을 지원한다.
- **퀴즈 출제 원칙 (개념 누락 방지 · Full Concept Coverage):**
  - 단원별 퀴즈 문항 수에 대한 고정 문항 수 기준을 두지 않는다.
  - **단원별 퀴즈 문항 수는 정해진 숫자에 맞추지 않고, 해당 단원의 모든 핵심 개념, 공식, 통계적 가정, `examTraps`, `nuanceComparisons`, Python 결과표/Java 실행결과 해석 지표가 누락 없이 최소 1문항 이상 출제되도록 개념 커버리지 기준으로 결정한다.**
  - 모든 퀴즈 문항은 **5지선다**(`options.length === 5`)로 작성하며, 5개 선지 각각의 정답/오답 근거를 설명하는 1:1 상세 해설(`optionExplanations`, `options`와 동일 길이)을 작성한다.
- **수식 작성 규칙:** 데이터 파일 내 LaTeX 문자열은 백슬래시 이스케이프 오류에 주의하며, `MathBlock` 컴포넌트가 인라인(`$...$`)과 블록(`$$...$$`) 렌더링 오류 시 앱 전체가 크래시되지 않도록 fallback UI를 제공한다.
- **스키마 검증 테스트:** 새로운 데이터 파일을 추가할 때 `id` 중복, 존재하지 않는 `topicId` 참조, 정답 인덱스 범위 초과, `examTraps`(≥3) / `nuanceComparisons`(≥2) 최소 개수, 5지선다 및 `optionExplanations` 길이 일치, Java `practiceMissions` `validationRules` 통과 여부를 검사하는 Vitest 테스트를 항상 유지한다.

## 5. localStorage 및 백업 규칙
- 저장소 키는 버전 네임스페이스를 사용한다: `stat_study_hub_v1`
- 저장 구조에는 `schemaVersion: number`를 포함해 추후 진도/메모(Phase 5) 추가 시 기존 데이터가 깨지지 않도록 마이그레이션 가능하게 설계한다.
- 설정/데이터 관리 영역에서 현재 상태의 **JSON 다운로드(내보내기)**와 **JSON 파일 업로드(불러오기, 유효성 검증 포함)**를 지원한다.

## 6. 코딩 및 품질 규칙
- TypeScript `any` 타입 사용을 금지한다. 불가피한 경우 `unknown`과 타입 가드를 사용한다.
- 컴포넌트는 단일 책임 원칙을 지키고, 250줄을 초과하면 하위 컴포넌트나 커스텀 훅으로 분리한다.
- UI 텍스트는 **한국어**를 기본으로 하되, 통계 원어 용어(예: p-value, ANOVA, Degrees of Freedom)와 Python 코드는 표준 영문을 병기한다.
- 모든 화면은 모바일(375px), 태블릿(768px), 데스크톱(1280px+)에서 가로 스크롤 깨짐 없이 동작해야 한다. 수식 블록과 코드/결과표는 필요 시 내부 `overflow-x-auto`를 적용한다.

## 7. 작업 및 PR 검증 규칙 (필수)
에이전트는 PR을 생성하거나 작업을 완료하기 전에 반드시 아래 명령어를 모두 실행해 통과해야 한다.
1. `npm run typecheck` (`tsc --noEmit`) — 타입 오류 0건
2. `npm run test` (`vitest run`) — 모든 단위 테스트 및 데이터 무결성 테스트 통과
3. `npm run build` (`vite build`) — 프로덕션 정적 번들 빌드 성공

- **PR 단위:** `implementation_plan.md`의 각 Phase(또는 PR 단위)별로 범위를 제한한다. 한 PR에 여러 Phase를 섞지 않는다.
- **PR 설명:** 변경된 파일 요약, 추가/수정된 테스트 항목, 검증 커맨드 실행 결과를 반드시 포함한다.
