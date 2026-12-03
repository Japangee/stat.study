import type { Topic } from '@/types/content';

export const conditionalProbabilityBayesTopic: Topic = {
  id: 'conditional-probability-bayes',
  order: 12,
  subject: 'statistics',
  category: 'probability',
  title: '조건부 확률과 베이즈 정리',
  titleEn: "Conditional Probability, Independence & Bayes' Theorem",
  summary:
    '조건부 확률과 곱셈법칙, 독립사건 vs 배반사건 구분, 전확률 공식, 베이즈 업데이트(사전확률·우도·사후확률), 진단검사의 민감도·특이도·양성예측도(유병률 효과), 그리고 pandas.crosstab 활용법을 다룹니다.',
  tags: ['조건부 확률', '독립 vs 배반', '전확률 공식', '베이즈 정리', '양성예측도', '기저율 오류', 'crosstab'],
  theory: {
    overview: String.raw`조건부 확률은 새로운 정보($B$)가 주어졌을 때 관심 사건($A$)의 확률이 어떻게 갱신되는지를 다룹니다. **전확률 공식(Law of Total Probability)**과 **베이즈 정리(Bayes' Theorem)**는 결과(데이터·양성 판정)로부터 원인(가설·실제 질병)의 확률을 역추론하는 핵심 도구이며, 특히 유병률이 낮은 환경에서의 **양성예측도(PPV)** 해석은 통계 시험의 단골 주제입니다.`,
    keyPoints: [
      String.raw`**조건부 확률과 곱셈 법칙:** $P(B) > 0$일 때 $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$이며, 일반적으로 역조건부 확률 $P(A \mid B)$와 $P(B \mid A)$는 다릅니다.`,
      String.raw`**독립사건 vs 배반사건:** 독립은 $P(A \cap B) = P(A)P(B)$ (정보 무관), 배반은 $A \cap B = \emptyset \implies P(A \cap B) = 0$ (동시 발생 불가)입니다. 따라서 **$P(A) > 0, P(B) > 0$인 두 사건이 배반이면 반드시 종속(독립 아님)**입니다.`,
      String.raw`**베이즈 업데이트 구조:** 사후확률 $P(H \mid D) \propto P(D \mid H) \cdot P(H)$로, 기존 믿음인 **사전확률(Prior)**에 관측된 **우도(Likelihood)**를 곱해 정규화한 **사후확률(Posterior)**을 얻으며, 연속 관측 시 이전 사후확률이 다음 단계의 사전확률이 됩니다.`,
      String.raw`**진단검사 및 유병률(기저율) 효과:** 민감도 $P(+ \mid D)$와 특이도 $P(- \mid D^c)$가 아무리 높아도 질병의 **유병률(사전확률) $P(D)$가 매우 낮으면** 정상인 다수에서 나오는 위양성(FP) 비중이 커져 **양성예측도 $\text{PPV} = P(D \mid +)$가 급격히 낮아집니다.**`,
    ],
    formulas: [
      {
        id: 'cond-prob-independence',
        label: '조건부 확률 및 독립사건 조건',
        latex: String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad A \perp B \iff P(A \cap B) = P(A)P(B) \iff P(A \mid B) = P(A)`,
        description:
          '사건 B가 발생했을 때 표본공간이 B로 축소되며, 두 사건이 독립일 때만 조건부 확률 P(A|B)가 주변확률 P(A)와 일치합니다.',
      },
      {
        id: 'total-prob-bayes',
        label: '전확률 공식 및 베이즈 정리 (Bayes Updating)',
        latex: String.raw`P(B_i \mid A) = \frac{P(A \mid B_i)\,P(B_i)}{P(A)} = \frac{P(A \mid B_i)\,P(B_i)}{\sum_{j=1}^{k} P(A \mid B_j)\,P(B_j)}`,
        description:
          '상호 배반이고 전체를 분할하는 원인들 {B₁, ..., Bₖ}에 대해, 결과 A가 관측되었을 때 각 원인 Bᵢ의 사후확률을 역산합니다.',
        variables: [
          { symbol: String.raw`P(B_i)`, meaning: '사전확률 (Prior)' },
          { symbol: String.raw`P(A \mid B_i)`, meaning: '우도 (Likelihood)' },
          { symbol: String.raw`P(B_i \mid A)`, meaning: '사후확률 (Posterior)' },
        ],
      },
      {
        id: 'diagnostic-ppv',
        label: '진단검사 양성예측도(PPV)와 민감도·특이도·유병률',
        latex: String.raw`\text{PPV} = P(D \mid +) = \frac{\text{Sens} \cdot P(D)}{\text{Sens} \cdot P(D) + (1 - \text{Spec}) \cdot (1 - P(D))}`,
        description:
          'Sens = P(+|D)는 민감도(진양성률), Spec = P(-|Dᶜ)는 특이도(진음성률), 1 - Spec = P(+|Dᶜ)는 위양성률(FPR)이며 P(D)는 유병률(기저율)입니다.',
      },
    ],
    assumptions: [
      '전확률 공식과 베이즈 정리를 적용할 때 분할 사건들 {B₁, ..., Bₖ}은 서로 배반(Bᵢ ∩ Bⱼ = ∅)이고 합집합이 전체 표본공간(∑ P(Bᵢ) = 1)을 이루어야 합니다.',
      '동일 검사 2회 연속 시행을 베이즈 순차 업데이트로 결합할 때는 조건부 독립(질병 상태가 주어졌을 때 1차·2차 검사 오차가 독립) 가정이 전제됩니다.',
      'pandas.crosstab에서 normalize="index"는 각 행 합계를 1로, normalize="columns"는 각 열 합계를 1로, normalize="all"은 전체 총합을 1로 정규화합니다.',
    ],
    examTraps: [
      {
        id: 'trap-bayes-independent-disjoint',
        title: '배반사건과 독립사건을 동일시하는 함정',
        trap: '두 사건 $A, B$가 서로 겹치지 않는 배반사건($A \\cap B = \\emptyset$)이면 서로 간섭하지 않으므로 독립사건이라고 생각합니다.',
        correction:
          '$P(A) > 0, P(B) > 0$일 때 배반이면 $P(A \\cap B) = 0 \\ne P(A)P(B) > 0$입니다. $A$가 일어나면 $B$가 절대 일어나지 못하므로 배반사건은 오히려 가장 극단적인 **종속(Dependent)** 관계입니다.',
      },
      {
        id: 'trap-bayes-inverse-cond',
        title: '역조건부 확률 혼동 ($P(+ \\mid D)$ vs $P(D \\mid +)$)',
        trap: '민감도가 95%($P(+ \\mid D) = 0.95$)인 검사에서 양성이 나왔으니 실제 환자일 확률($P(D \\mid +)$)도 95%라고 해석합니다.',
        correction:
          '민감도 $P(+ \\mid D)$는 질병이 있을 때 양성이 나올 확률이고, 환자가 궁금해하는 양성예측도(PPV)는 양성이 나왔을 때 실제 환자일 확률 $P(D \\mid +)$입니다. 두 값은 유병률과 특이도에 따라 크게 달라집니다.',
      },
      {
        id: 'trap-bayes-base-rate',
        title: '기저율 무시 오류 (Base Rate Fallacy)',
        trap: '유병률 $0.5\\%$인 희귀 질환 검사에서 민감도·특이도가 모두 $95\\%$일 때 양성 판정자의 대부분이 실제 환자라고 판단합니다.',
        correction:
          '전체 $1,000$명 중 환자는 $5$명(진양성 $4.75$명), 정상인은 $995$명(위양성 $995 \\times 0.05 = 49.75$명)입니다. 따라서 실제 양성예측도는 $4.75 / (4.75 + 49.75) \\approx 8.72\\%$에 불과합니다.',
      },
      {
        id: 'trap-bayes-crosstab-axis',
        title: '`pd.crosstab`의 `normalize` 축(`index` vs `columns`) 혼동',
        trap: '`pd.crosstab(row, col, normalize="index")`의 값을 보고 "열(col)이 주어졌을 때 행(row)의 조건부 확률 $P(\\text{row} \\mid \\text{col})$"이라고 읽습니다.',
        correction:
          '`normalize="index"`는 **각 행의 합이 1**이 되도록 행으로 나누므로 **$P(\\text{col} \\mid \\text{row})$**를 의미하고, `normalize="columns"`가 열의 합을 1로 만들어 $P(\\text{row} \\mid \\text{col})$를 의미합니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-bayes-indep-disjoint',
        leftLabel: '독립사건 ($P(A \\cap B) = P(A)P(B)$)',
        rightLabel: '배반사건 ($A \\cap B = \\emptyset, P(A \\cap B) = 0$)',
        difference:
          '독립은 사건 발생 여부가 서로 확률에 영향을 주지 않는 확률적 개념이고, 배반은 표본공간에서 교집합이 공집합이라 동시에 일어날 수 없는 집합적 개념입니다.',
        whenToUse:
          '동전 2번 던지기의 앞면 사건들은 독립이지만 동시에 일어날 수 있어 배반이 아니며, 주사위 1번 던지기에서 짝수와 홀수는 배반이지만 독립이 아닙니다.',
      },
      {
        id: 'nuance-bayes-sens-ppv',
        leftLabel: '민감도 $P(+ \\mid D)$ · 특이도 $P(- \\mid D^c)$',
        rightLabel: '양성예측도 $\\text{PPV}=P(D \\mid +)$ · 음성예측도 $\\text{NPV}$',
        difference:
          '민감도와 특이도는 진단 키트 자체의 고유 성능으로 **유병률에 영향을 받지 않지만**, 양성예측도와 음성예측도는 **대상 집단의 유병률(사전확률)**에 따라 극적으로 변합니다.',
        whenToUse:
          '진단 장비 성능 평가는 민감도·특이도로, 실제 양성/음성 판정을 받은 환자의 사후 질병 확률 판단은 PPV·NPV로 수행합니다.',
      },
      {
        id: 'nuance-bayes-crosstab-norm',
        leftLabel: '`normalize="index"` / `"columns"`',
        rightLabel: '`normalize="all"`',
        difference:
          '`"index"`와 `"columns"`는 특정 행 또는 열을 조건부로 고정한 **조건부 확률**을 반환하고, `"all"`은 전체 표본 수 $N$으로 나눈 **결합확률** $P(A \\cap B)$를 반환합니다.',
        whenToUse:
          '조건부 확률 $P(Y \\mid X)$ 표가 필요하면 행/열 축에 맞춰 `index` 또는 `columns`를, 결합분포와 주변확률(`margins=True`)이 필요하면 `all`을 사용합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'bayes-pandas-crosstab',
        title: 'pandas.crosstab을 이용한 결합확률 및 조건부 확률 계산',
        library: 'pandas',
        description: 'normalize="all", "index", "columns" 축별 조건부 확률 산출',
        code: `import pandas as pd

# df: channel('Search', 'Social'), converted(0, 1)
# 1. 빈도 교차표 (margins=True로 주변 합계 포함)
ct_counts = pd.crosstab(df['channel'], df['converted'], margins=True)

# 2. 결합확률 P(channel ∩ converted) — 전체 합 = 1
p_joint = pd.crosstab(df['channel'], df['converted'], normalize='all', margins=True)

# 3. 행 조건부 확률 P(converted | channel) — 각 행 합 = 1
p_conv_given_ch = pd.crosstab(df['channel'], df['converted'], normalize='index')

# 4. 열 조건부 확률 P(channel | converted) — 각 열 합 = 1
p_ch_given_conv = pd.crosstab(df['channel'], df['converted'], normalize='columns')

print("P(converted=1 | channel):\\n", p_conv_given_ch[1].round(4))
print("P(channel | converted=1):\\n", p_ch_given_conv[1].round(4))`,
      },
      {
        id: 'bayes-updating-ppv',
        title: '베이즈 정리 기반 양성예측도(PPV) 및 순차 업데이트 계산',
        library: 'numpy',
        description: '유병률별 PPV/NPV 산출과 2차 재검사 시 사후확률 순차 갱신',
        code: `def bayes_ppv_npv(prevalence: float, sensitivity: float, specificity: float):
    # P(+) = P(+|D)P(D) + P(+|D^c)P(D^c)  (전확률 공식)
    p_pos = sensitivity * prevalence + (1 - specificity) * (1 - prevalence)
    p_neg = (1 - sensitivity) * prevalence + specificity * (1 - prevalence)
    ppv = (sensitivity * prevalence) / p_pos      # P(D | +)
    npv = (specificity * (1 - prevalence)) / p_neg  # P(D^c | -)
    return ppv, npv

# 유병률 0.5%, 민감도 95%, 특이도 95%
ppv_1, npv_1 = bayes_ppv_npv(prevalence=0.005, sensitivity=0.95, specificity=0.95)
# 동일 검사에서 2차 양성 판정 시: 1차 사후확률(ppv_1)을 새로운 사전확률로 사용!
ppv_2, _ = bayes_ppv_npv(prevalence=ppv_1, sensitivity=0.95, specificity=0.95)

print(f"1차 양성 후 감염 확률(PPV1): {ppv_1:.4f} (NPV1={npv_1:.4f})")
print(f"2차 연속 양성 후 확률(PPV2): {ppv_2:.4f}")`,
      },
    ],
    resultTables: [
      {
        id: 'bayes-crosstab-table',
        title: 'pandas.crosstab(channel, converted) 빈도 및 조건부 확률 비교 (N = 500)',
        sourceLibrary: 'pandas',
        description: '유입 채널별 전환(converted=1) 데이터에 대해 빈도, 행 조건부, 열 조건부 확률을 정리한 표입니다.',
        columns: ['채널 (channel)', '미전환(0) / 전환(1) 빈도', 'normalize="index" (P(전환=1|채널))', 'normalize="columns" (P(채널|전환=1))'],
        rows: [
          ['Search (300명)', '210 / 90', 0.3000, 0.6000],
          ['Social (200명)', '140 / 60', 0.3000, 0.4000],
          ['전체 합계 (500명)', '350 / 150 (전체 전환율 0.30)', '행 합 = 1.0', '열 합 = 1.0'],
        ],
        interpretationPoints: [
          'P(전환=1 | Search) = 90/300 = 0.3000이고 전체 전환율 P(전환=1) = 150/500 = 0.3000으로 동일하므로, 두 변수(채널과 전환)는 통계적으로 독립입니다.',
          'normalize="index"는 0.30(Search 내 전환율)을, normalize="columns"는 0.60(전체 전환자 150명 중 Search 비중)을 보여줍니다.',
        ],
      },
      {
        id: 'bayes-ppv-prevalence-table',
        title: '유병률(사전확률) 변화에 따른 PPV·NPV 비교 (민감도 95%, 특이도 95%)',
        sourceLibrary: 'numpy',
        description: '동일한 진단 키트(Sens=0.95, Spec=0.95)라도 집단의 유병률에 따라 양성예측도가 크게 달라집니다.',
        columns: ['집단 유병률 P(D)', '양성예측도 PPV = P(D|+)', '음성예측도 NPV = P(Dᶜ|-)', '해석'],
        rows: [
          ['0.5% (0.005, 일반 선별)', 0.0872, 0.9997, '양성 판정자 중 91.3%가 위양성 (기저율 효과)'],
          ['5.0% (0.050, 고위험군)', 0.5000, 0.9972, '유병률=위양성률(5%)이라 PPV 정확히 50%'],
          ['20.0% (0.200, 유증상자)', 0.8261, 0.9870, '사전확률이 높아져 양성 판정 신뢰도 상승'],
          ['0.5% → 2회 연속 양성', 0.6446, '-', '1차 사후확률(0.0872)을 사전확률로 베이즈 업데이트'],
        ],
        interpretationPoints: [
          '민감도·특이도가 95%로 동일해도 일반 선별검사(유병률 0.5%)의 양성예측도는 8.72%에 불과하지만, 1차 사후확률을 사전확률로 삼아 2차 검사를 연속 양성 받으면 64.46%까지 상승합니다.',
        ],
      },
    ],
  },
};
