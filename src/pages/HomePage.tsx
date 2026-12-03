import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Code2,
  Database,
  Sigma,
} from 'lucide-react';
import { CodeBlock } from '@/components/common/CodeBlock';
import { MathBlock, MathText } from '@/components/common/MathBlock';
import { useTheme } from '@/context/ThemeContext';
import { QUIZZES, TOPICS } from '@/data';
import { CURRENT_SCHEMA_VERSION, STORAGE_KEY } from '@/utils/storage';

const NORMAL_PDF_LATEX = String.raw`f(x \mid \mu, \sigma^2) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\!\left(-\frac{(x - \mu)^2}{2\sigma^2}\right)`;

const SAMPLE_PYTHON_CODE = `import numpy as np
from scipy import stats

# 두 독립 집단의 표본 평균 비교 (Welch's t-test)
group_a = np.array([78, 82, 85, 79, 88, 91])
group_b = np.array([71, 74, 70, 76, 73, 75])

t_stat, p_value = stats.ttest_ind(group_a, group_b, equal_var=False)
print(f"t-statistic = {t_stat:.4f}, p-value = {p_value:.4f}")`;

interface SectionCard {
  to: string;
  title: string;
  subtitle: string;
  phase: string;
  icon: typeof BookOpen;
}

const SECTION_CARDS: SectionCard[] = [
  {
    to: '/wiki',
    title: '개념·코드 위키 & 실습 허브',
    subtitle: '통계 이론·Python 실기와 Java 17+ 핵심 패턴·CodeSandbox 실습 미션',
    phase: `${TOPICS.length}개 단원 수록`,
    icon: BookOpen,
  },
  {
    to: '/quiz',
    title: '실전 퀴즈 & 오답노트',
    subtitle: '이론 객관식 및 결과·실행결과 해석 풀이, 과목별 오답노트 & JSON 백업',
    phase: `${QUIZZES.length}문항 · 오답노트`,
    icon: ClipboardCheck,
  },
  {
    to: '/simulator',
    title: '인터랙티브 통계 시뮬레이터',
    subtitle: 'Z·t·χ²·F 분포 기각역/p-value 시각화 및 가설검정 선택 트리',
    phase: '분포 SVG · 검정 트리',
    icon: Activity,
  },
];

export function HomePage() {
  const { theme } = useTheme();

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Stat &amp; Java Certification Study Hub
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
              통계 이론·Python 실기와 Java 17+ 실습을 한곳에서
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              <MathText text="분포 이론($Z, t, \chi^2, F$)·가설검정·회귀분석부터 Java 17+ 메모리 구조·`record`/`sealed`·예외 처리 및 CodeSandbox 코드 실습까지 한 번에 학습하는 정적 학습 허브입니다." />
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
            <Database className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>
              저장소: <code className="font-mono font-semibold">{STORAGE_KEY}</code> (v
              {CURRENT_SCHEMA_VERSION}, {theme === 'dark' ? '다크' : '라이트'} 모드)
            </span>
          </div>
        </div>
      </section>

      <section aria-labelledby="sections-heading" className="space-y-4">
        <h2
          id="sections-heading"
          className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          학습 모듈 바로가기
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SECTION_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-950/70 dark:text-sky-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {card.phase}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-300">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {card.subtitle}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400">
                  <span>이동하기</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="primitives-demo-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="primitives-demo-heading"
            className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100"
          >
            핵심 렌더링 컴포넌트 데모
          </h2>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            PR #1 Core Primitives
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <Sigma className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                <span>MathBlock — KaTeX 수식 렌더링</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                <MathText text="정규분포 $X \sim N(\mu, \sigma^2)$의 확률밀도함수(PDF)와 표준화 변환 $Z = \frac{X - \mu}{\sigma}$ 예시입니다." />
              </p>
              <MathBlock
                label="정규분포 확률밀도함수 (Normal Distribution PDF)"
                latex={NORMAL_PDF_LATEX}
              />
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              잘못된 LaTeX 수식이 입력되더라도 앱 전체가 중단되지 않고 안전하게 폴백 UI를 표시합니다.
            </p>
          </article>

          <article className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <Code2 className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              <span>CodeBlock — Python 문법 하이라이팅 &amp; 복사</span>
            </div>
            <CodeBlock
              title="scipy.stats.ttest_ind 예시"
              language="python"
              code={SAMPLE_PYTHON_CODE}
            />
          </article>
        </div>
      </section>
    </div>
  );
}
