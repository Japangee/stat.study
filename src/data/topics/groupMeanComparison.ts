import type { Topic } from '@/types/content';

export const groupMeanComparisonTopic: Topic = {
  id: 'group-mean-comparison',
  order: 4,
  subject: 'statistics',
  category: 'comparison',
  title: '집단 간 평균 비교 (t-검정 & ANOVA)',
  titleEn: 't-tests & One-way ANOVA',
  summary:
    '단일표본·독립표본(Student/Welch)·대응표본 t-검정의 선택 기준과 등분산 검정(Levene), 그리고 3개 이상 집단 비교를 위한 일원배치 분산분석(ANOVA) 및 사후검정을 정리합니다.',
  tags: ['t-test', 'Welch', '대응표본', 'Levene', 'ANOVA', 'Tukey HSD'],
  theory: {
    overview: String.raw`집단 평균 비교는 비교 대상 집단의 수와 독립성 여부에 따라 검정 방법이 달라집니다. 단일/두 집단은 $t$-검정을 사용하고, 3개 이상 집단을 동시에 비교할 때는 다중비교로 인한 제1종 오류 팽창($1 - (1 - \alpha)^k$)을 방지하기 위해 일원배치 분산분석(One-way ANOVA)의 $F$-검정을 사용합니다.`,
    keyPoints: [
      String.raw`단일표본 $t$-검정은 하나의 표본평균과 기준값 $\mu_0$를 비교하고, 대응표본 $t$-검정은 동일 대상의 사전-사후 차이($d_i = x_{\text{after}, i} - x_{\text{before}, i}$) 평균이 $0$인지 검정합니다.`,
      String.raw`독립표본 $t$-검정에서는 Levene 검정 등으로 등분산성을 확인합니다. 등분산이 성립하면 합동분산(Student's $t$, ` + '`equal_var=True`' + String.raw`), 등분산이 기각되거나 불확실하면 Welch's $t$-검정(` + '`equal_var=False`' + String.raw`)을 사용합니다.`,
      String.raw`일원배치 ANOVA의 귀무가설은 $H_0: \mu_1 = \mu_2 = \dots = \mu_k$이며, 대립가설은 "적어도 한 쌍의 모평균이 다르다"입니다. $F$-통계량은 집단 간 변동($\text{MSB}$)을 집단 내 변동($\text{MSW}$)으로 나눈 비입니다.`,
      String.raw`ANOVA에서 귀무가설을 기각(p < 0.05)한 경우, 어느 집단 쌍에 차이가 있는지 파악하기 위해 Tukey HSD, Bonferroni 등의 사후검정(Post-hoc Test)을 수행해야 합니다.`,
    ],
    formulas: [
      {
        id: 'independent-t-stat',
        label: '독립표본 t-검정 통계량 (Student vs Welch)',
        latex: String.raw`t_{\text{Student}} = \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{\frac{1}{n_1} + \frac{1}{n_2}}}, \qquad t_{\text{Welch}} = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}}`,
        description:
          'Student t-검정은 합동표준편차 s_p와 자유도 n₁ + n₂ - 2를 사용하며, Welch t-검정은 Satterthwaite 근사 자유도를 사용합니다.',
      },
      {
        id: 'one-way-anova-f',
        label: '일원배치 ANOVA F-통계량',
        latex: String.raw`F = \frac{\text{MSB}}{\text{MSW}} = \frac{\text{SSB} / (k - 1)}{\text{SSW} / (N - k)} \sim F(k - 1,\, N - k)`,
        description:
          '총 제곱합(SST)은 집단 간 제곱합(SSB)과 집단 내 오차 제곱합(SSW)으로 분해되며(SST = SSB + SSW), 집단 간 분산이 클수록 F 값이 커집니다.',
        variables: [
          { symbol: String.raw`k`, meaning: '비교 집단(수준)의 수' },
          { symbol: String.raw`N`, meaning: '전체 관측치 수 (Σ nᵢ)' },
          { symbol: String.raw`\text{MSB}, \text{MSW}`, meaning: '집단 간 평균제곱, 집단 내 평균제곱' },
        ],
      },
    ],
    assumptions: [
      '독립성(Independence): 독립표본 t-검정과 일원배치 ANOVA는 집단 간 및 집단 내 관측치가 서로 독립이어야 합니다(반복 측정은 대응표본 t-검정 또는 반복측정 ANOVA 사용).',
      '정규성(Normality): 각 집단이 정규분포를 따라야 하며, 정규성 위배 시 비모수 검정(Mann-Whitney U, Wilcoxon signed-rank, Kruskal-Wallis)을 대안으로 사용합니다.',
      '등분산성(Homoscedasticity): ANOVA에서 등분산성(Levene p > 0.05)이 깨지면 Welch ANOVA(`pingouin.welch_anova` 또는 `statsmodels` One-way Welch)를 고려해야 합니다.',
    ],
    examTraps: [
      {
        id: 'trap-comp-equal-var-default',
        title: '`ttest_ind` 기본값 `equal_var=True` 함정',
        trap: 'Levene 검정에서 $p < 0.05$로 등분산성이 기각되었는데도 `stats.ttest_ind(a, b)`를 옵션 없이 그대로 실행합니다.',
        correction:
          '`scipy.stats.ttest_ind`의 기본값은 `equal_var=True`(Student t)입니다. 이분산이거나 불확실할 때는 반드시 `equal_var=False`(Welch t)를 명시해야 합니다.',
      },
      {
        id: 'trap-comp-paired-as-ind',
        title: '대응표본 자료에 독립표본 t-검정 오용',
        trap: '동일 학생의 사전·사후 점수를 두 별개 집단처럼 `ttest_ind`로 비교합니다.',
        correction:
          '동일 대상의 반복 측정은 양의 상관관계를 가지므로 독립성 가정을 위반합니다. 반드시 `ttest_rel(after, before)` 또는 `ttest_1samp(after - before, 0)`을 사용해야 합니다.',
      },
      {
        id: 'trap-comp-anova-all-diff',
        title: 'ANOVA 기각 후 "모든 집단이 서로 다르다" 단정',
        trap: '일원배치 ANOVA에서 $p = 0.002 < 0.05$가 나오면 A, B, C 세 집단 평균이 모두 서로 다르다고 결론 내립니다.',
        correction:
          'ANOVA의 대립가설은 "**적어도 한 쌍**의 모평균이 다르다"입니다. 정확히 어떤 쌍이 다른지는 Tukey HSD 등 **사후검정**을 통해서만 판정할 수 있습니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-comp-student-welch',
        leftLabel: 'Student t-검정 (`equal_var=True`)',
        rightLabel: "Welch's t-검정 (`equal_var=False`)",
        difference:
          'Student t는 합동분산($s_p^2$)과 정수 자유도 $n_1 + n_2 - 2$를 사용하지만, Welch t는 각 집단 분산을 그대로 쓰고 Satterthwaite 근사 소수 자유도를 사용합니다.',
        whenToUse:
          'Levene 검정 $p \\ge 0.05$이면 Student t를 쓸 수 있으나, 표본 크기가 다르고 등분산이 불확실할 때는 Welch t가 제1종 오류를 더 잘 통제합니다.',
      },
      {
        id: 'nuance-comp-ind-paired',
        leftLabel: '독립표본 t-검정 (`ttest_ind`)',
        rightLabel: '대응표본 t-검정 (`ttest_rel`)',
        difference:
          '독립표본은 서로 다른 두 집단 평균의 차이를 보고, 대응표본은 짝지어진 쌍의 차이 $d_i$가 $0$인지 단일표본 t-검정과 동일하게 검정($df = n_{\\text{pairs}} - 1$)합니다.',
        whenToUse:
          'A/B 테스트처럼 무작위 배정된 다른 그룹은 `ttest_ind`, 동일 대상 전·후 측정이나 매칭 쌍은 `ttest_rel`을 선택합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'comp-scipy-ttests',
        title: '단일·독립(Levene + Welch)·대응표본 t-검정',
        library: 'scipy',
        description: '세 가지 t-검정 유형과 등분산 검정 표준 코드 템플릿',
        code: `from scipy import stats

# 1. 단일표본 t-검정 (H0: mu = 75)
sample = [78, 81, 74, 79, 83, 77, 80, 76]
t1, p1 = stats.ttest_1samp(sample, popmean=75)

# 2. 독립표본: Levene 등분산 검정 후 t-검정 선택
grp_a = [82, 85, 79, 88, 90, 84]
grp_b = [73, 75, 71, 76, 74, 72]
lev_stat, lev_p = stats.levene(grp_a, grp_b)
equal_var = lev_p >= 0.05
t_ind, p_ind = stats.ttest_ind(grp_a, grp_b, equal_var=equal_var)

# 3. 대응표본 t-검정 (사전 vs 사후)
before = [65, 70, 68, 72, 66]
after  = [71, 74, 73, 75, 70]
t_rel, p_rel = stats.ttest_rel(after, before)

print(f"1-sample: t={t1:.3f}, p={p1:.4f}")
print(f"Levene p={lev_p:.4f} -> Indep t={t_ind:.3f}, p={p_ind:.4f}")
print(f"Paired  : t={t_rel:.3f}, p={p_rel:.4f}")`,
        notes: [
          '대응표본 t-검정에서 stats.ttest_rel(after, before)와 stats.ttest_1samp(after - before, 0)은 동일한 결과를 반환합니다.',
        ],
      },
      {
        id: 'comp-anova-tukey',
        title: '일원배치 ANOVA 분산분석표 및 Tukey HSD 사후검정',
        library: 'statsmodels',
        description: 'scipy.stats.f_oneway 및 statsmodels ANOVA 테이블 + Tukey 사후검정',
        code: `import pandas as pd
from scipy import stats
from statsmodels.formula.api import ols
from statsmodels.stats.anova import anova_lm
from statsmodels.stats.multicomp import pairwise_tukeyhsd

df = pd.DataFrame({
    'score': [72, 74, 71, 75, 81, 84, 80, 83, 89, 91, 87, 92],
    'method': ['A']*4 + ['B']*4 + ['C']*4,
})

# 방법 1: scipy 간단 F-검정
f_stat, p_val = stats.f_oneway(
    df[df['method'] == 'A']['score'],
    df[df['method'] == 'B']['score'],
    df[df['method'] == 'C']['score'],
)
print(f"f_oneway: F={f_stat:.4f}, p={p_val:.6f}")

# 방법 2: statsmodels ANOVA 분산분석표 & Tukey HSD
model = ols('score ~ C(method)', data=df).fit()
print(anova_lm(model, typ=2))

tukey = pairwise_tukeyhsd(endog=df['score'], groups=df['method'], alpha=0.05)
print(tukey)`,
      },
    ],
    resultTables: [
      {
        id: 'comp-anova-table',
        title: 'statsmodels anova_lm() 일원배치 분산분석표 예시',
        sourceLibrary: 'statsmodels',
        description: '교육 방법 3개 집단(A, B, C, 각 n=4)의 시험 점수 비교 분산분석표입니다.',
        columns: ['요인 (Source)', 'sum_sq (SS)', 'df', 'F', 'PR(>F)'],
        rows: [
          ['C(method)', 578.0000, 2.0, 74.3143, 0.000003],
          ['Residual', 35.0000, 9.0, '-', '-'],
        ],
        interpretationPoints: [
          'SSB = 578.0 (df = k - 1 = 2), SSW = 35.0 (df = N - k = 9)이며, MSB = 578/2 = 289.0, MSW = 35/9 ≈ 3.889입니다.',
          'F = 289.0 / 3.889 = 74.3143이고 PR(>F) = 3e-6 < 0.05이므로 적어도 한 교육 방법의 평균 점수가 유의하게 다릅니다.',
          '결정계수 형태의 효과크기 η²(Eta-squared) = SSB / (SSB + SSW) = 578 / 613 ≈ 0.943으로 매우 큰 효과를 보입니다.',
        ],
      },
    ],
  },
};
