import type { Topic } from '@/types/content';

export const anovaAdvancedPosthocTopic: Topic = {
  id: 'anova-advanced-posthoc',
  order: 8,
  subject: 'statistics',
  category: 'comparison',
  title: '분산분석(ANOVA) 심화 및 사후검정',
  titleEn: 'Two-way ANOVA, Interaction Effects & Post-hoc Multiple Comparisons',
  summary:
    '두 요인의 주효과와 교호작용(Interaction)을 동시에 검정하는 이원배치 분산분석(Two-way ANOVA), 불균형 설계의 Type II/III SS, 다중비교 시 1종 오류 팽창(FWER), 그리고 Tukey HSD · Bonferroni 사후검정과 statsmodels 결과표 해석을 다룹니다.',
  tags: ['Two-way ANOVA', '교호작용', '주효과', '다중비교', 'FWER', 'Tukey HSD', 'Bonferroni'],
  theory: {
    overview: String.raw`현실의 실험과 데이터 분석에서는 단일 요인이 아니라 **두 개 이상의 범주형 요인(Factor A, Factor B)**이 종속변수에 미치는 영향을 함께 분석해야 하는 경우가 많습니다. 이원배치 분산분석(Two-way ANOVA)은 각 요인의 독립적 평균 차이인 **주효과(Main Effect)**뿐만 아니라 한 요인의 효과가 다른 요인의 수준에 따라 달라지는 **교호작용 효과(Interaction Effect)**까지 분해해 검정하며, 유의한 차이가 발견되면 전체 제1종 오류율(FWER)을 통제하는 **사후검정(Post-hoc Test)**으로 구체적인 쌍별 차이를 규명합니다.`,
    keyPoints: [
      String.raw`**이원배치 ANOVA의 3가지 가설:** 요인 A 주효과($H_0$: A 수준 간 평균 동일), 요인 B 주효과($H_0$: B 수준 간 평균 동일), 교호작용 $A \times B$ ($H_0$: A의 효과는 B의 수준과 무관하게 일정).`,
      String.raw`**교호작용 우선 해석 원칙:** 교호작용($A \times B$)이 통계적으로 유의($p < 0.05$)하면 교호작용 그래프에서 선이 교차하거나 기울기가 크게 달라지며, 이때는 주효과만 단독으로 일반화해 해석하면 안 되고 **수준별 단순주효과(Simple Main Effects)**를 확인해야 합니다.`,
      String.raw`**다중비교 문제 (Multiple Comparison):** $k$개 집단을 쌍별로 $c = \binom{k}{2}$회 개별 $t$-검정하면 전체 제1종 오류율($\text{FWER} = 1 - (1 - \alpha)^c$)이 급격히 팽창합니다(예: $k=5, c=10$이면 $\text{FWER} \approx 0.401$).`,
      String.raw`**사후검정 선택 기준:** **Tukey HSD**는 모든 쌍별 비교에서 FWER을 정확히 $\alpha$로 통제하면서 검정력이 우수하고, **Bonferroni 보정**($\alpha / c$)은 매우 직관적이고 범용적이지만 비교 수 $c$가 커지면 지나치게 보수적이어서 제2종 오류($\beta$)가 커집니다.`,
    ],
    formulas: [
      {
        id: 'two-way-anova-ss',
        label: '이원배치 ANOVA 총 변동 분해 및 교호작용 자유도',
        latex: String.raw`\text{SST} = \text{SS}_A + \text{SS}_B + \text{SS}_{A\times B} + \text{SSE}, \qquad df_{A\times B} = (a - 1)(b - 1)`,
        description:
          '총 제곱합(SST)은 요인 A, 요인 B, 교호작용(A×B), 오차(Residual) 제곱합으로 분해됩니다. 각 셀 표본 크기가 동일한 균형 설계에서 df_A = a-1, df_B = b-1, df_E = N - ab입니다.',
        variables: [
          { symbol: String.raw`a, b`, meaning: '요인 A, 요인 B의 수준(범주) 개수' },
          { symbol: String.raw`N`, meaning: '전체 관측치 수' },
          { symbol: String.raw`\text{SS}_{A\times B}`, meaning: '교호작용 제곱합 (Interaction SS)' },
        ],
      },
      {
        id: 'fwer-bonferroni',
        label: '다중비교 전체 제1종 오류율(FWER) 및 Bonferroni 보정',
        latex: String.raw`\text{FWER} = 1 - (1 - \alpha)^c, \qquad \alpha_{\text{Bonf}} = \frac{\alpha}{c} \quad \left(c = \binom{k}{2} = \frac{k(k-1)}{2}\right)`,
        description:
          '개별 비교마다 유의수준을 α/c로 낮추거나(동치로 p_adj = min(1, p · c)) FWER이 α 이하가 되도록 통제합니다.',
      },
      {
        id: 'partial-eta-squared',
        label: '다요인 분산분석 효과크기 — 부분 에타제곱 (Partial η²)',
        latex: String.raw`\eta_p^2 = \frac{\text{SS}_{\text{effect}}}{\text{SS}_{\text{effect}} + \text{SSE}}`,
        description:
          '다른 요인의 변동을 제외한 상태에서 특정 요인(또는 교호작용)이 오차 대비 설명하는 분산 비율입니다(0.01 작은 효과, 0.06 중간, 0.14 큰 효과 기준).',
      },
    ],
    assumptions: [
      '독립성·정규성·등분산성: 각 요인 조합(셀) 내 잔차들이 정규분포를 따르고 모든 셀의 분산이 동일해야 합니다.',
      '반복이 없는 이원배치(셀당 관측치 n=1)에서는 오차 자유도가 0이 되므로 교호작용 항을 추정할 수 없습니다(교호작용을 오차로 가정하는 가법 모형 `y ~ C(A) + C(B)`만 가능).',
      '등분산성이 위배된 일원/다집단 사후검정에는 Tukey HSD 대신 **Games-Howell** 사후검정을, 비모수 Kruskal-Wallis 후에는 **Dunn’s test**를 사용합니다.',
    ],
    examTraps: [
      {
        id: 'trap-anova2-interaction-main',
        title: '교호작용 유의 시 주효과 단독 해석 함정',
        trap: '이원배치 결과표에서 교호작용 `C(A):C(B)`의 $p = 0.004 < 0.05$인데도, 주효과 `C(A)`의 $p = 0.62$만 보고 "요인 A는 결과에 전혀 영향이 없다"고 단정합니다.',
        correction:
          '교호작용이 유의하면 B의 한 수준에서는 A가 점수를 높이고 다른 수준에서는 낮추어 평균이 상쇄될 수 있습니다. 교호작용이 유의할 때는 반드시 **수준별 단순주효과(교호작용 그래프)**로 해석해야 합니다.',
      },
      {
        id: 'trap-anova2-formula-typ',
        title: '`ols` 교호작용 기호(`+` vs `*`) 및 `anova_lm(typ=1)` 순서 의존 함정',
        trap: "`ols('y ~ C(A) + C(B)', data)`로 적합하고 `anova_lm(model)`을 기본 옵션으로 실행하면 교호작용과 불균형 설계가 자동 보정된다고 생각합니다.",
        correction:
          '`+`는 주효과만 포함하므로 교호작용을 보려면 반드시 `C(A) * C(B)`(또는 `+ C(A):C(B)`)를 써야 합니다. 또한 `anova_lm` 기본값 `typ=1`은 변수 순서에 따라 SS가 달라지므로 불균형 설계에서는 `typ=2`(교호작용 없을 때) 또는 `typ=3`(교호작용 유의 시)을 명시해야 합니다.',
      },
      {
        id: 'trap-anova2-tukey-sign-ci',
        title: 'Tukey HSD `meandiff` 방향 및 신뢰구간 해석 함정',
        trap: '`pairwise_tukeyhsd` 표에서 `meandiff`를 `group1 - group2`로 착각하거나, 신뢰구간 `[lower, upper]`에 `0`이 포함되었는데도 차이가 유의하다고 봅니다.',
        correction:
          '`statsmodels`의 `pairwise_tukeyhsd`는 `meandiff = group2 - group1`으로 계산되며, `[lower, upper]`에 `0`이 포함되면 `reject = False`(유의한 차이 없음), `0`을 포함하지 않으면 `p-adj < alpha` 및 `reject = True`입니다.',
      },
      {
        id: 'trap-anova2-bonferroni-power',
        title: 'Bonferroni 보정의 과도한 보수성(제2종 오류 증가) 간과',
        trap: '비교할 집단 쌍이 $c = 28$개($k=8$)일 때도 Bonferroni 보정이 항상 가장 검정력이 높고 최선이라고 생각합니다.',
        correction:
          'Bonferroni는 $\\alpha / 28 \\approx 0.0018$로 기준을 지나치게 엄격하게 낮춰 실제 차이가 있어도 기각하지 못하는 **제2종 오류($\\beta$)**가 크게 늘어납니다. 모든 쌍별 비교에는 보통 Tukey HSD가 더 높은 검정력을 제공합니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-anova2-main-inter',
        leftLabel: '주효과 (Main Effect)',
        rightLabel: '교호작용 효과 (Interaction Effect)',
        difference:
          '주효과는 다른 요인의 모든 수준을 평균 내었을 때 한 요인 자체의 평균 차이이고, 교호작용은 한 요인의 효과가 다른 요인의 수준에 따라 **달라지는 정도**(비평행성)입니다.',
        whenToUse:
          '먼저 교호작용 $p$-value를 확인해 $p \\ge 0.05$(평행)이면 주효과를 직접 해석하고, $p < 0.05$(비평행/교차)이면 주효과 일반화를 멈추고 조건부 단순주효과를 분석합니다.',
      },
      {
        id: 'nuance-anova2-tukey-bonf',
        leftLabel: 'Tukey HSD (`pairwise_tukeyhsd`)',
        rightLabel: 'Bonferroni 보정 (`multipletests`)',
        difference:
          'Tukey HSD는 스튜던트화된 범위(Studentized Range) 분포를 이용해 모든 쌍별 비교의 FWER을 정확히 통제하고, Bonferroni는 임의의 $p$-value 목록에 비교 횟수 $c$를 곱해($\\min(1, p \\cdot c)$) 상한을 통제합니다.',
        whenToUse:
          'ANOVA 후 모든 집단 쌍 비교는 Tukey HSD가 표준이며, 사전에 선택한 소수의 특정 쌍 비교나 비모수/상관 다중검정 $p$-value 보정에는 Bonferroni(또는 Holm)를 씁니다.',
      },
      {
        id: 'nuance-anova2-typ123',
        leftLabel: '`anova_lm(model, typ=1)` (순차 SS)',
        rightLabel: '`typ=2` / `typ=3` (부분·주변 SS)',
        difference:
          '`typ=1`은 식에 먼저 적힌 변수부터 순차적으로 변동을 할당하므로 불균형 설계에서 변수 순서가 바뀌면 $F$와 $p$-value가 변하지만, `typ=2`와 `typ=3`은 변수 순서에 무관합니다.',
        whenToUse:
          '균형 설계(셀 표본수 동일)는 셋 모두 같으나, 불균형 설계에서는 교호작용이 비유의할 때 `typ=2`, 교호작용이 유의할 때 `typ=3`(직교 대조 코딩 권장)을 사용합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'anova2-statsmodels-twoway',
        title: '이원배치 분산분석 (Two-way ANOVA) 및 부분 에타제곱(η_p²) 계산',
        library: 'statsmodels',
        description: '교호작용(*) 포함 OLS 적합 및 anova_lm(typ=2) 결과표 산출',
        code: `import pandas as pd
from statsmodels.formula.api import ols
from statsmodels.stats.anova import anova_lm

df = pd.DataFrame({
    'method': ['Online']*6 + ['Offline']*6 + ['Online']*6 + ['Offline']*6,
    'level':  ['Basic']*12 + ['Advanced']*12,
    'score':  [72, 74, 71, 73, 75, 73,  78, 80, 77, 79, 81, 79,
               88, 90, 89, 87, 91, 89,  76, 78, 75, 77, 79, 77],
})

# 주의: '*' 기호가 주효과 + 교호작용 C(method):C(level)을 모두 포함
model = ols('score ~ C(method) * C(level)', data=df).fit()
anova_tbl = anova_lm(model, typ=2)

# 부분 에타제곱 (Partial eta-squared) 추가
ss_err = anova_tbl.loc['Residual', 'sum_sq']
anova_tbl['eta_p2'] = anova_tbl['sum_sq'] / (anova_tbl['sum_sq'] + ss_err)
print(anova_tbl)`,
        notes: [
          '교호작용이 유의하고 셀 표본 크기가 불균형할 때는 C(..., Sum) 직교 코딩과 함께 typ=3을 사용할 수 있습니다.',
        ],
      },
      {
        id: 'anova2-posthoc-tukey-bonf',
        title: '다중비교 사후검정: Tukey HSD & Bonferroni p-value 보정',
        library: 'statsmodels',
        description: 'pairwise_tukeyhsd 및 statsmodels.stats.multitest.multipletests 비교',
        code: `from scipy import stats
from statsmodels.stats.multicomp import pairwise_tukeyhsd
from statsmodels.stats.multitest import multipletests

# 1. Tukey HSD 사후검정 (예: 4개 조합 또는 집단 비교)
df['group'] = df['method'] + '_' + df['level']
tukey = pairwise_tukeyhsd(endog=df['score'], groups=df['group'], alpha=0.05)
print(tukey.summary())

# 2. Bonferroni 보정 (직접 쌍별 t-test p-value 보정 예시)
raw_pvals = [0.0012, 0.0180, 0.0420, 0.3100]  # c = 4개 비교
reject, p_bonf, _, alpha_bonf = multipletests(raw_pvals, alpha=0.05, method='bonferroni')
print("Bonferroni alpha_adj:", alpha_bonf)
print("Adjusted p-values  :", p_bonf)
print("Reject H0          :", reject)`,
      },
    ],
    resultTables: [
      {
        id: 'anova2-lm-table',
        title: 'statsmodels anova_lm(typ=2) 이원배치 분산분석표 예시 (N = 24)',
        sourceLibrary: 'statsmodels',
        description: '학습방식(Online/Offline) × 수준(Basic/Advanced)에 따른 시험 점수 이원배치 ANOVA 결과입니다.',
        columns: ['Source', 'sum_sq', 'df', 'F', 'PR(>F)', 'Partial η²'],
        rows: [
          ['C(method)', 54.000, 1.0, 27.000, '4.39e-05', 0.574],
          ['C(level)', 294.000, 1.0, 147.000, '1.13e-10', 0.880],
          ['C(method):C(level)', 486.000, 1.0, 243.000, '1.18e-12', 0.924],
          ['Residual', 40.000, 20.0, '-', '-', '-'],
        ],
        interpretationPoints: [
          '교호작용 C(method):C(level)의 F = 243.000, PR(>F) = 1.18e-12 < 0.05로 매우 유의하며 부분 에타제곱(0.924)이 가장 큽니다.',
          '교호작용이 유의하므로 "Online이 항상 더 좋다"고 주효과만 일반화할 수 없으며, Basic에서는 Offline이 높고 Advanced에서는 Online이 높은 크로스오버(Crossover) 패턴을 단순주효과로 확인해야 합니다.',
          '자유도 검증: df_method = 2-1 = 1, df_level = 2-1 = 1, df_inter = 1×1 = 1, df_Residual = 24 - 4 = 20, MSW = 40/20 = 2.00입니다.',
        ],
      },
      {
        id: 'anova2-tukey-table',
        title: 'pairwise_tukeyhsd() 사후검정 결과표 예시 (α = 0.05)',
        sourceLibrary: 'statsmodels',
        description: '3개 광고 전략(A, B, C)의 일원배치 ANOVA 유의 후 Tukey HSD 쌍별 비교 출력입니다.',
        columns: ['group1', 'group2', 'meandiff', 'p-adj', 'lower', 'upper', 'reject'],
        rows: [
          ['A', 'B', 6.50, 0.0042, 1.98, 11.02, 'True'],
          ['A', 'C', 8.20, 0.0005, 3.68, 12.72, 'True'],
          ['B', 'C', 1.70, 0.6120, -2.82, 6.22, 'False'],
        ],
        interpretationPoints: [
          'meandiff는 (group2 - group1)이므로 A vs B의 +6.50은 B 평균이 A보다 6.50 높다는 뜻입니다.',
          'A-B(p-adj=0.0042)와 A-C(p-adj=0.0005)는 p-adj < 0.05이고 95% 동시 신뢰구간에 0이 포함되지 않아 reject=True(유의한 차이)입니다.',
          'B-C는 p-adj = 0.6120 ≥ 0.05이고 신뢰구간 [-2.82, 6.22]에 0이 포함되어 reject=False(차이 없음)입니다.',
        ],
      },
    ],
  },
};
