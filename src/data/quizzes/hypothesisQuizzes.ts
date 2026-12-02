import type { QuizQuestion } from '@/types/content';

export const hypothesisQuizzes: QuizQuestion[] = [
  {
    id: 'q-hyp-01',
    topicId: 'hypothesis-testing',
    type: 'theory',
    difficulty: 'basic',
    question: String.raw`가설검정에서 $p\text{-value} = 0.024$가 산출되었을 때, 이에 대한 가장 정확한 정의는?`,
    options: [
      '귀무가설 H₀가 참일 확률이 2.4%이다.',
      '대립가설 H₁이 거짓일 확률이 2.4%이다.',
      '귀무가설 H₀가 참이라는 가정하에, 관측된 검정통계량 이상으로 극단적인 결과가 나올 확률이 2.4%이다.',
      '이번 실험을 100번 반복하면 2.4번만 대립가설이 맞는다.',
    ],
    correctIndex: 2,
    explanation: String.raw`p-value는 $P(H_0 \mid \text{data})$가 아니라, $H_0$가 참일 때 현재 표본 이상으로 극단적인 표본이 관측될 조건부 확률 $P(\text{극단적 데이터} \mid H_0)$입니다.`,
  },
  {
    id: 'q-hyp-02',
    topicId: 'hypothesis-testing',
    type: 'theory',
    difficulty: 'basic',
    question: '정상 부품(H₀: 양품)을 불량품(H₁: 불량)으로 잘못 판정하여 폐기하는 오류와, 이를 줄이기 위한 조치의 연결이 옳은 것은?',
    options: [
      '제1종 오류(α)에 해당하며, 유의수준 α를 낮추면 줄어든다.',
      '제2종 오류(β)에 해당하며, 유의수준 α를 낮추면 줄어든다.',
      '제1종 오류(α)에 해당하며, 유의수준 α를 높이면 줄어든다.',
      '검정력(1 - β)에 해당하며, 표본 크기를 줄이면 줄어든다.',
    ],
    correctIndex: 0,
    explanation: String.raw`참인 귀무가설($H_0$: 양품)을 기각하는 것은 제1종 오류(False Positive)이며, 그 최대 허용 확률이 유의수준 $\alpha$입니다. 따라서 $\alpha$를 낮추면(예: $0.05 \rightarrow 0.01$) 제1종 오류가 감소합니다.`,
  },
  {
    id: 'q-hyp-03',
    topicId: 'hypothesis-testing',
    type: 'theory',
    difficulty: 'intermediate',
    question: '표본 크기 n과 유의수준 α가 고정된 상태에서, 검정력(Statistical Power, 1 - β)이 커지는 조건으로 옳은 것은?',
    options: [
      '모집단의 두 집단 간 실제 차이(효과크기)가 클수록 검정력이 커진다.',
      '유의수준 α를 0.05에서 0.001로 대폭 낮출수록 검정력이 커진다.',
      '모집단 분산 σ²이 커질수록 검정력이 커진다.',
      '양측검정보다 단측검정이 항상 검정력이 낮아진다.',
    ],
    correctIndex: 0,
    formulaLatex: String.raw`\text{Power} = 1 - \beta = P(\text{Reject } H_0 \mid H_1 \text{ is true})`,
    explanation: String.raw`검정력은 효과크기(Effect Size)가 크고, 표본 크기 $n$이 크며, 분산 $\sigma^2$이 작고, 유의수준 $\alpha$가 클수록 높아집니다. $\alpha$를 낮추면 $\beta$가 커져 검정력은 오히려 감소합니다.`,
  },
  {
    id: 'q-hyp-04',
    topicId: 'hypothesis-testing',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question: String.raw`아래 ` + '`statsmodels`' + String.raw` 검정력 분석 코드의 출력 결과표를 보고, 검정력 $0.80$ 이상을 확보하기 위한 최소 설계로 옳은 것은?`,
    codeSnippet: `from statsmodels.stats.power import TTestIndPower

power_tool = TTestIndPower()
for n in [30, 50, 64, 80]:
    p = power_tool.power(effect_size=0.5, nobs1=n, alpha=0.05)
    print(n, round(p, 4))`,
    resultTable: {
      id: 'quiz-hyp-table-01',
      title: '집단당 표본 크기(n)에 따른 검정력 (d = 0.5, α = 0.05, 양측)',
      sourceLibrary: 'statsmodels',
      columns: ['집단당 표본 크기 (nobs1)', '검정력 (Power, 1 - β)', '제2종 오류 (β)'],
      rows: [
        [30, 0.4779, 0.5221],
        [50, 0.6969, 0.3031],
        [64, 0.8015, 0.1985],
        [80, 0.8819, 0.1181],
      ],
      interpretationPoints: [
        '집단당 n = 64일 때 검정력이 0.8015로 목표 기준 0.80을 넘기 시작합니다(양 집단 합계 128명).',
        'n = 30에서는 β = 0.5221로 실제 효과가 있어도 절반 이상 놓칠 위험이 있습니다.',
      ],
    },
    options: [
      '집단당 30명(총 60명)이면 검정력 0.80을 넘는다.',
      '집단당 최소 64명(총 128명) 이상 확보해야 검정력 0.80 이상(β ≤ 0.20)을 달성한다.',
      '표본 크기가 커질수록 제2종 오류 β도 함께 증가한다.',
      'n = 50일 때 제1종 오류 확률 α가 0.3031이 된다.',
    ],
    correctIndex: 1,
    explanation: String.raw`표에서 ` + '`nobs1 = 64`' + String.raw`일 때 검정력 $1 - \beta = 0.8015 \ge 0.80$ ($\beta = 0.1985 \le 0.20$)에 도달합니다. ` + '`nobs1`' + String.raw`은 한 집단의 표본 수이므로 총 표본 수는 $64 \times 2 = 128$명입니다.`,
  },
];
