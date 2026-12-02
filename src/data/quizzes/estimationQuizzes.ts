import type { QuizQuestion } from '@/types/content';

export const estimationQuizzes: QuizQuestion[] = [
  {
    id: 'q-est-01',
    topicId: 'estimation-ci',
    type: 'theory',
    difficulty: 'basic',
    question: String.raw`모집단 표준편차 $\sigma$가 유한할 때, 표본 크기 $n$을 $25$에서 $100$으로 $4$배 늘리면 표본평균의 표준오차($\text{SE}$)는 어떻게 변하는가?`,
    options: [
      '4배로 증가한다',
      '2배로 증가한다',
      '1/2배로 감소한다',
      '1/4배로 감소한다',
    ],
    correctIndex: 2,
    formulaLatex: String.raw`\text{SE}(\bar{X}) = \frac{\sigma}{\sqrt{n}}`,
    explanation: String.raw`표준오차는 $\sqrt{n}$에 반비례합니다. $n$이 4배가 되면 $\sqrt{4} = 2$배만큼 분모가 커지므로 표준오차는 $1/2$로 줄어듭니다.`,
  },
  {
    id: 'q-est-02',
    topicId: 'estimation-ci',
    type: 'theory',
    difficulty: 'basic',
    question: '동일한 표본 데이터에서 신뢰수준을 95%에서 99%로 높였을 때 나타나는 변화로 옳은 것은?',
    options: [
      '임계값이 커져 신뢰구간의 폭이 넓어진다.',
      '임계값이 작아져 신뢰구간의 폭이 좁아진다.',
      '표본평균이 함께 커진다.',
      '표준오차가 0으로 수렴한다.',
    ],
    correctIndex: 0,
    explanation: String.raw`신뢰수준을 높이면 제1종 오류 $\alpha$가 작아지고 임계값($z_{\alpha/2}$ 또는 $t_{\alpha/2}$)이 커집니다(예: $z_{0.025}=1.96 \rightarrow z_{0.005}=2.576$). 따라서 오차한계가 커져 신뢰구간 폭이 넓어집니다.`,
  },
  {
    id: 'q-est-03',
    topicId: 'estimation-ci',
    type: 'theory',
    difficulty: 'intermediate',
    question: '모평균에 대한 95% 신뢰구간이 (48.2, 53.8)로 계산되었을 때, 통계적으로 가장 올바른 해석은?',
    options: [
      '모평균 μ가 [48.2, 53.8] 안에 있을 확률이 95%이다.',
      '전체 표본 데이터의 95%가 48.2와 53.8 사이에 분포한다.',
      '동일한 표집 절차로 신뢰구간을 반복 생성할 때, 약 95%의 구간이 참 모평균 μ를 포함한다.',
      '표본평균이 다음 실험에서도 48.2~53.8 사이에 나올 확률이 95%이다.',
    ],
    correctIndex: 2,
    explanation: String.raw`빈도주의(Frequentist) 통계에서 모수 $\mu$는 고정된 미지의 상수이고 확률변수는 신뢰구간 자체입니다. 따라서 "반복 표집 시 생성되는 구간들의 약 95%가 참 모수를 포함한다"가 정확한 해석입니다.`,
  },
  {
    id: 'q-est-04',
    topicId: 'estimation-ci',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question: String.raw`아래 Python 신뢰구간 산출 코드와 결과표를 바탕으로 모평균에 대한 가설 $H_0: \mu = 100$을 유의수준 $\alpha = 0.05$(양측)로 검정할 때 올바른 결론은?`,
    codeSnippet: `from scipy import stats
import numpy as np

# n = 16, 표본평균 = 103.5, 표본표준편차 = 6.0
ci_95 = stats.t.interval(confidence=0.95, df=15, loc=103.5, scale=6.0 / np.sqrt(16))
ci_99 = stats.t.interval(confidence=0.99, df=15, loc=103.5, scale=6.0 / np.sqrt(16))`,
    resultTable: {
      id: 'quiz-est-table-01',
      title: '신뢰수준별 모평균 신뢰구간 결과 (df = 15, SE = 1.50)',
      sourceLibrary: 'scipy',
      columns: ['신뢰수준', '하한 (Lower)', '상한 (Upper)'],
      rows: [
        ['95% CI (α = 0.05)', 100.303, 106.697],
        ['99% CI (α = 0.01)', 99.080, 107.920],
      ],
      interpretationPoints: [
        '95% 신뢰구간 [100.303, 106.697]은 100을 포함하지 않으므로 α=0.05에서 H₀: μ=100을 기각합니다.',
        '반면 99% 신뢰구간 [99.080, 107.920]은 100을 포함하므로 α=0.01에서는 기각할 수 없습니다.',
      ],
    },
    options: [
      '95% 신뢰구간에 100이 포함되지 않으므로 유의수준 0.05에서 H₀를 기각한다.',
      '95% 신뢰구간에 100이 포함되므로 유의수준 0.05에서 H₀를 기각할 수 없다.',
      '99% 신뢰구간에 100이 포함되지 않으므로 유의수준 0.01에서도 H₀를 기각한다.',
      'scale에 SE 대신 표본표준편차 s를 넣어야 하므로 결과를 해석할 수 없다.',
    ],
    correctIndex: 0,
    explanation: String.raw`양측 95% 신뢰구간 $[100.303, 106.697]$에 귀무가설 기준값 $\mu_0 = 100$이 포함되지 않으므로, 동일 데이터에 대한 양측검정 $p$-value는 $0.05$보다 작아 $\alpha = 0.05$에서 $H_0$를 기각합니다. (` + '`stats.t.interval`' + String.raw`의 ` + '`scale`' + String.raw`에는 표준오차 $\text{SE} = s / \sqrt{n}$을 전달하는 것이 맞습니다.)`,
  },
];
