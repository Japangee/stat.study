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
  - 초기 시드 문항(단원당 이론 + 결과표 해석) 탑재 후, 개념 커버리지 기준 확장
- **Phase 4 (PR #4): 인터랙티브 통계 시뮬레이터**
  - **분포 & 기각역 시각화기:** 정규($Z$), $t$, $\chi^2$, $F$ 분포 선택, 자유도($df$)·유의수준($\alpha$)·검정 방향(양측/좌측/우측) 슬라이더 및 검정통계량 입력에 따른 실시간 SVG 곡선·기각역·p-value 렌더링
  - **가설검정 선택 플로우차트:** 종속/독립변수 유형(연속형/범주형), 집단 수, 정규성 만족 여부에 따라 적합한 통계 검정법과 해당 Python 코드(`scipy`/`statsmodels`)를 추천하는 인터랙티브 의사결정 트리

### 커리큘럼 확장 로드맵 (6 ~ 15단원 + Full Concept Coverage 퀴즈)
> 모든 단원은 `[이론 요약 + 수식 + examTraps(≥3) + nuanceComparisons(≥2쌍) + Python 치트시트·결과표 해석]`과 **개념 누락 방지(Full Concept Coverage)** 원칙에 따른 5지선다 퀴즈(`optionExplanations` 포함)를 갖춘다.

- **커리큘럼 확장 1차 (6 ~ 8단원 + 1~5단원 퀴즈 개념 커버리지 보충):**
  6. **범주형 자료 분석 (카이제곱 검정):** 적합도·독립성·동질성 검정, 기대빈도 5 미만 조건과 피셔 정확검정(Fisher's exact test) (`scipy.stats.chisquare`, `chi2_contingency`, `fisher_exact`)
  7. **정규성·등분산성 검정 및 비모수 통계:** Shapiro-Wilk, Levene vs Bartlett 검정, 모수 vs 비모수 대응표(t-검정 vs Mann-Whitney U / 대응표본 t vs Wilcoxon 부호순위 / ANOVA vs Kruskal-Wallis / Pearson vs Spearman) (`scipy.stats` 비모수 함수군)
  8. **분산분석(ANOVA) 심화 및 사후검정:** 이원배치 분산분석(Two-way ANOVA), 주효과와 교호작용(Interaction) 해석, 다중비교 문제(FWER 팽창)와 Tukey HSD · Bonferroni 사후검정 (`statsmodels` `anova_lm`, `pairwise_tukeyhsd`, `multipletests`)
- **커리큘럼 확장 2차 (9 ~ 12단원 구현):**
  9. **다중회귀 진단 및 변수 선택:** 다중공선성(VIF·공차한계), 잔차 분석(정규성·등분산성·독립성·Durbin-Watson), 더미변수 인코딩(기준범주 함정), $R^2$ vs $\text{Adj. } R^2$ vs AIC·BIC (`statsmodels` `variance_inflation_factor`, `durbin_watson`, `het_breuschpagan`)
  10. **로지스틱 회귀분석:** 오즈(Odds)·오즈비($e^{\beta}$), 로그 오즈(Logit), 우도비 검정(LLR p-value), 의사결정계수(Pseudo $R^2$), 혼동행렬(Precision·Recall·Specificity)·ROC-AUC (`statsmodels.formula.api.logit`)
  11. **주요 이산·연속 확률분포:** 이항·포아송·기하·초기하 & 균등·지수·감마·베타 분포 성립 조건, 기댓값·분산, 무기억성, 분포 간 근사 조건 (`scipy.stats` `pmf`/`pdf`/`cdf`/`ppf`/`rvs`)
  12. **조건부 확률과 베이즈 정리:** 조건부 확률, 독립사건 vs 배반사건, 전확률 공식, 베이즈 업데이트, 진단검사 양성예측도(민감도·특이도·유병률 효과) (`pandas.crosstab`)
- **커리큘럼 확장 3차 (13 ~ 15단원 구현):**
  13. **다변량 분석 기초 (PCA · 군집분석):** 주성분분석(표준화 필요성, 고유값과 분산설명률, Scree plot·누적기여율 기준), K-평균 군집분석(거리 기반 스케일링, 엘보우 기법, 실루엣 계수) (`sklearn` `StandardScaler`, `PCA`, `KMeans`, `silhouette_score`)
  14. **시계열 분석 기초:** 정상성 조건과 차분, ADF 단위근 검정(귀무가설 방향 주의), ACF·PACF 절단 패턴을 통한 AR·MA·ARMA·ARIMA 차수 식별 (`statsmodels` `adfuller`, `acf`, `pacf`, `ARIMA`)
  15. **통계적 공정관리(SPC) 및 신뢰성 기초:** 우연원인 vs 이상원인, 계량형($\bar{X}-R$)·계수형($p, np, c, u$) 관리도 선택, 관리한계선(UCL/LCL) vs 규격한계선(USL/LSL), 공정능력지수($C_p, C_{pk}$), 와이블 분포 형상모수와 욕조곡선 (`numpy`/`pandas` 관리한계 및 $C_p, C_{pk}$ 산출)

### 멀티 과목 확장: Java 17+ 학습 트랙 & `CodeSandbox`
- **멀티 과목 전환 구조 (`subject: 'statistics' | 'java'`):**
  - 상단 바 및 위키·퀴즈 화면에 `[전체 / 통계 / Java]` 전환 필터를 제공하여 단원, 퀴즈, 오답노트를 과목별로 분리 탐색/학습
- **실습 미션 & `CodeSandbox` (`src/components/practice/CodeSandbox.tsx`):**
  - 단원 상세 페이지 `[실습 미션]` 탭에서 경량 Java 구문 강조 에디터(`localStorage` 자동 임시 저장), `[코드 점검(Test Check)]`(정규식 기반 핵심 구현 검증), `[컴파일러에서 실제 실행]`(클립보드 복사 + OneCompiler Java 새 탭 연동), `[모범 답안 보기]` 토글 제공
- **Java Track 1 (시드 단원 1 ~ 3단원):**
  1. **Java 기본 타입, 참조와 메모리 구조 (Stack/Heap & String Pool):** Primitive vs Wrapper 캐시(`-128~127`), String 불변성과 String Pool, Pass-by-Value 참조 복사, `StringBuilder`·`BigDecimal`
  2. **객체지향 설계와 Java 17+ 모던 문법 (`record`, `sealed class`, 합성):** 합성(Composition) vs 상속(Inheritance), `record` 얕은 불변성 및 Compact Constructor 방어적 복사(`List.copyOf`), `sealed interface`/`class`와 `permits` 계층 제어
  3. **예외 처리 전략과 리소스 관리 (`Checked/Unchecked`, `try-with-resources`):** `Throwable` 계층, Checked vs Unchecked 선택 기준, `finally` 반환/예외 덮어쓰기 함정, `AutoCloseable` LIFO 해제 및 `getSuppressed()` 억제 예외 보존
- **Java Track 2 (확장 단원 4 ~ 6단원):**
  4. **컬렉션 프레임워크 내부 동작:** `ArrayList` vs `LinkedList`, `HashMap` 해시 충돌·트리화(`TREEIFY_THRESHOLD=8`, `MIN_TREEIFY_CAPACITY=64`), `equals`/`hashCode` 규약과 가변 키 함정, `ConcurrentModificationException`
  5. **제네릭과 타입 소거:** 제네릭 불공변성 vs 배열 공변성, 와일드카드 `PECS`(`? extends` / `? super`), Type Erasure 한계(`new T()`, `instanceof`, 오버로딩 충돌)
  6. **람다, 함수형 인터페이스와 Stream API:** 4대 함수형 인터페이스, `effectively final`, 지연 연산 & Short-circuit, `Optional.orElse` vs `orElseGet`, `toList()` vs `Collectors.toList()`, 병렬 스트림 함정
- **Java Track 3~4 (확장 단원 7 ~ 10단원):**
  7. **멀티스레딩과 동기화 기초:** Thread 생명주기(6상태), `synchronized` 모니터 락, `volatile` 가시성 vs 원자성 한계(`AtomicInteger`), 데드락 4대 조건과 락 순서 통일
  8. **`java.util.concurrent`와 비동기 프로그래밍:** `ExecutorService` 스레드 풀·종료, `ConcurrentHashMap`(CAS + 버킷 락, `null` 불허, `computeIfAbsent`), `CompletableFuture`(`thenApply` vs `thenCompose` vs `thenCombine`, `exceptionally`/`handle`)
  9. **JVM 아키텍처와 가비지 컬렉션:** ClassLoader 위임 모델, Runtime Data Areas(Heap, Metaspace, Stack), GC Reachability, G1GC vs ZGC, 메모리 누수(`static` 컬렉션·`ThreadLocal`, `WeakHashMap`)
  10. **Spring 핵심 원리와 트랜잭션:** IoC/DI(생성자 주입), Bean 스코프(Singleton 무상태성 vs Prototype), AOP 프록시(JDK vs CGLIB) Self-Invocation 한계, `@Transactional` 전파(`REQUIRED` vs `REQUIRES_NEW`)·롤백 규칙·격리 수준

### 후속 기능 확장 범위 (Phase 5 ~ Phase 6)
- **Phase 5: 학습 진도 트래커 & 개인 메모**
  - 단원별 이해도 상태(`미학습` / `복습 필요` / `완료`) 토글 및 홈 대시보드 진도율 시각화
  - 단원별 개인 마크다운 메모 작성·저장(`localStorage` 스키마 v2 마이그레이션 + JSON 백업 통합)
- **Phase 6: Pyodide 기반 브라우저 내 Python 실기 실습실**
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
