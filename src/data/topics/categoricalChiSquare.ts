import type { Topic } from '@/types/content';

export const categoricalChiSquareTopic: Topic = {
  id: 'categorical-chi-square',
  order: 6,
  subject: 'statistics',
  category: 'categorical',
  title: '범주형 자료 분석 (카이제곱 & Fisher 정확검정)',
  titleEn: "Categorical Data Analysis: Chi-Square & Fisher's Exact Test",
  summary:
    '범주형 빈도 데이터에 적용하는 카이제곱 적합도·독립성·동질성 검정의 구분, 기대빈도 5 미만 조건과 Fisher 정확검정, Yates 연속성 보정, 그리고 scipy.stats 함수군과 결과표 해석을 정리합니다.',
  tags: ['카이제곱', '적합도', '독립성', '동질성', '기대빈도', 'Fisher 정확검정', 'Odds Ratio'],
  theory: {
    overview: String.raw`범주형 자료 분석은 연속형 평균 대신 **관측 빈도(Observed Frequency, $O$)**와 귀무가설 하의 **기대 빈도(Expected Frequency, $E$)** 사이의 차이를 검정합니다. 단일 범주 변수의 분포 적합 여부를 보는 적합도 검정과, 두 범주형 변수의 교차분할표($r \times c$)를 분석하는 독립성·동질성 검정으로 나뉘며, 표본이 작아 기대빈도 조건이 깨질 때는 피셔 정확검정(Fisher's exact test)을 사용합니다.`,
    keyPoints: [
      String.raw`**적합도 검정(Goodness-of-Fit):** 1개의 범주형 변수가 특정 이론적 분포나 기대비율($p_1, \dots, p_k$)을 따르는지 검정하며 자유도는 $df = k - 1$입니다(추정 모수 $m$개 존재 시 $k - 1 - m$).`,
      String.raw`**독립성 검정(Test of Independence):** 하나의 표본에서 두 범주형 변수(행·열)를 동시에 측정해 두 변수가 서로 독립인지 검정하며 자유도는 $df = (r - 1)(c - 1)$입니다.`,
      String.raw`**동질성 검정(Test of Homogeneity):** 서로 다른 여러 모집단(행)에서 각각 독립적으로 표본을 추출해 범주(열) 비율 분포가 동일한지 검정합니다. 통계량과 자유도 계산식은 독립성 검정과 동일합니다.`,
      String.raw`**기대빈도 5 미만 조건:** 분할표에서 **기대빈도($E_{ij}$)가 5 미만인 셀이 전체 셀의 20%를 초과**하거나 1 미만인 셀이 있으면 카이제곱 근사가 부정확하므로, $2 \times 2$ 표에서는 **피셔 정확검정(Fisher's exact test)**을 사용합니다.`,
      String.raw`카이제곱 검정통계량 $\chi^2 = \sum (O - E)^2 / E \ge 0$은 항상 음수가 아니므로 대립가설 방향과 무관하게 **우측 단측검정**($P(\chi^2 \ge \chi^2_{\text{obs}})$)으로 $p$-value를 계산합니다.`,
    ],
    formulas: [
      {
        id: 'chi-square-gof',
        label: '카이제곱 검정통계량 (적합도 및 분할표 공통 형태)',
        latex: String.raw`\chi^2 = \sum_{i} \frac{(O_i - E_i)^2}{E_i} \sim \chi^2(df), \qquad df_{\text{GOF}} = k - 1`,
        description:
          '관측빈도 Oᵢ와 귀무가설 하의 기대빈도 Eᵢ = n·pᵢ의 상대적 제곱 편차를 합산합니다. 값이 클수록 귀무가설과 괴리가 큽니다.',
        variables: [
          { symbol: String.raw`O_i`, meaning: '관측빈도 (Observed frequency)' },
          { symbol: String.raw`E_i`, meaning: '기대빈도 (Expected frequency)' },
          { symbol: String.raw`k`, meaning: '범주의 개수' },
        ],
      },
      {
        id: 'chi-square-expected-freq',
        label: '교차분할표 기대빈도 및 자유도 (독립성·동질성)',
        latex: String.raw`E_{ij} = \frac{R_i \cdot C_j}{N}, \qquad df = (r - 1)(c - 1)`,
        description:
          'r행 c열 교차표에서 i행 합계(Rᵢ)와 j열 합계(Cⱼ)의 곱을 전체 합계(N)로 나누어 독립성/동질성 가정 하의 기대빈도를 산출합니다.',
        variables: [
          { symbol: String.raw`R_i, C_j`, meaning: 'i번째 행의 합계, j번째 열의 합계' },
          { symbol: String.raw`N`, meaning: '전체 표본 수 (총 빈도 합)' },
          { symbol: String.raw`r, c`, meaning: '행의 수, 열의 수' },
        ],
      },
      {
        id: 'cramers-v-and-or',
        label: "효과크기 Cramér's V 및 2×2 오즈비 (Odds Ratio)",
        latex: String.raw`V = \sqrt{\frac{\chi^2}{N \cdot \min(r - 1,\, c - 1)}}, \qquad \text{OR} = \frac{a \cdot d}{b \cdot c}`,
        description:
          "카이제곱 통계량은 표본 크기 N에 비례해 커지므로 연관성 강도는 Cramér's V(0~1)로 평가하고, 2×2 표에서는 오즈비(OR=1이면 독립)를 함께 해석합니다.",
      },
    ],
    assumptions: [
      '모든 관측치는 서로 독립이어야 합니다(동일 대상의 전후 범주 변화 비교는 카이제곱이 아니라 McNemar 검정 사용).',
      '분석 대상은 비율(%)이나 평균이 아니라 반드시 원자료 **빈도수(Count)**여야 합니다.',
      '적합도 검정은 각 범주의 기대빈도가 5 이상이어야 하며, 분할표는 기대빈도 < 5인 셀이 전체의 20% 이하(모든 셀 ≥ 1)여야 카이제곱 근사가 유효합니다.',
    ],
    examTraps: [
      {
        id: 'trap-cat-obs-vs-exp',
        title: '기대빈도 5 미만 조건을 관측빈도로 착각하는 함정',
        trap: '분할표에 관측빈도(O)가 3이나 4인 셀이 보이면 무조건 카이제곱 검정을 쓸 수 없고 피셔 정확검정만 써야 한다고 판단합니다.',
        correction:
          '카이제곱 근사 조건은 관측빈도가 아니라 **기대빈도($E_{ij} = R_i C_j / N$)** 기준입니다. 관측빈도가 3이라도 기대빈도가 5 이상이고 기대빈도 5 미만 셀이 전체의 20% 이하라면 카이제곱 검정이 가능합니다.',
      },
      {
        id: 'trap-cat-chisquare-sum',
        title: '`scipy.stats.chisquare`의 `f_exp` 합계 불일치 오류',
        trap: '`stats.chisquare(f_obs=[30, 50, 20], f_exp=[0.3, 0.5, 0.2])`처럼 기대 **비율**을 그대로 넣습니다.',
        correction:
          '`f_exp`에는 비율이 아니라 `np.array([0.3, 0.5, 0.2]) * sum(f_obs)`처럼 **기대 빈도수**를 넣어야 하며, `sum(f_obs)`와 `sum(f_exp)`가 일치하지 않으면 `ValueError`가 발생합니다.',
      },
      {
        id: 'trap-cat-yates-correction',
        title: '`chi2_contingency` 2×2 표 기본 Yates 연속성 보정 함정',
        trap: '2×2 분할표에서 `stats.chi2_contingency(table)` 결과가 손계산 피어슨 $\\chi^2 = \\sum (O-E)^2/E$와 다르면 계산 오류라고 생각합니다.',
        correction:
          '`scipy.stats.chi2_contingency`는 2×2 표(`dof=1`)일 때 기본값 `correction=True`(Yates 연속성 보정: $(|O-E|-0.5)^2/E$)를 적용합니다. 일반 피어슨 값을 원하면 `correction=False`를 지정해야 합니다.',
      },
      {
        id: 'trap-cat-right-tail-causal',
        title: '카이제곱 검정의 양측 착각 및 인과관계 비약',
        trap: '독립성 검정 $p < 0.05$가 나오면 한쪽 변수가 다른 변수의 원인이며, 기각역은 양측 꼬리에 나뉜다고 생각합니다.',
        correction:
          '$\\chi^2$ 통계량은 제곱합으로 항상 $\\ge 0$이므로 기각역이 오른쪽 꼬리에만 있는 **우측 단측검정**이며, 검정 결과는 두 변수 간 **관련성(연관성)**만 알려줄 뿐 인과관계를 증명하지 않습니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-cat-gof-indep',
        leftLabel: '적합도 검정 (`stats.chisquare`)',
        rightLabel: '독립성 검정 (`stats.chi2_contingency`)',
        difference:
          '적합도 검정은 **1개 범주 변수**의 빈도를 사전 지정된 이론 비율과 비교($df = k-1$)하고, 독립성 검정은 **2개 범주 변수**의 교차분할표에서 상호 독립성($df=(r-1)(c-1)$)을 검정합니다.',
        whenToUse:
          '주사위 눈금이나 멘델 유전 비율처럼 1차원 범주 분포 확인에는 `chisquare`를, 성별×선호도 교차표에는 `chi2_contingency`를 사용합니다.',
      },
      {
        id: 'nuance-cat-indep-homog',
        leftLabel: '독립성 검정 (Test of Independence)',
        rightLabel: '동질성 검정 (Test of Homogeneity)',
        difference:
          '수식($\\chi^2$, $df=(r-1)(c-1)$, `chi2_contingency`)은 동일하지만, 독립성은 **단일 표본**을 두 변수로 교차 분류하고, 동질성은 **사전에 구분된 여러 모집단**에서 각각 표본을 뽑아 범주 비율이 같은지 비교합니다.',
        whenToUse:
          '무작위 추출 1,000명의 "연령대 vs 구독여부" 관련성은 독립성 검정으로, "A지역 200명·B지역 200명"의 지지율 비교는 동질성 검정으로 해석합니다.',
      },
      {
        id: 'nuance-cat-chi2-fisher',
        leftLabel: '카이제곱 독립성 검정 (`chi2_contingency`)',
        rightLabel: '피셔 정확검정 (`fisher_exact`)',
        difference:
          '카이제곱 검정은 대표본 $\\chi^2$ 분포 근사에 의존하지만, Fisher 정확검정은 초기하분포를 이용해 소표본에서도 근사 없이 정확한 $p$-value를 계산합니다.',
        whenToUse:
          '2×2 교차표에서 기대빈도 $< 5$인 셀이 하나라도 있거나(2×2에서는 1셀만 있어도 25% > 20%) 전체 표본이 작을 때는 `fisher_exact`를 선택합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'cat-chisquare-gof',
        title: '카이제곱 적합도 검정 (scipy.stats.chisquare)',
        library: 'scipy',
        description: '관측 빈도와 이론 기대 비율에 따른 기대빈도 비교',
        code: `import numpy as np
from scipy import stats

# 예: 고객 유입 채널 120명 관측 빈도 vs 기존 비율(50%, 30%, 20%)
observed = np.array([48, 42, 30])
expected_probs = np.array([0.50, 0.30, 0.20])
expected = expected_probs * observed.sum()  # [60.0, 36.0, 24.0]

chi2_stat, p_val = stats.chisquare(f_obs=observed, f_exp=expected)
print(f"GOF chi2={chi2_stat:.4f}, df={len(observed) - 1}, p-value={p_val:.4f}")`,
        notes: [
          'f_exp를 생략하면 모든 범주의 기대빈도가 동일(균등 분포)하다고 가정합니다.',
          'f_exp에는 비율이 아니라 sum(f_obs)와 합계가 같은 빈도수를 전달해야 합니다.',
        ],
      },
      {
        id: 'cat-contingency-fisher',
        title: '교차분할표 독립성 검정 · 기대빈도 확인 · Fisher 정확검정',
        library: 'scipy',
        description: 'chi2_contingency 반환값 언패킹 및 소표본 2×2 fisher_exact 전환 기준',
        code: `import numpy as np
from scipy import stats

# 1. 충분한 표본의 2×3 교차표 (성별 × 요금제 선호도)
table_large = np.array([[40, 35, 25],
                        [20, 45, 35]])
chi2_stat, p_val, dof, expected = stats.chi2_contingency(table_large)
low_exp_ratio = (expected < 5).sum() / expected.size
print(f"chi2={chi2_stat:.4f}, dof={dof}, p={p_val:.4f}, E<5 비율={low_exp_ratio:.1%}")

# 2. 소표본 2×2 분할표: 기대빈도 < 5 셀이 있으면 Fisher 정확검정 사용
table_small = np.array([[6, 1],
                        [2, 7]])
_, _, _, exp_small = stats.chi2_contingency(table_small)
print("소표본 기대빈도:\\n", np.round(exp_small, 2))

odds_ratio, p_fisher = stats.fisher_exact(table_small, alternative='two-sided')
print(f"Fisher exact: Odds Ratio={odds_ratio:.4f}, p-value={p_fisher:.4f}")`,
        notes: [
          '2×2 분할표에서 일반 피어슨 카이제곱 통계량을 계산하려면 stats.chi2_contingency(table, correction=False)를 지정합니다.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'cat-contingency-table',
        title: '성별 × 요금제 선호도 chi2_contingency 실행 결과 예시 (N = 200)',
        sourceLibrary: 'scipy',
        description: '관측빈도(O)와 함께 반환된 기대빈도(E) 및 독립성 검정 통계량입니다.',
        columns: ['구분 (요금제)', 'Basic (관측/기대)', 'Standard (관측/기대)', 'Premium (관측/기대)', '행 합계'],
        rows: [
          ['남성', '40 (E=30.0)', '35 (E=40.0)', '25 (E=30.0)', 100],
          ['여성', '20 (E=30.0)', '45 (E=40.0)', '35 (E=30.0)', 100],
          ['검정 요약', 'chi2 = 9.5833', 'dof = 2', 'p-value = 0.0083', 'E<5 셀 = 0%'],
        ],
        interpretationPoints: [
          '모든 셀의 기대빈도가 30~40으로 5 이상(E<5 비율 0%)이므로 카이제곱 근사 조건을 완벽히 충족합니다.',
          '자유도 df = (2 - 1)(3 - 1) = 2이며, p-value = 0.0083 < 0.05이므로 성별과 요금제 선호도는 독립이라는 귀무가설을 기각합니다.',
          "효과크기 Cramér's V = √(9.5833 / (200 × 1)) ≈ 0.219로 약-중간 수준의 연관성이 확인됩니다.",
        ],
      },
      {
        id: 'cat-fisher-table',
        title: '소표본 2×2 분할표 기대빈도 및 Fisher 정확검정 결과 예시 (N = 16)',
        sourceLibrary: 'scipy',
        description: '신약/위약 소규모 임상 반응률([[6, 1], [2, 7]])에 대한 검정 결과입니다.',
        columns: ['지표 (Metric)', '값 (Value)', '판단 기준 / 해석'],
        rows: [
          ['최소 기대빈도 (min expected)', 3.50, '기대빈도 < 5 셀이 4개 중 4개(100%) → 카이제곱 부적절'],
          ['Yates chi2 (참고)', 4.0635, 'p = 0.0438 (근사 부정확)'],
          ['Pearson chi2 (correction=False)', 6.3492, 'p = 0.0117 (근사 부정확)'],
          ['Fisher Exact Odds Ratio', 21.0000, '(6 × 7) / (1 × 2) = 21.0 (OR = 1이면 독립)'],
          ['Fisher Exact p-value', 0.0406, 'p < 0.05 → 정확한 유의성 입증'],
        ],
        interpretationPoints: [
          '모든 셀의 기대빈도가 3.5~4.5로 5 미만(100% > 20%)이므로 카이제곱 근사 대신 반드시 Fisher 정확검정 p-value(0.0406)를 보고해야 합니다.',
          'Odds Ratio = 21.0이고 Fisher 정확검정 p = 0.0406 < 0.05이므로 두 범주 간 유의한 관련성이 있습니다.',
        ],
      },
    ],
  },
};
