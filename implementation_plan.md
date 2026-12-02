# Implementation Plan — Statistics Certification Study Hub

## 1. 전체 개발 로드맵

### MVP 범위 (Phase 1 ~ Phase 4)
- **Phase 1 (PR #1): 프로젝트 초기 뼈대(Scaffolding) 및 배포 파이프라인**
  - Vite + React + TypeScript + Tailwind CSS + Vitest 초기 설정
  - 공통 레이아웃(반응형 네비게이션, 다크 모드), `HashRouter` 라우팅 뼈대
  - 공통 렌더링 컴포넌트(`MathBlock`, `CodeBlock`) 및 데이터 타입 정의
  - GitHub Pages 자동 배포 워크플로(`.github/workflows/deploy.yml`)
- **Phase 2 (PR #2): 개념·수식 위키 + Python 치트시트 & 결과표 해석**
  - 데이터 기반 단원 목록/검색/카테고리 필터 UI
  - 단원 상세 페이지: `[이론 요약 & 수식]` / `[Python 실기 치트시트 & 결과표 해석]` 탭 구성
  - 대표 통계 단원 초기 시드 데이터 5개 탑재:
    1. 기술통계와 분포의 기초 (평균, 분산, 왜도/첨도, 정규분포)
    2. 추정과 신뢰구간 (표본분포, 중심극한정리, 모평균/모비율 신뢰구간)
    3. 가설검정의 원리 (귀무/대립가설, 1종·2종 오류, 검정력, p-value)
    4. 집단 간 평균 비교 (단일/독립/대응표본 t-검정, 일원배치 ANOVA)
    5. 상관분석과 단순·다중 선형회귀 (`statsmodels` OLS 결과표 해석 포함)
- **Phase 3 (PR #3): 퀴즈 & 오답노트 + localStorage 백업/복원**
  - 단원별 / 유형별(이론 객관식 vs Python 결과표 해석) 퀴즈 모드
  - 즉시 채점, 수식/코드 기반 해설 표시
  - 오답 자동 수집, 오답노트 전용 재응시 모드, 정답 처리 시 오답 해제 옵션
  - `localStorage` 영속화 + JSON 내보내기/불러오기 모달
  - 초기 시드 문항 20개 이상(단원당 이론 2~3문항 + 결과표 해석 1~2문항)
- **Phase 4 (PR #4): 인터랙티브 통계 시뮬레이터**
  - **분포 & 기각역 시각화기:** 정규($Z$), $t$, $\chi^2$, $F$ 분포 선택, 자유도($df$)·유의수준($\alpha$)·검정 방향(양측/좌측/우측) 슬라이더 및 검정통계량 입력에 따른 실시간 SVG 곡선·기각역·p-value 렌더링
  - **가설검정 선택 플로우차트:** 종속/독립변수 유형(연속형/범주형), 집단 수, 정규성 만족 여부에 따라 적합한 통계 검정법과 해당 Python 코드(`scipy`/`statsmodels`)를 추천하는 인터랙티브 의사결정 트리

### 후속 확장 범위 (Phase 5 ~ Phase 6)
- **Phase 5 (PR #5): 학습 진도 트래커 & 개인 메모**
  - 단원별 이해도 상태(`미학습` / `복습 필요` / `완료`) 토글 및 홈 대시보드 진도율 시각화
  - 단원별 개인 마크다운 메모 작성·저장(`localStorage` 스키마 v2 마이그레이션 + JSON 백업 통합)
- **Phase 6 (PR #6): Pyodide 기반 브라우저 내 Python 실기 실습실**
  - Pyodide 런타임 지연 로딩(Lazy Load) 및 `numpy`, `scipy`, `pandas`, `statsmodels` 환경 구성
  - 치트시트 코드의 "직접 실행해보기" 연동 및 샘플 데이터셋 기반 코드 에디터/실행 결과 출력

---

## 2. 첫 PR 상세 명세 — PR #1: Project Scaffolding & Core Primitives

### 목표
빈 저장소에 프로덕션 빌드, 테스트, GitHub Pages 배포가 즉시 동작하는 최소 골격과 공통 컴포넌트(`MathBlock`, `CodeBlock`)를 구축한다.

### 구현 범위 (Deliverables)
1. **프로젝트 초기화 및 패키지 설치**
   - `package.json`: React, React DOM, `react-router-dom`, `lucide-react`, `katex`, `prism-react-renderer` (또는 `highlight.js`)
   - 개발 의존성: Vite, TypeScript, Tailwind CSS, PostCSS, Autoprefixer, Vitest, `@types/katex`
   - npm 스크립트 정의:
     - `dev`: `vite`
     - `build`: `tsc --noEmit && vite build`
     - `typecheck`: `tsc --noEmit`
     - `test`: `vitest run`
     - `preview`: `vite preview`
2. **설정 파일**
   - `tsconfig.json`: `strict: true`, `@/*` 경로 별칭 설정
   - `vite.config.ts`: `base: './'` (GitHub Pages 서브경로 호환), Vitest 설정 포함
   - `tailwind.config.js`: `darkMode: 'class'` 설정
   - `.github/workflows/deploy.yml`: `main` 브랜치 푸시 시 `npm ci` → `npm run typecheck` → `npm run test` → `npm run build` → GitHub Pages 배포
3. **핵심 타입 정의 (`src/types/content.ts`, `src/types/storage.ts`)**
   - `Topic`, `FormulaItem`, `PythonSnippet`, `ResultTableExample`, `QuizQuestion`, `UserStudyState` 인터페이스 정의
4. **공통 컴포넌트**
   - `src/components/layout/Layout.tsx`: 상단/모바일 반응형 네비게이션(홈, 개념 위키, 퀴즈·오답노트, 시뮬레이터) + 다크 모드 토글(상태 `localStorage` 저장)
   - `src/components/common/MathBlock.tsx`: KaTeX 기반 인라인/블록 수식 렌더링 컴포넌트 (잘못된 수식 입력 시 에러 바운더리/폴백 처리)
   - `src/components/common/CodeBlock.tsx`: Python 문법 하이라이팅 + 원클릭 클립보드 복사 버튼
5. **라우팅 및 플레이스홀더 페이지 (`src/App.tsx`, `src/pages/`)**
   - `HashRouter` 기반 라우트 연결:
     - `/` — `HomePage` (프로젝트 소개, 각 섹션 바로가기 카드, `MathBlock` 및 `CodeBlock` 동작 데모 샘플 1개씩 포함)
     - `/wiki` — `WikiPage` (Phase 2 예정 안내 플레이스홀더)
     - `/quiz` — `QuizPage` (Phase 3 예정 안내 플레이스홀더)
     - `/simulator` — `SimulatorPage` (Phase 4 예정 안내 플레이스홀더)
6. **기초 유틸리티 및 테스트**
   - `src/utils/storage.ts`: `stat_study_hub_v1` 키 기반 읽기/쓰기/초기화 및 JSON 직렬화/역직렬화 유효성 검증 함수
   - `src/utils/storage.test.ts`: 정상 데이터 및 손상된 JSON 입력에 대한 단위 테스트

### 제외 범위 (Out of Scope for PR #1)
- 실제 통계 단원 전체 콘텐츠 작성 (PR #2에서 수행)
- 퀴즈 풀이 로직 및 오답노트 UI (PR #3에서 수행)
- 분포 계산 수학 함수 및 SVG 시뮬레이터 (PR #4에서 수행)

### 수용 기준 (Acceptance Criteria)
- [ ] `npm run typecheck`, `npm run test`, `npm run build`가 모두 오류 없이 통과한다.
- [ ] 홈 화면에서 LaTeX 수식(예: 정규분포 PDF)과 Python 코드 블록(복사 버튼 포함)이 정상 렌더링된다.
- [ ] 다크 모드 토글이 동작하며 새로고침 후에도 유지된다.
- [ ] 모바일(375px)과 데스크톱(1280px) 뷰포트에서 네비게이션 및 레이아웃 깨짐이 없다.
- [ ] GitHub Pages 배포 워크플로 파일이 유효한 YAML 형식으로 작성되어 있다.
