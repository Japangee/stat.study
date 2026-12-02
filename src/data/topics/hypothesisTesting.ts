import type { Topic } from '@/types/content';

export const hypothesisTestingTopic: Topic = {
  id: 'hypothesis-testing',
  order: 3,
  category: 'hypothesis',
  title: '가설검정의 원리',
  titleEn: 'Principles of Hypothesis Testing & Statistical Power',
  summary:
    '귀무가설(H₀)과 대립가설(H₁) 설정, 제1종·제2종 오류(α, β), 검정력(1-β), p-value의 정확한 의미, 양측·단측 검정 구분을 정리합니다.',
  tags: ['귀무가설', 'p-value', '1종·2종 오류', '검정력', '기각역'],
  theory: {
    overview: String.raw`통계적 가설검정(Hypothesis Testing)은 기존 주장이나 기준 상태를 귀무가설($H_0$)로 두고, 표본 데이터가 $H_0$ 하에서 얼마나 희귀하게 관측되는지(p-value)를 확률적으로 평가하여 대립가설($H_1$) 채택 여부를 결정하는 추론 절차입니다.`,
    keyPoints: [
      String.raw`귀무가설($H_0$)은 항상 등호($=, \le, \ge$)를 포함하며, 입증하고자 하는 새로운 효과나 차이는 대립가설($H_1$)에 배치합니다.`,
      String.raw`p-value는 "귀무가설 $H_0$가 참이라는 가정하에, 현재 표본에서 관측된 검정통계량 이상으로 극단적인 결과가 나올 확률"입니다. (주의: $H_0$가 참일 확률 $P(H_0 \mid \text{data})$가 아닙니다!)`,
      String.raw`제1종 오류($\alpha$, Type I Error)는 참인 $H_0$를 기각하는 오류이며, 제2종 오류($\beta$, Type II Error)는 거짓인 $H_0$를 기각하지 못하는 오류입니다. 표본 크기 $n$이 고정되어 있을 때 $\alpha$를 낮추면 $\beta$가 증가합니다.`,
      String.raw`검정력($\text{Power} = 1 - \beta$)은 실제로 차이가 존재할 때 이를 올바르게 탐지할 확률로, 표본 크기 $n$ 증가, 효과크기(Effect Size) 증가, 유의수준 $\alpha$ 상향 시 함께 커집니다.`,
    ],
    formulas: [
      {
        id: 'decision-rule-pvalue',
        label: 'p-value 기반 의사결정 및 검정력 관계',
        latex: String.raw`\text{Reject } H_0 \iff p\text{-value} < \alpha, \qquad \text{Power} = 1 - \beta = P(\text{Reject } H_0 \mid H_1 \text{ is true})`,
        description:
          'p-value가 사전에 정한 유의수준 α(예: 0.05)보다 작으면 귀무가설을 기각하고 통계적으로 유의하다고 결론 내립니다.',
      },
      {
        id: 'z-test-stat',
        label: '단일모평균 Z-검정 통계량 및 양측 p-value',
        latex: String.raw`Z = \frac{\bar{X} - \mu_0}{\sigma / \sqrt{n}}, \qquad p\text{-value}_{\text{two-sided}} = 2 \cdot P(Z \ge |z_{\text{obs}}|)`,
        description:
          '단측검정(우측 H₁: μ > μ₀)의 p-value는 P(Z >= z_obs)이며, 동일한 검정통계량에서 양측검정 p-value는 단측검정의 2배입니다.',
        variables: [
          { symbol: String.raw`\mu_0`, meaning: '귀무가설 하의 모평균 기준값' },
          { symbol: String.raw`\alpha`, meaning: '유의수준 (제1종 오류 최대 허용 한계)' },
          { symbol: String.raw`\beta`, meaning: '제2종 오류 확률' },
        ],
      },
    ],
    assumptions: [
      '유의수준 α와 검정 방향(양측 vs 단측)은 데이터를 보기 전에 사전에 결정해야 합니다(p-hacking 방지).',
      'p-value가 매우 작더라도(통계적 유의성) 표본 크기가 매우 크면 실질적 의미가 없는 차이일 수 있으므로 효과크기(Cohen’s d 등)와 신뢰구간을 함께 확인해야 합니다.',
      '"H₀를 기각할 수 없다"는 결론은 "H₀가 참임을 증명했다"는 뜻이 아니라, H₀를 기각할 충분한 증거가 부족하다는 의미입니다.',
    ],
  },
  python: {
    snippets: [
      {
        id: 'hyp-binom-and-pvalue',
        title: '이항검정 및 Z-통계량 양측/단측 p-value 계산',
        library: 'scipy',
        description: 'scipy.stats.binomtest와 정규분포 생존함수(sf)를 활용한 p-value 계산',
        code: `from scipy import stats

# 1. 이항검정: 동전 100회 중 앞면 62회 (H0: p = 0.5, 양측검정)
res = stats.binomtest(k=62, n=100, p=0.5, alternative='two-sided')
print(f"Binomial p-value = {res.pvalue:.4f}")

# 2. Z-검정 통계량으로부터 p-value 직접 계산 (z_obs = 2.15)
z_obs = 2.15
p_right = stats.norm.sf(z_obs)            # 우측 단측: P(Z >= 2.15)
p_two = 2 * stats.norm.sf(abs(z_obs))     # 양측: 2 * P(Z >= |2.15|)
print(f"Right-tailed p={p_right:.4f}, Two-sided p={p_two:.4f}")`,
        notes: [
          '1 - stats.norm.cdf(z) 대신 stats.norm.sf(z)(Survival Function)를 사용하면 극단값에서 부동소수점 정밀도 손실을 줄일 수 있습니다.',
        ],
      },
      {
        id: 'hyp-power-analysis',
        title: '검정력(Power) 및 필요 표본 크기 산출',
        library: 'statsmodels',
        description: 'TTestIndPower를 이용한 독립표본 t-검정 검정력 및 표본 크기 계산',
        code: `from statsmodels.stats.power import TTestIndPower

analysis = TTestIndPower()

# 효과크기 d=0.5, alpha=0.05, 목표 검정력=0.80일 때 집단당 필요 표본 수
n_required = analysis.solve_power(
    effect_size=0.5,
    alpha=0.05,
    power=0.80,
    alternative='two-sided',
)
# 집단당 n=30일 때의 실제 검정력 계산
achieved_power = analysis.power(effect_size=0.5, nobs1=30, alpha=0.05)

print(f"Required n per group: {n_required:.2f} -> {int(-(-n_required // 1))}명")
print(f"Power at n=30: {achieved_power:.4f}")`,
      },
    ],
    resultTables: [
      {
        id: 'hyp-error-matrix-table',
        title: '가설검정 의사결정 오류 및 검정력 요약표',
        sourceLibrary: 'statsmodels',
        description: '실제 모집단 상태(H₀ 참 vs H₁ 참)와 통계적 의사결정의 4가지 조합입니다.',
        columns: ['판정 \\ 실제 상태', 'H₀가 참 (효과 없음)', 'H₁이 참 (효과 있음)'],
        rows: [
          ['H₀ 기각 안 함', '올바른 결정 (신뢰수준 1 - α)', '제2종 오류 (β)'],
          ['H₀ 기각 (유의함)', '제1종 오류 (유의수준 α)', '올바른 결정 (검정력 1 - β)'],
        ],
        interpretationPoints: [
          '신약 임상시험에서 효과가 없는 약을 효과 있다고 승인하는 오류는 제1종 오류(α)이며, 실제 효과가 있는 약을 놓치는 오류는 제2종 오류(β)입니다.',
          '사전 표본수 산정(Power Analysis)은 보통 α = 0.05, Power(1 - β) = 0.80(즉 β = 0.20)을 기준으로 설정합니다.',
        ],
      },
    ],
  },
};
