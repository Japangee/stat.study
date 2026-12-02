import type { Topic } from '@/types/content';

export const estimationCiTopic: Topic = {
  id: 'estimation-ci',
  order: 2,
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
