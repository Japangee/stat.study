import type { QuizQuestion } from '@/types/content';

export const hypothesisQuizzes: QuizQuestion[] = [
  {
    id: 'q-hyp-01',
    topicId: 'hypothesis-testing',
    subject: 'statistics',
    type: 'theory',
    difficulty: 'basic',
    question: String.raw`가설검정에서 $p\text{-value} = 0.024$가 산출되었을 때, 이에 대한 가장 정확한 정의는?`,
    options: [
      '귀무가설 H₀가 참일 확률이 2.4%이다.',
      '대립가설 H₁이 거짓일 확률이 2.4%이다.',
      '귀무가설 H₀가 참이라는 가정하에, 관측된 검정통계량 이상으로 극단적인 결과가 나올 확률이 2.4%이다.',
      '이번 실험을 100번 반복하면 2.4번만 대립가설이 맞는다.',
      '표본 데이터가 모집단 전체의 2.4%만을 대표한다는 의미이다.',
    ],
    correctIndex: 2,
    explanation: String.raw`p-value는 $P(H_0 \mid \text{data})$가 아니라, $H_0$가 참일 때 현재 표본 이상으로 극단적인 표본이 관측될 조건부 확률 $P(\text{극단적 데이터} \mid H_0)$입니다.`,
    optionExplanations: [
      '오답: 빈도주의 가설검정에서 H₀의 참·거짓 확률 P(H₀ | data)는 계산하지 않습니다.',
      '오답: 대립가설이 거짓일 확률 역시 가설에 부여한 사후확률이므로 p-value의 정의가 아닙니다.',
      '정답: H₀가 참이라는 조건하에 관측치 이상으로 극단적인 통계량이 나올 확률 P(극단 데이터 | H₀)가 p-value입니다.',
      '오답: 실험의 참/거짓 빈도가 아니라 귀무가설이 참일 때의 표본 극단도 확률입니다.',
      '오답: 표본 추출 비율과는 전혀 무관한 개념입니다.',
    ],
  },
  {
    id: 'q-hyp-02',
    topicId: 'hypothesis-testing',
    subject: 'statistics',
    type: 'theory',
    difficulty: 'basic',
    question: '정상 부품(H₀: 양품)을 불량품(H₁: 불량)으로 잘못 판정하여 폐기하는 오류와, 이를 줄이기 위한 조치의 연결이 옳은 것은?',
    options: [
      '제1종 오류(α)에 해당하며, 유의수준 α를 낮추면 줄어든다.',
      '제2종 오류(β)에 해당하며, 유의수준 α를 낮추면 줄어든다.',
      '제1종 오류(α)에 해당하며, 유의수준 α를 높이면 줄어든다.',
      '검정력(1 - β)에 해당하며, 표본 크기를 줄이면 줄어든다.',
      '제2종 오류(β)에 해당하며, 표본 크기를 늘려도 변화가 없다.',
    ],
    correctIndex: 0,
    explanation: String.raw`참인 귀무가설($H_0$: 양품)을 기각하는 것은 제1종 오류(False Positive)이며, 그 최대 허용 확률이 유의수준 $\alpha$입니다. 따라서 $\alpha$를 낮추면(예: $0.05 \rightarrow 0.01$) 제1종 오류가 감소합니다.`,
    optionExplanations: [
      '정답: 참인 H₀(양품)를 기각해 불량 판정하는 것은 제1종 오류(α)이며, α를 낮출수록 줄어듭니다.',
      '오답: 불량품을 양품으로 놓치는 것이 제2종 오류(β)이며, α를 낮추면 β는 오히려 증가합니다.',
      '오답: α를 높이면 기각역이 넓어져 제1종 오류가 오히려 커집니다.',
      '오답: 검정력(1 - β)은 실제 불량(H₁ 참)을 올바르게 잡아낼 확률이며 오류가 아닙니다.',
      '오답: 표본 크기를 늘리면 β는 감소하며, 이 사례 자체가 β가 아닌 α 오류입니다.',
    ],
  },
  {
    id: 'q-hyp-03',
    topicId: 'hypothesis-testing',
    subject: 'statistics',
    type: 'theory',
    difficulty: 'intermediate',
    question: '표본 크기 n과 유의수준 α가 고정된 상태에서, 검정력(Statistical Power, 1 - β)이 커지는 조건으로 옳은 것은?',
    options: [
      '모집단의 두 집단 간 실제 차이(효과크기)가 클수록 검정력이 커진다.',
      '유의수준 α를 0.05에서 0.001로 대폭 낮출수록 검정력이 커진다.',
      '모집단 분산 σ²이 커질수록 검정력이 커진다.',
      '양측검정보다 단측검정이 항상 검정력이 낮아진다.',
      '제2종 오류 β가 커질수록 검정력이 커진다.',
    ],
    correctIndex: 0,
    formulaLatex: String.raw`\text{Power} = 1 - \beta = P(\text{Reject } H_0 \mid H_1 \text{ is true})`,
    explanation: String.raw`검정력은 효과크기(Effect Size)가 크고, 표본 크기 $n$이 크며, 분산 $\sigma^2$이 작고, 유의수준 $\alpha$가 클수록 높아집니다. $\alpha$를 낮추면 $\beta$가 커져 검정력은 오히려 감소합니다.`,
    optionExplanations: [
      '정답: 실제 효과크기가 클수록 H₀ 분포와 H₁ 분포가 멀리 떨어져 검정력(1 - β)이 높아집니다.',
      '오답: α를 낮추면 기각 기준이 엄격해져 β가 늘어나므로 검정력은 감소합니다.',
      '오답: 분산 σ²이 커지면 잡음이 증가해 차이를 탐지하기 어려워져 검정력이 감소합니다.',
      '오답: 방향이 맞을 때 단측검정은 한쪽 꼬리에 α를 집중하므로 양측검정보다 검정력이 높습니다.',
      '오답: Power = 1 - β이므로 β가 커질수록 검정력은 반대로 작아집니다.',
    ],
  },
  {
    id: 'q-hyp-04',
    topicId: 'hypothesis-testing',
    subject: 'statistics',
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
      '총 표본 수를 64명(집단당 32명)만 확보해도 검정력이 0.8015에 도달한다.',
    ],
    correctIndex: 1,
    explanation: String.raw`표에서 ` + '`nobs1 = 64`' + String.raw`일 때 검정력 $1 - \beta = 0.8015 \ge 0.80$ ($\beta = 0.1985 \le 0.20$)에 도달합니다. ` + '`nobs1`' + String.raw`은 한 집단의 표본 수이므로 총 표본 수는 $64 \times 2 = 128$명입니다.`,
    optionExplanations: [
      '오답: nobs1=30일 때 검정력은 0.4779로 목표치 0.80에 크게 못 미칩니다.',
      '정답: nobs1=64에서 검정력 0.8015(≥ 0.80)를 달성하며, 두 독립 집단이므로 총 128명이 필요합니다.',
      '오답: 표본 크기가 커질수록 제2종 오류 β는 0.5221 → 0.1181로 감소합니다.',
      '오답: n=50일 때 0.3031은 제1종 오류 α가 아니라 제2종 오류 β이며, α는 0.05로 고정되어 있습니다.',
      '오답: nobs1은 전체 합계가 아니라 한 집단당 표본 크기입니다.',
    ],
  },
  {
    id: 'q-hyp-05',
    topicId: 'hypothesis-testing',
    subject: 'statistics',
    type: 'theory',
    difficulty: 'basic',
    question: '가설 설정 원칙과 귀무가설 기각 불가(p ≥ α) 시 해석으로 가장 옳은 것은?',
    options: [
      '입증하고자 하는 새로운 효과나 차이는 항상 귀무가설(H₀)에 배치한다.',
      '대립가설(H₁)에는 항상 등호(=, ≤, ≥)를 포함시켜야 한다.',
      'p = 0.21 ≥ 0.05이면 "H₀가 참임이 100% 증명되었다"고 결론짓는다.',
      '귀무가설(H₀)은 등호(=, ≤, ≥)를 포함하며, p ≥ α일 때는 H₀가 참임을 증명한 것이 아니라 기각할 충분한 증거가 부족한 것이다.',
      '양측검정에서 p = 0.08이면 데이터를 본 뒤 단측검정으로 바꿔 p = 0.04로 기각해도 된다.',
    ],
    correctIndex: 3,
    explanation: '귀무가설 H₀는 기준 상태로서 등호를 포함하며, 입증 목표는 H₁에 둡니다. 또한 p ≥ α는 "H₀ 기각 실패(증거 불충분)"이지 "H₀가 참이라는 증명"이 아닙니다.',
    optionExplanations: [
      '오답: 입증하려는 새로운 주장이나 차이는 귀무가설이 아니라 대립가설(H₁)에 배치합니다.',
      '오답: 등호(=, ≤, ≥)는 귀무가설(H₀)에 포함하며 대립가설(H₁)은 ≠, >, < 형태입니다.',
      '오답: p ≥ 0.05는 증거 불충분으로 H₀를 기각하지 못함을 뜻할 뿐 H₀의 참을 증명하지 않습니다.',
      '정답: H₀의 등호 포함 원칙과 "기각 불가 ≠ H₀ 증명" 해석을 정확히 설명했습니다.',
      '오답: 데이터 확인 후 검정 방향을 바꾸는 것은 제1종 오류를 부풀리는 p-hacking입니다.',
    ],
  },
  {
    id: 'q-hyp-06',
    topicId: 'hypothesis-testing',
    subject: 'statistics',
    type: 'theory',
    difficulty: 'intermediate',
    question: String.raw`신규 앱 UI의 클릭률 개선 테스트에서 표본 크기 $n = 200,000$명인 초대형 실험을 수행한 결과, 클릭률 차이 $0.05\%$p에 대해 $p = 0.0002 < 0.05$가 산출되었다. 이에 대한 가장 타당한 판단은?`,
    options: [
      'p-value가 0.0002로 매우 작으므로 UI 개편의 실질적 비즈니스 효과도 매우 크다.',
      '표본 크기가 매우 크면 작은 차이도 p-value가 극히 작아지므로 통계적 유의성 외에 효과크기(Effect Size)와 신뢰구간을 함께 확인해야 한다.',
      '표본 크기가 크므로 제1종 오류 α가 자동으로 0.0002로 줄어든 것이다.',
      'p-value가 작을수록 귀무가설이 참일 확률이 높아진다는 뜻이다.',
      'n = 200,000에서는 중심극한정리가 깨지므로 이 p-value는 무효이다.',
    ],
    correctIndex: 1,
    explanation: '표본 크기 n이 커지면 표준오차(SE)가 작아져 실질적으로 미미한 차이도 p-value가 매우 작게(통계적으로 유의하게) 나옵니다. 따라서 통계적 유의성과 실질적 유의성(효과크기·신뢰구간)을 구분해야 합니다.',
    optionExplanations: [
      '오답: 작은 p-value는 표본 크기 n이 매우 크기 때문일 수 있으며 효과의 크기(실질적 중요성)를 의미하지 않습니다.',
      '정답: 통계적 유의성(p-value)과 실질적 유의성(효과크기, 신뢰구간)을 분리해 평가해야 합니다.',
      '오답: 유의수준 α는 연구자가 사전에 정한 기준이며 표본 크기에 따라 p-value가 작아졌을 뿐 α가 변한 것은 아닙니다.',
      '오답: p-value가 작을수록 오히려 H₀ 하에서 관측되기 드물다는 뜻입니다.',
      '오답: 표본 크기가 클수록 중심극한정리에 의한 정규근사는 더욱 정확해집니다.',
    ],
  },
  {
    id: 'q-hyp-07',
    topicId: 'hypothesis-testing',
    subject: 'statistics',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question: String.raw`아래 ` + '`scipy.stats`' + String.raw` 코드와 실행 결과표를 보고 내릴 수 있는 해석으로 옳은 것은? (유의수준 $\alpha = 0.05$)`,
    codeSnippet: `from scipy import stats

# 1) 동전 100회 중 앞면 62회 (H0: p = 0.5)
res_binom = stats.binomtest(k=62, n=100, p=0.5, alternative='two-sided')

# 2) 단일 모평균 Z-통계량 z_obs = 1.85
p_right = stats.norm.sf(1.85)
p_two   = 2 * stats.norm.sf(abs(1.85))`,
    resultTable: {
      id: 'quiz-hyp-table-02',
      title: '이항검정 및 Z-통계량 단측/양측 p-value 비교',
      sourceLibrary: 'scipy',
      columns: ['검정 항목', 'p-value', '비고'],
      rows: [
        ['binomtest(k=62, n=100, two-sided)', 0.0210, '정확 이항검정'],
        ['Z=1.85 우측 단측 (norm.sf)', 0.0322, 'H₁: μ > μ₀'],
        ['Z=1.85 양측 (2 * norm.sf)', 0.0643, 'H₁: μ ≠ μ₀'],
      ],
      interpretationPoints: [
        '동일한 Z = 1.85에서 양측 p-value(0.0643)는 단측 p-value(0.0322)의 정확히 2배입니다.',
        '이항검정 p = 0.0210 < 0.05이므로 동전이 공정하다는 H₀를 기각합니다.',
      ],
    },
    options: [
      '동전이 공정하다는 이항검정(p=0.0210)에서 α=0.05 기준으로 귀무가설을 기각하지 못한다.',
      'Z = 1.85의 양측검정 p-value는 0.0643으로 단측검정(0.0322)의 2배이며, 양측검정 기준(α=0.05)으로는 H₀를 기각할 수 없다.',
      'stats.norm.sf(1.85)는 누적확률 P(Z ≤ 1.85)를 반환한다.',
      'Z = 1.85 결과에서 양측검정이 더 보수적이므로 사전에 양측으로 정했어도 결과를 보고 단측으로 바꿔 기각해야 한다.',
      'binomtest는 대표본 정규근사만 수행하므로 n=100에서 오차가 크다.',
    ],
    correctIndex: 1,
    formulaLatex: String.raw`p\text{-value}_{\text{two-sided}} = 2 \cdot P(Z \ge |z_{\text{obs}}|) = 2 \times 0.0322 \approx 0.0643`,
    explanation: String.raw`표에서 ` + '`Z = 1.85`' + String.raw`일 때 우측 단측 ` + '`norm.sf(1.85) = 0.0322`' + String.raw`이고, 양측 ` + '`p-value`' + String.raw`는 그 2배인 ` + '`0.0643`' + String.raw`($\ge 0.05$)입니다. 따라서 사전에 양측검정으로 설계했다면 $\alpha = 0.05$에서 $H_0$를 기각할 수 없습니다.`,
    optionExplanations: [
      '오답: binomtest p-value가 0.0210 < 0.05이므로 H₀: p=0.5를 기각합니다.',
      '정답: 양측 p-value(0.0643) = 2 × 단측 p-value(0.0322) 관계와 α=0.05 양측 기준 기각 불가 결론이 정확합니다.',
      '오답: sf(Survival Function)는 1 - cdf로, P(Z > 1.85) 즉 상측 꼬리확률을 반환합니다.',
      '오답: 데이터를 본 후 사후적으로 단측검정으로 바꾸는 것은 p-hacking으로 엄격히 금지됩니다.',
      '오답: binomtest는 근사가 아니라 이항분포를 직접 계산하는 정확검정(Exact Test)입니다.',
    ],
  },
];
