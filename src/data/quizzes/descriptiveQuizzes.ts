import type { QuizQuestion } from '@/types/content';

export const descriptiveQuizzes: QuizQuestion[] = [
  {
    id: 'q-desc-01',
    topicId: 'descriptive-stats',
    type: 'theory',
    difficulty: 'basic',
    question: String.raw`표본분산 $s^2$을 계산할 때 분모에 표본 크기 $n$ 대신 $n-1$을 사용하는(Bessel's Correction) 가장 주된 이유는 무엇인가?`,
    options: [
      '계산 속도를 높이기 위해서',
      String.raw`표본평균 $\bar{x}$를 추정하면서 자유도 1이 소모되어 모분산의 불편추정량을 얻기 위해서`,
      '이상치의 영향을 완전히 제거하기 위해서',
      '정규분포가 아닌 이항분포에만 적용하기 위해서',
    ],
    correctIndex: 1,
    formulaLatex: String.raw`s^2 = \frac{1}{n - 1}\sum_{i=1}^{n}(x_i - \bar{x})^2, \quad E[s^2] = \sigma^2`,
    explanation: String.raw`표본평균 $\bar{x}$를 기준으로 편차를 구하면 $\sum (x_i - \bar{x}) = 0$이라는 1개의 선형 제약이 생겨 자유도가 $n - 1$이 됩니다. $n$으로 나누면 모분산 $\sigma^2$을 과소추정하는 편향(Bias)이 발생하므로 $n - 1$로 나누어 불편추정량을 구합니다.`,
  },
  {
    id: 'q-desc-02',
    topicId: 'descriptive-stats',
    type: 'theory',
    difficulty: 'basic',
    question: String.raw`오른쪽 꼬리가 긴(양의 왜도, $g_1 > 0$) 소득 분포에서 중심경향치의 일반적인 크기 순서로 옳은 것은?`,
    options: [
      '평균 < 중앙값 < 최빈값',
      '최빈값 < 평균 < 중앙값',
      '최빈값 < 중앙값 < 평균',
      '중앙값 < 최빈값 < 평균',
    ],
    correctIndex: 2,
    explanation: String.raw`양의 왜도($g_1 > 0$) 분포는 오른쪽 끝의 큰 값(극단치)이 평균을 오른쪽으로 끌어올리므로 일반적으로 최빈값 < 중앙값 < 평균 순서를 보입니다.`,
  },
  {
    id: 'q-desc-03',
    topicId: 'descriptive-stats',
    type: 'theory',
    difficulty: 'intermediate',
    question: String.raw`어떤 시험 점수가 정규분포 $N(70, 10^2)$을 따를 때, 점수 $85$점에 해당하는 표준화 점수($Z$-score)와 상위 누적비율 해석으로 옳은 것은?`,
    options: [
      'Z = 1.5, 평균으로부터 표준편차의 1.5배 위에 위치한다',
      'Z = 0.15, 평균으로부터 표준편차의 0.15배 위에 위치한다',
      'Z = 1.5, 전체의 상위 50%와 정확히 일치한다',
      'Z = -1.5, 평균보다 아래에 위치한다',
    ],
    correctIndex: 0,
    formulaLatex: String.raw`Z = \frac{X - \mu}{\sigma} = \frac{85 - 70}{10} = 1.5`,
    explanation: String.raw`표준화 공식 $Z = (85 - 70) / 10 = 1.5$입니다. 표준정규분포에서 $P(Z \le 1.5) \approx 0.9332$이므로 상위 약 $6.68\%$에 해당합니다.`,
  },
  {
    id: 'q-desc-04',
    topicId: 'descriptive-stats',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question: String.raw`아래 Python 코드와 실행 결과표를 보고 내릴 수 있는 해석으로 가장 옳은 것은? (유의수준 $\alpha = 0.05$)`,
    codeSnippet: `import numpy as np
import pandas as pd
from scipy import stats

s = pd.Series(data)
print("pd.std:", round(s.std(), 3))
print("np.std:", round(np.std(data), 3))
stat_w, p_val = stats.shapiro(data)`,
    resultTable: {
      id: 'quiz-desc-table-01',
      title: '표본 데이터 요약 및 Shapiro-Wilk 검정 결과 (n = 25)',
      sourceLibrary: 'scipy',
      columns: ['항목', '결과값'],
      rows: [
        ['pd.Series.std()', 9.42],
        ['np.std() (기본값)', 9.23],
        ['Skewness (bias=False)', 0.18],
        ['Shapiro-Wilk W', 0.968],
        ['Shapiro-Wilk p-value', 0.594],
      ],
      interpretationPoints: [
        'Pandas Series.std()는 기본 ddof=1(표본표준편차)이고, NumPy np.std()는 기본 ddof=0(모표준편차)입니다.',
        'Shapiro-Wilk p-value = 0.594 > 0.05이므로 정규성 귀무가설을 기각하지 못합니다.',
      ],
    },
    options: [
      'Shapiro-Wilk p-value가 0.05보다 크므로 정규성 가정을 기각한다.',
      '표본표준편차로 보고해야 하는 값은 np.std()의 9.23이다.',
      '표본표준편차는 ddof=1인 9.42이며, 정규성 검정(p=0.594 > 0.05)을 만족한다고 볼 수 있다.',
      '왜도가 0.18이므로 심한 우편향 분포여서 비모수 검정만 사용해야 한다.',
    ],
    correctIndex: 2,
    explanation: String.raw`Pandas .std()는 자유도 $n-1$ (ddof=1)을 사용하는 표본표준편차(9.42)이고, np.std() 기본값은 ddof=0입니다. 또한 Shapiro-Wilk 검정의 귀무가설은 "정규분포를 따른다"이므로 $p = 0.594 > 0.05$일 때 정규성 가정을 기각할 수 없습니다.`,
  },
];
