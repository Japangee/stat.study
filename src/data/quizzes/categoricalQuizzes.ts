import type { QuizQuestion } from '@/types/content';

export const categoricalQuizzes: QuizQuestion[] = [
  {
    id: 'q-cat-01',
    topicId: 'categorical-chi-square',
    type: 'theory',
    difficulty: 'basic',
    question: '다음 중 카이제곱 적합도 검정, 독립성 검정, 동질성 검정의 구분으로 가장 옳은 것은?',
    options: [
      '적합도 검정은 2개의 범주형 변수 간 교차표에서 두 변수가 독립인지 검정한다.',
      '동질성 검정은 단일 표본을 추출한 뒤 두 범주형 변수로 교차 분류하여 관련성을 본다.',
      '적합도 검정은 1개 범주 변수의 관측빈도를 이론적 기대비율과 비교하고, 독립성 검정은 단일 표본의 두 변수 간 관련성을, 동질성 검정은 여러 독립 모집단의 범주 분포 동일성을 검정한다.',
      '동질성 검정과 독립성 검정은 자유도 공식이 서로 다르므로 완전히 다른 분포를 사용한다.',
      '세 검정 모두 연속형 종속변수의 집단별 평균 차이를 비교할 때 사용한다.',
    ],
    correctIndex: 2,
    explanation:
      '적합도 검정은 1개 범주 변수(df = k - 1), 독립성 검정은 1개 표본에서 측정한 2개 범주 변수의 관련성(df = (r-1)(c-1)), 동질성 검정은 r개 독립 모집단에서 추출한 표본들의 열 범주 분포 동일성(df = (r-1)(c-1))을 검정합니다.',
    optionExplanations: [
      '오답: 두 변수 간 교차표 독립성 여부는 적합도 검정이 아니라 독립성 검정입니다.',
      '오답: 단일 표본에서 두 변수를 교차 분류하는 것은 독립성 검정이며, 동질성 검정은 여러 모집단별로 표본을 따로 추출합니다.',
      '정답: 변수 개수와 표집 설계에 따른 적합도·독립성·동질성 검정의 구분을 정확히 설명했습니다.',
      '오답: 독립성 검정과 동질성 검정은 표집 설계와 가설 표현만 다를 뿐 통계량과 자유도(r-1)(c-1) 계산식은 동일합니다.',
      '오답: 카이제곱 검정은 연속형 평균이 아니라 범주형 빈도(Count) 자료를 분석합니다.',
    ],
  },
  {
    id: 'q-cat-02',
    topicId: 'categorical-chi-square',
    type: 'theory',
    difficulty: 'intermediate',
    question: String.raw`전체 $N = 200$명을 대상으로 성별(남/여)과 구독 플랜(3종류)의 독립성을 검정하려 한다. 남성 전체가 $120$명이고 Basic 플랜 전체 선택자가 $50$명일 때, (남성, Basic) 셀의 기대빈도 $E_{11}$과 전체 교차표의 자유도 $df$는?`,
    options: [
      'E₁₁ = 25, df = 6',
      'E₁₁ = 30, df = 2',
      'E₁₁ = 30, df = 5',
      'E₁₁ = 60, df = 2',
      'E₁₁ = 40, df = 3',
    ],
    correctIndex: 1,
    formulaLatex: String.raw`E_{11} = \frac{R_1 \cdot C_1}{N} = \frac{120 \times 50}{200} = 30, \qquad df = (2 - 1)(3 - 1) = 2`,
    explanation: String.raw`교차분할표의 기대빈도는 $E_{ij} = (R_i \cdot C_j) / N = (120 \times 50) / 200 = 30$이며, $2 \times 3$ 표의 자유도는 $(r - 1)(c - 1) = (2 - 1)(3 - 1) = 2$입니다.`,
    optionExplanations: [
      '오답: 2×3 = 6은 전체 셀 개수이지 자유도가 아니며 기대빈도 역시 30입니다.',
      '정답: E₁₁ = (120 × 50) / 200 = 30, 자유도 df = (2 - 1)(3 - 1) = 2입니다.',
      '오답: 자유도 5는 (r×c - 1)로 잘못 계산한 값이며, 교차표는 (r-1)(c-1) = 2입니다.',
      '오답: 60은 N=100으로 잘못 나눈 값입니다.',
      '오답: 행(2)과 열(3) 기준 기대빈도는 30, 자유도는 2입니다.',
    ],
  },
  {
    id: 'q-cat-03',
    topicId: 'categorical-chi-square',
    type: 'theory',
    difficulty: 'intermediate',
    question: '교차분할표의 카이제곱 검정 조건(기대빈도 조건), 검정 방향(꼬리), 그리고 Fisher 정확검정 전환 기준으로 옳은 것은?',
    options: [
      '관측빈도(O)가 5 미만인 셀이 하나라도 있으면 무조건 카이제곱 검정을 사용할 수 없다.',
      '기대빈도(E)가 5 미만인 셀이 전체 셀의 20%를 초과하는 2×2 분할표에서는 Fisher 정확검정(fisher_exact)을 사용한다.',
      '카이제곱 독립성 검정은 항상 양측검정이므로 χ² 분포의 좌측 꼬리와 우측 꼬리를 모두 기각역으로 사용한다.',
      'Fisher 정확검정은 표본 크기가 1,000명 이상인 대표본 전용 근사 검정이다.',
      '동일한 환자의 치료 전/후 양성·음성 변화도 항상 chi2_contingency로 검정해야 한다.',
    ],
    correctIndex: 1,
    explanation:
      '카이제곱 근사의 표본 충분성 조건은 "관측빈도"가 아니라 "기대빈도(E)" 기준입니다. 기대빈도 < 5인 셀이 전체의 20%를 초과(2×2 표에서는 1셀만 < 5여도 25%)하면 Fisher 정확검정을 사용합니다. 카이제곱 검정은 통계량이 항상 ≥ 0이므로 우측 단측검정이며, 동일 대상 전후 범주 변화는 McNemar 검정을 씁니다.',
    optionExplanations: [
      '오답: 관측빈도가 아니라 기대빈도(E_ij)를 기준으로 5 미만 셀 비율(20% 이하)을 판단합니다.',
      '정답: 기대빈도 < 5 셀이 20%를 초과하는 소표본 2×2 표에서는 초기하분포 기반 Fisher 정확검정을 사용합니다.',
      '오답: χ² 통계량은 제곱합으로 항상 0 이상이므로 기각역이 오른쪽 꼬리에만 있는 우측 단측검정입니다.',
      '오답: Fisher 정확검정은 소표본에서 정확한 p-value를 계산하기 위한 정확검정입니다.',
      '오답: 동일 대상의 전후 짝지어진 범주 변화는 독립성 가정에 위배되므로 McNemar 검정을 사용해야 합니다.',
    ],
  },
  {
    id: 'q-cat-04',
    topicId: 'categorical-chi-square',
    type: 'theory',
    difficulty: 'intermediate',
    question: String.raw`Python ` + '`scipy.stats.chisquare`' + String.raw`를 이용해 주사위나 범주 비율의 적합도를 검정할 때 코드 작성 및 결과 해석 주의사항으로 옳은 것은?`,
    options: [
      'f_exp 인자에는 전체 합이 1.0이 되도록 기대 비율(예: [0.5, 0.3, 0.2])을 그대로 전달해야 한다.',
      'f_exp 인자를 생략하면 자동으로 표본 평균을 기준으로 정규분포 적합도를 검정한다.',
      'f_exp에는 sum(f_obs)와 합계가 일치하는 기대 빈도수를 전달해야 하며, 모수 m개를 표본에서 추정한 적합도 검정은 자유도가 k - 1 - m이 된다.',
      '카이제곱 적합도 검정에서 p < 0.05이면 한 범주가 다른 범주의 원인이라는 인과관계가 입증된다.',
      '입력 데이터는 빈도수(Count) 대신 백분율(%)로 정규화해서 넣어도 동일한 χ² 통계량이 나온다.',
    ],
    correctIndex: 2,
    formulaLatex: String.raw`\chi^2 = \sum_{i=1}^{k}\frac{(O_i - E_i)^2}{E_i}, \qquad df = k - 1 - m`,
    explanation: String.raw`scipy의 ` + '`chisquare(f_obs, f_exp)`' + String.raw`는 ` + '`f_exp`' + String.raw` 합계가 ` + '`f_obs`' + String.raw` 합계와 다르면 오류를 발생시키므로 반드시 기대 **빈도수**를 넣어야 합니다. 또한 백분율(%)로 바꾸면 전체 합계가 달라져 $\chi^2$ 통계량이 왜곡됩니다.`,
    optionExplanations: [
      '오답: f_exp에 비율을 그대로 넣으면 sum(f_obs)와 sum(f_exp)가 달라 ValueError가 발생합니다.',
      '오답: f_exp를 생략하면 모든 범주의 빈도가 동일한 균등 분포(Uniform)를 귀무가설로 설정합니다.',
      '정답: 기대 빈도수 합계 일치 요구사항과 추정 모수 개수(m) 반영 자유도(k - 1 - m)가 정확합니다.',
      '오답: 카이제곱 검정은 관측 분포와 기대 분포의 불일치 여부만 검정할 뿐 인과관계를 입증하지 않습니다.',
      '오답: χ² 통계량은 표본 크기 N에 비례하므로 백분율(%)을 입력하면 통계량과 p-value가 완전히 틀려집니다.',
    ],
  },
  {
    id: 'q-cat-05',
    topicId: 'categorical-chi-square',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question: String.raw`아래는 성별(2수준) × 요금제 선호도(3수준) 교차표($N = 200$)에 대해 ` + '`scipy.stats.chi2_contingency`' + String.raw`를 실행한 결과이다. 해석으로 가장 옳은 것은?`,
    codeSnippet: `from scipy import stats

table = [[40, 35, 25],
         [20, 45, 35]]
chi2, p, dof, expected = stats.chi2_contingency(table)`,
    resultTable: {
      id: 'quiz-cat-table-01',
      title: '성별 × 요금제 선호도 chi2_contingency 결과 (N = 200)',
      sourceLibrary: 'scipy',
      columns: ['구분', 'Basic (O / E)', 'Standard (O / E)', 'Premium (O / E)', '합계'],
      rows: [
        ['남성', '40 / 30.0', '35 / 40.0', '25 / 30.0', 100],
        ['여성', '20 / 30.0', '45 / 40.0', '35 / 30.0', 100],
        ['검정 요약', 'chi2 = 9.5833', 'dof = 2', 'p-value = 0.0083', "Cramér's V = 0.219"],
      ],
      interpretationPoints: [
        '모든 셀의 기대빈도가 30~40으로 5 이상이므로 카이제곱 독립성 검정 가정을 만족합니다.',
        'p-value = 0.0083 < 0.05이므로 성별과 요금제 선호도는 독립이 아니며(관련성 있음), 효과크기 V ≈ 0.219입니다.',
      ],
    },
    options: [
      '기대빈도가 30 미만인 셀이 없지만 관측빈도가 20인 셀이 있으므로 반드시 Fisher 정확검정으로 다시 풀어야 한다.',
      '자유도 dof = 2이고 모든 셀의 기대빈도가 5 이상이며, p-value = 0.0083 < 0.05이므로 두 변수는 서로 독립이라는 귀무가설을 기각한다.',
      "Cramér's V가 0.219로 0.05보다 크므로 두 변수가 서로 독립이라는 결론을 내린다.",
      '2×3 분할표에서도 chi2_contingency는 기본적으로 Yates 연속성 보정을 적용한다.',
      '남성이 Basic을 선택한 빈도가 40이므로 성별이 요금제를 결정하는 인과관계가 입증되었다.',
    ],
    correctIndex: 1,
    formulaLatex: String.raw`V = \sqrt{\frac{9.5833}{200 \times \min(2-1, 3-1)}} \approx 0.219`,
    explanation: String.raw`모든 기대빈도가 30 이상($\ge 5$)이므로 카이제곱 근사가 유효하며, $df = (2-1)(3-1) = 2$, $p = 0.0083 < 0.05$이므로 독립성 귀무가설을 기각합니다. 참고로 Yates 연속성 보정은 $2 \times 2$ 표(` + '`dof = 1`' + String.raw`)에서만 적용됩니다.`,
    optionExplanations: [
      '오답: 관측빈도가 20이든 5 미만이든 관계없이 기대빈도(30, 40)가 모두 5 이상이므로 카이제곱 검정이 타당합니다.',
      '정답: 기대빈도 조건 충족, dof=2, p=0.0083 < 0.05에 따른 독립성 기각 결론이 모두 정확합니다.',
      '오답: Cramér’s V는 p-value가 아니라 0~1 범위의 연관성 강도(효과크기) 지표이며 0.05와 비교하는 값이 아닙니다.',
      '오답: Yates 연속성 보정은 오직 2×2(dof=1) 분할표에서만 기본 적용됩니다.',
      '오답: 독립성 검정은 두 범주형 변수 간 연관성만 검정하며 인과관계를 증명하지 않습니다.',
    ],
  },
  {
    id: 'q-cat-06',
    topicId: 'categorical-chi-square',
    type: 'output-interpretation',
    difficulty: 'advanced',
    question: String.raw`소규모 임상시험($N = 16$)의 $2 \times 2$ 교차표 ` + '`[[6, 1], [2, 7]]`' + String.raw`에 대해 ` + '`chi2_contingency`' + String.raw`와 ` + '`fisher_exact`' + String.raw`를 모두 실행한 아래 결과표의 해석으로 가장 옳은 것은?`,
    codeSnippet: `from scipy import stats

table = [[6, 1], [2, 7]]
chi2_yates, p_yates, dof, expected = stats.chi2_contingency(table)            # correction=True
chi2_raw, p_raw, _, _             = stats.chi2_contingency(table, correction=False)
odds_ratio, p_fisher              = stats.fisher_exact(table, alternative='two-sided')`,
    resultTable: {
      id: 'quiz-cat-table-02',
      title: '소표본 2×2 분할표 카이제곱 vs Fisher 정확검정 비교',
      sourceLibrary: 'scipy',
      columns: ['검정 방법', '통계량 / OR', 'p-value', '비고'],
      rows: [
        ['chi2_contingency (기본 correction=True)', 'chi2 = 4.0635', 0.0438, 'Yates 연속성 보정 적용'],
        ['chi2_contingency (correction=False)', 'chi2 = 6.3492', 0.0117, '일반 피어슨 카이제곱'],
        ['fisher_exact (two-sided)', 'Odds Ratio = 21.0', 0.0406, '기대빈도 최솟값 = 3.50 (< 5)'],
      ],
      interpretationPoints: [
        '최소 기대빈도가 3.50(< 5)이고 4셀 모두 기대빈도 5 미만(100% > 20%)이므로 카이제곱 근사 대신 Fisher 정확검정(p=0.0406)을 채택해야 합니다.',
        'correction=True(4.0635)와 correction=False(6.3492)가 다른 이유는 2×2 표 기본 Yates 보정 때문입니다.',
      ],
    },
    options: [
      '최소 기대빈도가 3.50으로 5 미만이므로 카이제곱 근사가 부정확하며, Fisher 정확검정 결과(OR=21.0, p=0.0406 < 0.05)를 근거로 관련성이 유의하다고 보고한다.',
      'p-value가 가장 작은 correction=False 결과(p=0.0117)를 선택해 보고하는 것이 가장 정확하다.',
      'Yates 보정(correction=True)과 일반 피어슨(correction=False)의 통계량이 다른 것은 Python 함수 버그 때문이다.',
      'Fisher 정확검정의 Odds Ratio = 21.0은 두 집단 간 차이가 전혀 없는 완벽한 독립 상태를 의미한다.',
      '2×2 분할표에서 기대빈도 < 5인 셀이 1개(25%)만 있더라도 50% 이하이므로 카이제곱 검정을 써야 한다.',
    ],
    correctIndex: 0,
    formulaLatex: String.raw`\text{OR} = \frac{6 \times 7}{1 \times 2} = 21.0`,
    explanation: String.raw`기대빈도가 5 미만인 셀 비율이 20%를 초과하므로(여기서는 4셀 전부 3.5 또는 4.5로 100%) ` + '`fisher_exact`' + String.raw`의 정확한 $p$-value($0.0406$)와 Odds Ratio($21.0$)를 보고해야 합니다. 또한 2×2 표에서 ` + '`chi2_contingency`' + String.raw` 기본값은 ` + '`correction=True`' + String.raw`(Yates 보정)여서 일반 피어슨 값과 다릅니다.`,
    optionExplanations: [
      '정답: 기대빈도 5 미만 조건 위배에 따른 Fisher 정확검정 채택 및 OR=21.0, p=0.0406 해석이 완벽합니다.',
      '오답: 기대빈도 조건이 깨진 상태에서 가장 작은 p-value를 고르는 것은 잘못된 근사 남용입니다.',
      '오답: Yates 연속성 보정(|O-E|-0.5) 적용 여부에 따른 정상적인 차이입니다.',
      '오답: 완벽한 독립 상태의 오즈비는 OR = 1.0이며, OR = 21.0은 매우 큰 차이를 의미합니다.',
      '오답: 허용 기준은 50% 이하가 아니라 "20% 이하"이므로 2×2(4셀)에서 1셀(25%)만 5 미만이어도 Fisher 정확검정을 씁니다.',
    ],
  },
];
