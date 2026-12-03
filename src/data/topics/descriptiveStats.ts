import type { Topic } from '@/types/content';

export const descriptiveStatsTopic: Topic = {
  id: 'descriptive-stats',
  order: 1,
  subject: 'statistics',
  category: 'descriptive',
  title: '기술통계와 분포의 기초',
  titleEn: 'Descriptive Statistics & Probability Distributions',
  summary:
    '중심경향치(평균·중앙값), 산포도(표본분산·표준편차), 분포의 형태(왜도·첨도), 그리고 정규분포 및 표준화 변환의 핵심 원리와 Python 계산법을 정리합니다.',
  tags: ['평균·분산', '자유도 n-1', '왜도·첨도', '정규분포', 'Shapiro-Wilk'],
  theory: {
    overview: String.raw`기술통계(Descriptive Statistics)는 관측된 데이터의 특성을 요약·시각화하여 모집단 추론의 기반을 마련하는 단계입니다. 중심 위치(평균 $\bar{x}$, 중앙값)와 퍼짐 정도(분산 $s^2$, IQR)뿐만 아니라, 모수 검정 적용 전 정규성(Normality) 여부를 파악하기 위해 왜도(Skewness)와 첨도(Kurtosis)를 함께 확인합니다.`,
    keyPoints: [
      String.raw`표본분산 $s^2$은 모분산의 불편추정량(Unbiased Estimator)이 되도록 분모에 $n$ 대신 자유도 $n - 1$을 사용합니다 (Bessel's Correction).`,
      String.raw`이상치(Outlier)가 존재하는 비대칭 분포에서는 평균보다 중앙값(Median)과 사분위수 범위($\text{IQR} = Q_3 - Q_1$)가 더 강건한(Robust) 요약치입니다.`,
      String.raw`정규분포 $N(\mu, \sigma^2)$의 좌우 대칭 기준 왜도(Skewness)는 $0$이며, 초과 첨도(Excess Kurtosis)는 $0$입니다(scipy 기본값 ` + '`fisher=True`' + String.raw`).`,
      String.raw`임의의 정규분포는 $Z$-표준화를 통해 표준정규분포 $N(0, 1)$로 변환되며, $\pm 1\sigma, \pm 2\sigma, \pm 3\sigma$ 구간에 각각 약 $68.27\%, 95.45\%, 99.73\%$의 데이터가 포함됩니다.`,
    ],
    formulas: [
      {
        id: 'sample-variance',
        label: '표본분산과 표본표준편차 (Sample Variance & SD)',
        latex: String.raw`s^2 = \frac{1}{n - 1}\sum_{i=1}^{n}(x_i - \bar{x})^2, \quad s = \sqrt{s^2}`,
        description:
          '표본평균을 추정한 뒤 잔차의 합이 0이 되는 제약으로 인해 자유도 1이 소모되므로 n-1로 나눕니다. Python에서 numpy는 기본 ddof=0, pandas는 기본 ddof=1입니다.',
        variables: [
          { symbol: String.raw`n`, meaning: '표본 크기 (Sample size)' },
          { symbol: String.raw`\bar{x}`, meaning: '표본평균 (Sample mean)' },
          { symbol: String.raw`n-1`, meaning: '자유도 (Degrees of Freedom, ddof=1)' },
        ],
      },
      {
        id: 'skewness-kurtosis',
        label: '왜도(Skewness)와 초과 첨도(Excess Kurtosis)',
        latex: String.raw`g_1 = \frac{\frac{1}{n}\sum (x_i - \bar{x})^3}{s^3}, \quad g_2 = \frac{\frac{1}{n}\sum (x_i - \bar{x})^4}{s^4} - 3`,
        description:
          '양의 왜도(g₁ > 0)는 오른쪽 꼬리가 긴 분포(평균 > 중앙값), 양의 초과 첨도(g₂ > 0)는 정규분포보다 뾰족하고 꼬리가 두꺼운(Heavy-tailed) 분포를 의미합니다.',
      },
      {
        id: 'z-score-normal',
        label: '정규분포 확률밀도함수 및 표준화 (Z-score)',
        latex: String.raw`f(x) = \frac{1}{\sqrt{2\pi}\sigma}\exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right), \quad Z = \frac{X - \mu}{\sigma} \sim N(0, 1)`,
        description:
          '단위가 서로 다른 변수를 평균 0, 표준편차 1인 표준정규분포 척도로 변환해 비교할 때 사용합니다.',
      },
    ],
    assumptions: [
      'NumPy `np.std(x)` / `np.var(x)`는 모표준편차(`ddof=0`)가 기본값이므로, 표본표준편차 계산 시 반드시 `ddof=1`을 명시해야 합니다(Pandas `.std()`는 기본 `ddof=1`).',
      'Shapiro-Wilk 정규성 검정은 표본 크기가 너무 크면(예: n > 5,000) 미세한 차이에도 귀무가설(정규성)을 기각하므로 Q-Q Plot과 왜도·첨도를 함께 확인해야 합니다.',
      '범주형 명목 변수에는 평균이나 표준편차를 적용할 수 없으며 빈도와 최빈값(Mode)을 사용합니다.',
    ],
    examTraps: [
      {
        id: 'trap-desc-ddof',
        title: 'NumPy vs Pandas 표준편차 ddof 기본값 함정',
        trap: '`np.std(x)`와 `pd.Series(x).std()`가 항상 동일한 표본표준편차를 반환한다고 생각합니다.',
        correction:
          'NumPy는 `ddof=0`(모표준편차, 분모 $n$)이 기본값이고, Pandas는 `ddof=1`(표본표준편차, 분모 $n-1$)이 기본값입니다. 표본표준편차를 구할 때는 `np.std(x, ddof=1)`을 명시해야 합니다.',
      },
      {
        id: 'trap-desc-kurtosis',
        title: '첨도 기준값(0 vs 3) 혼동 함정',
        trap: '정규분포의 첨도는 항상 3이므로 초과 첨도가 0이면 납작한 분포(Platykurtic)라고 오해합니다.',
        correction:
          'Pearson 첨도 기준 정규분포는 3이지만, `scipy.stats.kurtosis` 기본값(`fisher=True`)은 $-3$을 뺀 **초과 첨도(Excess Kurtosis)**를 반환하므로 정규분포 기준이 $0$입니다.',
      },
      {
        id: 'trap-desc-shapiro-n',
        title: 'Shapiro-Wilk 검정의 대표본 과민 반응 함정',
        trap: '표본이 $n = 10,000$일 때 Shapiro-Wilk $p < 0.05$가 나오면 무조건 비모수 검정만 써야 한다고 단정합니다.',
        correction:
          'Shapiro-Wilk는 표본이 매우 클수록 사소한 정규성 이탈도 유의하게 판정합니다. 대표본에서는 Q-Q Plot, 왜도·초과첨도, 중심극한정리(CLT)를 함께 고려해야 합니다.',
      },
      {
        id: 'trap-desc-cdf-ppf',
        title: 'stats.norm.cdf vs stats.norm.ppf 함수 혼동',
        trap: '유의수준에 따른 $Z$-임계값을 구할 때 `stats.norm.cdf(0.975)`를 호출합니다.',
        correction:
          '`cdf(x)`는 값 $x$ 이하의 **누적확률**을 구하고, `ppf(q)`는 누적확률 $q$에 해당하는 **분위수(임계값)**를 역산합니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-desc-center-spread',
        leftLabel: '평균 & 표준편차 (Mean & SD)',
        rightLabel: '중앙값 & IQR (Median & IQR)',
        difference:
          '평균과 표준편차는 모든 관측치의 값 크기를 반영해 이상치에 민감하지만, 중앙값과 $\\text{IQR} = Q_3 - Q_1$은 순위·백분위 기반이라 이상치에 강건(Robust)합니다.',
        whenToUse:
          '대칭·정규분포 자료에는 평균·표준편차를, 소득·체류시간 등 치우친 분포나 이상치가 있는 자료에는 중앙값·IQR을 보고합니다.',
      },
      {
        id: 'nuance-desc-skew-kurt',
        leftLabel: '왜도 (Skewness, $g_1$)',
        rightLabel: '초과 첨도 (Excess Kurtosis, $g_2$)',
        difference:
          '왜도는 분포의 **좌우 비대칭 방향**(3차 적률)을 측정하고, 첨도는 정규분포 대비 **꼬리 두께와 중심 뾰족함**(4차 적률)을 측정합니다.',
        whenToUse:
          '치우침 방향(평균과 중앙값 대소 비교)은 왜도로, 극단치 발생 빈도(Heavy-tail 여부)는 초과 첨도로 진단합니다.',
      },
      {
        id: 'nuance-desc-cdf-ppf',
        leftLabel: '누적분포함수 (`norm.cdf`)',
        rightLabel: '백분위수 함수 (`norm.ppf`)',
        difference:
          '`cdf(z)`는 관측치/통계량 $z$를 입력받아 누적확률 $P(Z \\le z)$를 반환하며, `ppf(q)`는 확률 $q \\in (0, 1)$를 입력받아 경계값 $z_q$를 반환하는 역함수입니다.',
        whenToUse:
          '$p$-value나 구간 확률 계산에는 `cdf`(또는 `sf`)를, 신뢰구간 임계값($z_{0.025} \\approx 1.96$) 계산에는 `ppf`를 사용합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'desc-pandas-numpy',
        title: '기술통계량 및 표본표준편차 (ddof 차이 주의)',
        library: 'pandas',
        description: 'Pandas describe()와 NumPy ddof=1 설정 비교',
        code: `import numpy as np
import pandas as pd

scores = pd.Series([68, 74, 79, 82, 85, 88, 91, 95, 76, 84])

print(scores.describe())
print(f"Pandas std (ddof=1): {scores.std():.4f}")
print(f"NumPy  std (ddof=0): {np.std(scores, ddof=0):.4f}")
print(f"NumPy  std (ddof=1): {np.std(scores, ddof=1):.4f}")
print(f"IQR: {scores.quantile(0.75) - scores.quantile(0.25):.4f}")`,
        notes: [
          '시험에서 표본표준편차(s)를 요구할 때 np.std(x)만 호출하면 ddof=0으로 계산되어 오답이 됩니다.',
        ],
      },
      {
        id: 'desc-scipy-normality',
        title: '왜도·첨도·정규성 검정 및 정규분포 확률 계산',
        library: 'scipy',
        description: 'scipy.stats를 이용한 분포 형태 파악과 Shapiro-Wilk 검정',
        code: `from scipy import stats

data = [68, 74, 79, 82, 85, 88, 91, 95, 76, 84]

# 편향 보정 왜도·초과첨도 (bias=False 권장)
skew_val = stats.skew(data, bias=False)
kurt_val = stats.kurtosis(data, fisher=True, bias=False)

# 정규성 검정 (H0: 데이터가 정규분포를 따른다)
stat_w, p_val = stats.shapiro(data)
print(f"Skewness={skew_val:.4f}, Excess Kurtosis={kurt_val:.4f}")
print(f"Shapiro-Wilk W={stat_w:.4f}, p-value={p_val:.4f}")

# 표준정규분포 누적확률 P(Z <= 1.96) 및 상위 2.5% 임계값
prob = stats.norm.cdf(1.96, loc=0, scale=1)
crit = stats.norm.ppf(0.975, loc=0, scale=1)
print(f"P(Z <= 1.96)={prob:.4f}, z_0.025={crit:.4f}")`,
        notes: [
          'stats.norm.cdf(x)는 누적확률 P(X <= x), stats.norm.ppf(q)는 누적확률 q에 해당하는 분위수(역함수)를 반환합니다.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'desc-summary-table',
        title: '기술통계 및 정규성 검정 결과 요약표 예시',
        sourceLibrary: 'scipy',
        description: '표본 크기 n = 30인 공정 측정 데이터에 대한 요약 및 정규성 진단 결과입니다.',
        columns: ['지표 (Metric)', '값 (Value)', '비고 / 기준'],
        rows: [
          ['Mean (표본평균)', 82.20, '중심 위치'],
          ['Median (중앙값)', 83.00, 'Mean < Median (약한 좌편향)'],
          ['Std (ddof=1)', 8.05, '표본표준편차'],
          ['Skewness', -0.214, '|Skewness| < 2 (대칭에 가까움)'],
          ['Excess Kurtosis', -0.682, '정규분포(0) 대비 완만한 봉우리'],
          ['Shapiro-Wilk W', 0.974, '검정통계량 W'],
          ['Shapiro-Wilk p-value', 0.6512, 'p > 0.05 → 정규성 기각 불가'],
        ],
        interpretationPoints: [
          'Shapiro-Wilk 검정의 귀무가설(H₀)은 "표본이 정규분포에서 추출되었다"이므로, p-value = 0.6512 > 0.05일 때 정규성을 만족한다고 해석합니다.',
          '왜도(-0.214)와 초과 첨도(-0.682)가 모두 0 부근에 있어 심각한 비대칭이나 극단적 첨도가 없음을 뒷받침합니다.',
        ],
      },
    ],
  },
};
