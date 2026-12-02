import type { QuizQuestion } from '@/types/content';

export const comparisonQuizzes: QuizQuestion[] = [
  {
    id: 'q-comp-01',
    topicId: 'group-mean-comparison',
    type: 'theory',
    difficulty: 'basic',
    question: '동일한 피험자 20명을 대상으로 다이어트 프로그램 전후 체중 변화의 평균 차이를 검정하려 할 때 가장 적합한 검정 방법은?',
    options: [
      '독립표본 Student t-검정 (ttest_ind, equal_var=True)',
      '대응표본 t-검정 (ttest_rel)',
      '일원배치 분산분석 (One-way ANOVA)',
      '카이제곱 독립성 검정 (chi2_contingency)',
    ],
    correctIndex: 1,
    explanation: '동일한 대상에게 사전·사후 두 번 측정한 자료는 서로 독립이 아니라 짝지어진(Paired) 자료이므로, 차이값 d = after - before의 평균이 0인지 검정하는 대응표본 t-검정(`scipy.stats.ttest_rel`)을 사용합니다.',
  },
  {
    id: 'q-comp-02',
    topicId: 'group-mean-comparison',
    type: 'theory',
    difficulty: 'intermediate',
    question: '3개 이상의 집단 평균을 비교할 때 독립표본 t-검정을 여러 번 반복 수행하지 않고 일원배치 ANOVA를 사용하는 가장 주된 이유는?',
    options: [
      'ANOVA는 정규성 가정이 전혀 필요 없기 때문이다.',
      '다중비교 시 전체 제1종 오류율(Family-wise Error Rate)이 팽창하는 것을 방지하기 위해서이다.',
      'ANOVA는 두 집단 간의 구체적인 차이 크기를 바로 알려주기 때문이다.',
      't-검정보다 항상 더 큰 p-value를 보장하기 때문이다.',
    ],
    correctIndex: 1,
    formulaLatex: String.raw`\text{FWER} = 1 - (1 - \alpha)^c`,
    explanation: String.raw`예컨대 4개 집단을 쌍별로 t-검정($c = \binom{4}{2} = 6$회)하면 $\alpha = 0.05$라도 전체 제1종 오류 확률이 $1 - 0.95^6 \approx 0.265$까지 커집니다. ANOVA는 전체 집단을 단일 $F$-검정으로 평가해 오류 팽창을 막습니다.`,
  },
  {
    id: 'q-comp-03',
    topicId: 'group-mean-comparison',
    type: 'theory',
    difficulty: 'intermediate',
    question: String.raw`두 독립 집단에 대해 ` + '`scipy.stats.levene`' + String.raw` 등분산 검정을 수행한 결과 ` + '`p = 0.012`' + String.raw`가 나왔을 때, 다음 단계로 옳은 선택은?`,
    options: [
      'equal_var=True로 설정해 Student t-검정을 수행한다.',
      'equal_var=False로 설정해 Welch t-검정을 수행한다.',
      '등분산성이 만족되므로 대응표본 t-검정으로 전환한다.',
      '표본평균이 같다는 귀무가설을 즉시 기각한다.',
    ],
    correctIndex: 1,
    explanation: String.raw`Levene 검정의 귀무가설은 "두 집단의 모분산이 같다($\sigma_1^2 = \sigma_2^2$)"입니다. $p = 0.012 < 0.05$이면 등분산성을 기각하므로, 등분산 가정이 필요 없는 Welch's $t$-검정(` + '`equal_var=False`' + String.raw`)을 사용해야 합니다.`,
  },
  {
    id: 'q-comp-04',
    topicId: 'group-mean-comparison',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question: '아래 독립표본 검정 코드와 결과표를 보고 유의수준 α = 0.05에서 내릴 수 있는 결론으로 옳은 것은?',
    codeSnippet: `from scipy import stats

lev_s, lev_p = stats.levene(group_a, group_b)
t_eq, p_eq   = stats.ttest_ind(group_a, group_b, equal_var=True)
t_neq, p_neq = stats.ttest_ind(group_a, group_b, equal_var=False)`,
    resultTable: {
      id: 'quiz-comp-table-01',
      title: 'A/B 테스트 두 집단 평균 비교 결과',
      sourceLibrary: 'scipy',
      columns: ['검정 항목', '통계량 (Statistic)', 'p-value'],
      rows: [
        ['Levene 등분산 검정', 5.84, 0.021],
        ['Student t-test (equal_var=True)', 2.18, 0.036],
        ["Welch's t-test (equal_var=False)", 1.94, 0.064],
      ],
      interpretationPoints: [
        'Levene p-value = 0.021 < 0.05이므로 등분산 가정이 깨졌습니다.',
        "따라서 Welch's t-test(p = 0.064)를 채택해야 하며, p = 0.064 >= 0.05이므로 H₀를 기각할 수 없습니다.",
      ],
    },
    options: [
      'Student t-검정의 p=0.036을 근거로 두 집단 평균에 유의한 차이가 있다고 결론 내린다.',
      'Levene 검정 p=0.021 < 0.05로 등분산이 기각되므로 Welch t-검정(p=0.064)을 채택하고, 유의수준 0.05에서 귀무가설을 기각하지 못한다.',
      'Levene 검정 p=0.021 < 0.05이므로 등분산 가정이 성립한다.',
      'Welch t-검정 통계량이 양수이므로 단측검정 여부에 관계없이 H₀를 기각한다.',
    ],
    correctIndex: 1,
    explanation: String.raw`등분산 검정(Levene)에서 $p = 0.021 < 0.05$로 등분산 가정이 기각되었기 때문에 ` + '`equal_var=True`' + String.raw` 결과를 쓰면 안 됩니다. 이분산이 허용되는 Welch's $t$-검정($p = 0.064 \ge 0.05$)을 기준으로 해석해야 합니다.`,
  },
  {
    id: 'q-comp-05',
    topicId: 'group-mean-comparison',
    type: 'output-interpretation',
    difficulty: 'advanced',
    question: String.raw`4개 지점(총 관측치 $N = 24$)의 매출에 대한 일원배치 ANOVA 분산분석표에서 빈칸 (가) ` + '`F`' + String.raw` 값과 유의성 판단으로 옳은 것은?`,
    resultTable: {
      id: 'quiz-comp-table-02',
      title: '지점별 일일 매출 One-way ANOVA 분산분석표',
      sourceLibrary: 'statsmodels',
      columns: ['Source', 'sum_sq (SS)', 'df', 'mean_sq (MS)', 'F', 'PR(>F)'],
      rows: [
        ['C(branch)', 240.0, 3, 80.0, '(가)', 0.0021],
        ['Residual', 400.0, 20, 20.0, '-', '-'],
      ],
      interpretationPoints: [
        'F = MSB / MSW = 80.0 / 20.0 = 4.00입니다.',
        'PR(>F) = 0.0021 < 0.05이므로 적어도 한 지점의 평균 매출이 다르며, Tukey HSD 등 사후검정이 필요합니다.',
      ],
    },
    options: [
      '(가) = 0.25, 모든 지점의 모평균이 같다는 H₀를 채택한다.',
      '(가) = 4.00, PR(>F) = 0.0021 < 0.05이므로 적어도 한 지점의 평균 매출이 다르다고 결론 내린다.',
      '(가) = 4.00, 모든 지점 쌍이 서로 통계적으로 유의하게 다르다고 확정한다.',
      '(가) = 12.00, 사후검정 없이 지점 A가 가장 높다고 결론 내린다.',
    ],
    correctIndex: 1,
    formulaLatex: String.raw`F = \frac{\text{MSB}}{\text{MSW}} = \frac{240 / 3}{400 / 20} = \frac{80}{20} = 4.0`,
    explanation: String.raw`$F = \text{MSB} / \text{MSW} = 80 / 20 = 4.00$이고 $p = 0.0021 < 0.05$이므로 귀무가설($\mu_1 = \mu_2 = \mu_3 = \mu_4$)을 기각합니다. 다만 ANOVA 자체는 "적어도 한 쌍 이상 다르다"만 알려주며, 어느 지점 쌍이 다른지는 사후검정(Tukey HSD 등)으로 확인해야 합니다.`,
  },
];
