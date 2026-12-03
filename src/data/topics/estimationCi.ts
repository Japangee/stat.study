import type { Topic } from '@/types/content';

export const estimationCiTopic: Topic = {
  id: 'estimation-ci',
  order: 2,
  subject: 'statistics',
  category: 'estimation',
  title: '추정과 신뢰구간',
  titleEn: 'Sampling Distribution, CLT & Confidence Intervals',
  summary:
    '표본평균의 표집분포와 중심극한정리(CLT), 모분산 미지 시 t-분포 기반 모평균 신뢰구간, 모비율 신뢰구간 및 표본크기 결정 공식을 다룹니다.',
  tags: ['중심극한정리', '표준오차', '신뢰구간', 't-분포', '모비율 추정'],
  theory: {
    overview: String.raw`점추정(Point Estimation)은 단일 값으로 모수를 추정하므로 추정의 불확실성을 표현하지 못합니다. 구간추정(Interval Estimation)은 표집분포의 표준오차(Standard Error)를 활용하여 모수가 포함될 것으로 기대되는 신뢰구간(Confidence Interval)과 오차한계(Margin of Error)를 제시합니다.`,
    keyPoints: [
      String.raw`중심극한정리(Central Limit Theorem): 모집단 분포가 정규분포가 아니더라도 표본 크기 $n$이 충분히 크면(보통 $n \ge 30$) 표본평균 $\bar{X}$의 분포는 근사적으로 $N(\mu, \sigma^2/n)$을 따릅니다.`,
      String.raw`표준편차($s$)는 개별 관측치의 산포도이고, 표준오차($\text{SE} = s / \sqrt{n}$)는 표본평균의 산포도입니다. 표본 크기 $n$이 4배가 되면 표준오차와 신뢰구간의 폭은 $1/2$로 줄어듭니다.`,
      String.raw`모분산 $\sigma^2$을 모르고 표본표준편차 $s$를 대신 사용할 때는 정규분포($Z$)가 아니라 자유도 $df = n - 1$인 스튜던트 $t$-분포를 사용합니다.`,
      String.raw`95% 신뢰구간의 올바른 해석: "모수가 이 구간 안에 들어갈 확률이 95%"가 아니라, "동일한 방식으로 반복 표집해 신뢰구간을 구할 때 그중 약 95%의 구간이 참 모수를 포함한다"입니다.`,
    ],
    formulas: [
      {
        id: 'ci-mean-t',
        label: '모평균 신뢰구간 (모분산 σ² 미지, t-분포)',
        latex: String.raw`\bar{x} \pm t_{\alpha/2,\, n-1} \cdot \frac{s}{\sqrt{n}}`,
        description:
          '실무와 시험에서 모분산은 대부분 알려지지 않으므로 표본표준편차 s와 자유도 n-1의 t-임계값을 사용합니다.',
        variables: [
          { symbol: String.raw`\bar{x}`, meaning: '표본평균' },
          { symbol: String.raw`t_{\alpha/2,\, n-1}`, meaning: '자유도 n-1인 t-분포의 상측 α/2 분위수' },
          { symbol: String.raw`s / \sqrt{n}`, meaning: '표본평균의 표준오차 (Standard Error, SE)' },
        ],
      },
      {
        id: 'ci-proportion',
        label: '모비율 신뢰구간 (Wald 대표본 근사)',
        latex: String.raw`\hat{p} \pm z_{\alpha/2} \sqrt{\frac{\hat{p}(1 - \hat{p})}{n}}`,
        description:
          '이항분포의 정규근사 조건(n p̂ >= 5 및 n(1 - p̂) >= 5)을 만족할 때 사용하며, 소표본에서는 Wilson 구간이 더 정확합니다.',
      },
      {
        id: 'sample-size-mean',
        label: '목표 오차한계 E를 위한 최소 표본 크기',
        latex: String.raw`n \ge \left(\frac{z_{\alpha/2}\,\sigma}{E}\right)^2`,
        description:
          '허용 오차한계(Margin of Error) E 이하로 모평균을 추정하기 위해 필요한 표본 크기를 산정하며, 계산 결과는 항상 올림(ceil) 처리합니다.',
      },
    ],
    assumptions: [
      '단순무작위추출(SRS)로 표본이 독립적으로 추출되어야 합니다.',
      '신뢰수준(예: 95% → 99%)을 높이면 임계값이 커져 신뢰구간의 폭이 넓어집니다(정확도와 정밀도의 트레이드오프).',
      'scipy.stats.t.interval(confidence, df, loc, scale)에서 scale 파라미터에는 표준편차 s가 아니라 반드시 표준오차 SE = s / sqrt(n)를 전달해야 합니다.',
    ],
    examTraps: [
      {
        id: 'trap-est-scale-se',
        title: '`t.interval`의 `scale` 인자에 표준편차 `s` 입력 실수',
        trap: '`stats.t.interval(0.95, df=n-1, loc=mean, scale=np.std(x, ddof=1))`처럼 표본표준편차 $s$를 그대로 넣습니다.',
        correction:
          '신뢰구간의 `scale`은 개별 관측치의 표준편차 $s$가 아니라 **표본평균의 표준오차** $\\text{SE} = s / \\sqrt{n}$ (`stats.sem(x)`)을 전달해야 합니다.',
      },
      {
        id: 'trap-est-ci-prob',
        title: '95% 신뢰구간의 빈도주의 해석 오류',
        trap: '계산된 95% 신뢰구간 $[49.87, 51.85]$에 대해 "모평균 $\\mu$가 이 구간 안에 존재할 확률이 95%다"라고 해석합니다.',
        correction:
          '모수 $\\mu$는 고정된 상수이므로 이미 구해진 특정 구간에 대해 확률을 말할 수 없고, "동일 방식으로 반복 표집해 만든 구간 중 약 95%가 참 모수를 포함한다"가 맞습니다.',
      },
      {
        id: 'trap-est-sample-ceil',
        title: '최소 표본 크기 계산 시 반올림(`round`) 함정',
        trap: '$n \\ge 96.04$가 나오면 가장 가까운 정수인 $96$명으로 반올림합니다.',
        correction:
          '허용 오차한계 $E$ **이하** 조건을 만족하려면 $96$명은 부족하므로 항상 **올림**(`math.ceil`)하여 $97$명 이상을 확보해야 합니다.',
      },
      {
        id: 'trap-est-clt-raw',
        title: '중심극한정리(CLT) 대상 착각',
        trap: '표본 크기 $n \\ge 30$이면 표본 내 개별 데이터 분포 자체가 정규분포로 변한다고 생각합니다.',
        correction:
          '중심극한정리는 개별 데이터가 아니라 **표본평균($\\bar{X}$)의 표집분포**가 대표본에서 정규분포에 근사한다는 정리입니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-est-sd-se',
        leftLabel: '표준편차 (SD, $s$)',
        rightLabel: '표준오차 (SE, $s / \\sqrt{n}$)',
        difference:
          '표준편차는 모집단·표본 내 **개별 관측치들이 평균으로부터 흩어진 정도**이고, 표준오차는 **표본평균 추정치의 변동성**입니다.',
        whenToUse:
          '데이터의 자연스러운 산포를 설명할 때는 SD를, 모평균 추정의 정밀도·신뢰구간·가설검정 분모를 계산할 때는 SE를 사용합니다.',
      },
      {
        id: 'nuance-est-t-z',
        leftLabel: '$t$-분포 신뢰구간 ($\\sigma$ 미지)',
        rightLabel: '$Z$-분포 신뢰구간 ($\\sigma$ 기지)',
        difference:
          '$\\sigma$를 몰라 표본표준편차 $s$로 대체하면 추가 불확실성 때문에 꼬리가 두꺼운 $t(df=n-1)$ 분포를 쓰며, $n$이 커질수록 $Z$에 수렴합니다.',
        whenToUse:
          '모표준편차가 문제에서 명확히 주어진 경우에만 $Z$-임계값을 사용하고, 표본에서 $s$를 추정한 실무/시험 상황에서는 $t$-분포를 사용합니다.',
      },
      {
        id: 'nuance-est-wald-wilson',
        leftLabel: 'Wald 모비율 구간 (`normal`)',
        rightLabel: 'Wilson 모비율 구간 (`wilson`)',
        difference:
          'Wald 구간은 단순 정규근사라 소표본이나 $\\hat{p}$가 0 또는 1에 가까울 때 0~1 범위를 벗어나거나 포함률이 떨어지지만, Wilson 구간은 소표본에서도 안정적입니다.',
        whenToUse:
          '$n\\hat{p} \\ge 5$ 및 $n(1-\\hat{p}) \\ge 5$를 충분히 넘기면 두 구간이 유사하나, 경계 조건이거나 소표본이면 `method="wilson"`을 권장합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'ci-scipy-mean',
        title: '모평균 95% 신뢰구간 계산 (t-분포 vs 대표본 정규근사)',
        library: 'scipy',
        description: 'scipy.stats.t.interval 및 stats.sem 활용',
        code: `import numpy as np
from scipy import stats

sample = np.array([51.2, 49.8, 52.4, 50.5, 48.9, 53.1, 51.0, 50.2, 52.0, 49.5])
n = len(sample)
mean = np.mean(sample)
se = stats.sem(sample)  # ddof=1 기준 s / sqrt(n)

# 95% 신뢰구간 (모분산 미지 -> t-분포)
ci_t = stats.t.interval(confidence=0.95, df=n - 1, loc=mean, scale=se)

# 참고: 모표준편차 sigma=1.5를 안다고 가정할 때 (Z-분포)
ci_z = stats.norm.interval(confidence=0.95, loc=mean, scale=1.5 / np.sqrt(n))

print(f"Mean={mean:.3f}, SE={se:.4f}")
print(f"95% CI (t): ({ci_t[0]:.4f}, {ci_t[1]:.4f})")
print(f"95% CI (Z): ({ci_z[0]:.4f}, {ci_z[1]:.4f})")`,
        notes: [
          '구버전 scipy에서는 confidence 대신 alpha 파라미터를 사용했으나 최신 scipy(1.10+)에서는 confidence=0.95를 사용합니다.',
        ],
      },
      {
        id: 'ci-statsmodels-prop',
        title: '모비율 신뢰구간 (Wald vs Wilson)',
        library: 'statsmodels',
        description: 'proportion_confint를 이용한 모비율 95% 신뢰구간',
        code: `from statsmodels.stats.proportion import proportion_confint

# 200명 중 136명 찬성 (p_hat = 0.68)
count, nobs = 136, 200

ci_wald = proportion_confint(count, nobs, alpha=0.05, method='normal')
ci_wilson = proportion_confint(count, nobs, alpha=0.05, method='wilson')

print(f"Wald 95% CI  : ({ci_wald[0]:.4f}, {ci_wald[1]:.4f})")
print(f"Wilson 95% CI: ({ci_wilson[0]:.4f}, {ci_wilson[1]:.4f})")`,
      },
    ],
    resultTables: [
      {
        id: 'ci-comparison-table',
        title: '모평균 신뢰수준별 신뢰구간 비교 (n = 10, x̄ = 50.86, s = 1.38)',
        sourceLibrary: 'scipy',
        description: '동일한 표본에서 신뢰수준(90%, 95%, 99%) 변화에 따른 임계값과 구간 폭 비교입니다.',
        columns: ['신뢰수준', 't 임계값 (df=9)', '하한 (Lower)', '상한 (Upper)', '구간 폭 (Width)'],
        rows: [
          ['90% (α=0.10)', 1.8331, 50.059, 51.661, 1.602],
          ['95% (α=0.05)', 2.2622, 49.872, 51.848, 1.976],
          ['99% (α=0.01)', 3.2498, 49.441, 52.279, 2.838],
        ],
        interpretationPoints: [
          '신뢰수준이 90% → 95% → 99%로 높아질수록 t 임계값이 커지며 신뢰구간 폭이 넓어집니다.',
          '95% 신뢰구간 (49.872, 51.848)에는 기준값 50.0이 포함되어 있으므로, 양측검정 유의수준 0.05에서 H₀: μ = 50을 기각할 수 없습니다.',
        ],
      },
    ],
  },
};
