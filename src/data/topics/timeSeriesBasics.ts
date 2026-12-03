import type { Topic } from '@/types/content';

export const timeSeriesBasicsTopic: Topic = {
  id: 'time-series-basics',
  order: 14,
  subject: 'statistics',
  category: 'timeseries',
  title: '시계열 분석 기초 (정상성 · ADF · ARIMA)',
  titleEn: 'Time Series Basics: Stationarity, ADF Test & ARIMA',
  summary:
    '약정상성(Weak Stationarity) 조건과 차분·로그변환, ADF 단위근 검정의 귀무가설 방향, 자기상관함수(ACF)와 편자기상관함수(PACF) 절단 패턴을 이용한 AR·MA·ARMA·ARIMA 차수 식별 및 statsmodels 결과표 해석을 다룹니다.',
  tags: ['정상성', '차분', 'ADF 검정', 'ACF·PACF', 'AR·MA', 'ARIMA', 'Ljung-Box'],
  theory: {
    overview: String.raw`시계열 데이터는 관측치가 시간 순서에 따라 서로 자기상관(Autocorrelation)을 가지므로 일반 회귀의 독립성 가정이 깨집니다. 안정적인 예측 모형(AR, MA, ARIMA)을 구축하려면 먼저 시계열의 통계적 특성이 시간에 따라 변하지 않는 **정상성(Stationarity)**을 확보해야 하며, 이를 **ADF 단위근 검정**과 **ACF/PACF 도표**로 진단합니다.`,
    keyPoints: [
      String.raw`**약정상성(Weak Stationarity) 3대 조건:** (1) 평균이 일정($E[Y_t] = \mu$), (2) 분산이 유한하고 일정($\text{Var}(Y_t) = \sigma^2$), (3) 두 시점의 자기공분산이 시점 $t$가 아니라 **시차(Lag, $h$)**에만 의존($\text{Cov}(Y_t, Y_{t-h}) = \gamma(h)$).`,
      String.raw`**비정상 시계열 정상화:** 분산이 시간에 따라 커지는 이분산·지수 추세에는 **로그 변환($\ln Y_t$)**을 먼저 적용하고, 평균이 변하는 추세(단위근)에는 **차분(Differencing, $\Delta Y_t = Y_t - Y_{t-1}$)**을, 주기적 계절성에는 계절차분($Y_t - Y_{t-s}$)을 적용합니다.`,
      String.raw`**ADF 단위근 검정 가설 방향 (핵심):** ` + '`adfuller`' + String.raw`의 귀무가설($H_0$)은 "**단위근이 존재한다(비정상 시계열이다)**"이고, 대립가설($H_1$)은 "**단위근이 없다(정상 시계열이다)**"입니다. 따라서 정규성/등분산 검정과 반대로 **$p < 0.05$여야 정상성 만족**입니다!`,
      String.raw`**ACF & PACF 차수 식별 패턴:** **AR($p$)**는 **PACF가 시차 $p$ 이후 절단(Cut-off)**되고 ACF가 서서히 감소(Tail-off)합니다. 반대로 **MA($q$)**는 **ACF가 시차 $q$ 이후 절단**되고 PACF가 서서히 감소합니다. **ARMA($p, q$)**는 둘 다 서서히 감소합니다.`,
    ],
    formulas: [
      {
        id: 'ts-differencing-ar-ma',
        label: '1차 차분(Differencing) 및 AR(p) · MA(q) 모형식',
        latex: String.raw`\Delta Y_t = Y_t - Y_{t-1}, \qquad \text{AR}(p): Y_t = c + \sum_{i=1}^{p}\phi_i Y_{t-i} + \varepsilon_t, \qquad \text{MA}(q): Y_t = \mu + \varepsilon_t + \sum_{j=1}^{q}\theta_j \varepsilon_{t-j}`,
        description:
          'ARIMA(p, d, q)는 d차 차분한 시계열에 자기회귀(AR p차)와 이동평균(MA q차)을 결합한 모형이며, ε_t는 평균 0, 분산 σ²인 백색잡음(White Noise)입니다.',
        variables: [
          { symbol: String.raw`p`, meaning: '자기회귀(AR) 차수 — PACF 절단 시차' },
          { symbol: String.raw`d`, meaning: '정상화를 위한 차분(Differencing) 횟수' },
          { symbol: String.raw`q`, meaning: '이동평균(MA) 차수 — ACF 절단 시차' },
        ],
      },
      {
        id: 'ts-acf-pacf',
        label: '자기상관함수 (ACF)와 편자기상관(PACF)의 의미',
        latex: String.raw`\rho_k = \frac{\text{Cov}(Y_t,\, Y_{t-k})}{\text{Var}(Y_t)} = \frac{\gamma(k)}{\gamma(0)}`,
        description:
          'ACF(ρ_k)는 중간 시차들의 간접 효과를 모두 포함한 총 상관이고, PACF(φ_kk)는 중간 시차 Y_{t-1}, ..., Y_{t-k+1}의 영향을 통제한 순수 시차 k만의 직접 상관입니다.',
      },
    ],
    assumptions: [
      '모형 적합 후 잔차(Residual)는 더 이상 예측 가능한 패턴이 남지 않은 **백색잡음(White Noise)**이어야 합니다(Ljung-Box 검정 `acorr_ljungbox` $p \\ge 0.05$여야 잔차에 자기상관 없음!).',
      '시계열 데이터에 차분을 과도하게 적용(과차분, Over-differencing)하면 오히려 분산이 커지고 인위적인 음의 자기상관(MA 단위근)이 생겨 예측력이 저하됩니다.',
      '시계열 예측 평가 시 무작위 K-fold 교차검증을 쓰면 미래 정보로 과거를 예측하는 시간 누수(Data Leakage)가 발생하므로 시간 순서를 유지하는 Train/Test 분할 또는 Walk-forward 검증을 사용해야 합니다.',
    ],
    examTraps: [
      {
        id: 'trap-ts-adf-pvalue',
        title: 'ADF 단위근 검정 $p$-value 방향을 정규성 검정과 혼동하는 함정',
        trap: '`adfuller(y)`에서 $p = 0.42 > 0.05$가 나오자 "귀무가설을 기각하지 못했으므로 정상성 가정을 만족한다"고 해석합니다.',
        correction:
          'ADF 검정의 귀무가설($H_0$)은 "정상"이 아니라 "**비정상(단위근 존재)**"입니다. 따라서 **$p < 0.05$**여야 $H_0$를 기각해 **정상 시계열**로 판정하고, $p = 0.42 \\ge 0.05$는 비정상이므로 차분이 필요합니다.',
      },
      {
        id: 'trap-ts-acf-pacf-swap',
        title: 'AR(p)와 MA(q)의 ACF·PACF 절단(Cut-off) 패턴 뒤바뀜 함정',
        trap: 'ACF가 시차 2 이후 절단되고 PACF가 서서히 감소할 때 AR(2) 모형이라고 판단합니다.',
        correction:
          '**AR($p$)**는 **PACF**가 시차 $p$에서 절단(ACF는 꼬리 감소)하고, **MA($q$)**는 **ACF**가 시차 $q$에서 절단(PACF는 꼬리 감소)합니다. (**A**CF → **M**A, **P**ACF → **A**R 순서로 기억하면 혼동을 막을 수 있습니다.)',
      },
      {
        id: 'trap-ts-diff-vs-log',
        title: '이분산(진폭 증가) 시계열에 차분만 반복하는 실수',
        trap: '시간이 지날수록 변동 폭(분산)이 커지는 지수 성장 시계열에 로그 변환 없이 차분($d$)만 계속 늘립니다.',
        correction:
          '차분은 **평균(추세)**을 제거할 뿐 진폭이 커지는 분산 비정상성을 해결하지 못합니다. 분산이 비일정할 때는 **차분 전에 먼저 로그 변환($\\ln Y_t$)**을 적용해 분산을 안정화해야 합니다.',
      },
      {
        id: 'trap-ts-ljungbox-vs-adf',
        title: 'Ljung-Box 잔차 검정과 ADF 검정의 $p$-value 기준 혼동',
        trap: 'ARIMA 적합 후 Ljung-Box 검정에서 $p = 0.65 > 0.05$가 나오자 잔차에 자기상관이 남아 모형이 불량하다고 봅니다.',
        correction:
          'Ljung-Box 검정의 $H_0$는 "잔차가 백색잡음(자기상관 없음)"이므로 **$p \\ge 0.05$**가 바람직합니다. 즉 ADF는 $p < 0.05$(정상성), Ljung-Box는 $p \\ge 0.05$(잔차 독립)가 좋은 신호입니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-ts-ar-vs-ma',
        leftLabel: 'AR($p$) — 자기회귀 모형',
        rightLabel: 'MA($q$) — 이동평균 모형',
        difference:
          'AR($p$)는 과거 자신의 값($Y_{t-1}, \\dots, Y_{t-p}$)의 선형 결합으로 현재를 설명하며 PACF가 시차 $p$에서 절단됩니다. MA($q$)는 과거 충격/오차($\\varepsilon_{t-1}, \\dots, \\varepsilon_{t-q}$)로 현재를 설명하며 ACF가 시차 $q$에서 절단됩니다.',
        whenToUse:
          'PACF만 뚜렷이 $p$에서 끊기면 AR($p$), ACF만 $q$에서 끊기면 MA($q$), 둘 다 천천히 감소하면 ARMA($p, q$)를 후보로 두고 AIC/BIC로 선택합니다.',
      },
      {
        id: 'nuance-ts-adf-ljungbox',
        leftLabel: 'ADF 단위근 검정 (`adfuller`)',
        rightLabel: 'Ljung-Box 검정 (`acorr_ljungbox`)',
        difference:
          'ADF는 모형 적합 **전** 시계열의 단위근(비정상성) 여부를 검정하며 $p < 0.05$가 목표입니다. Ljung-Box는 모형 적합 **후** 잔차가 백색잡음인지 검정하며 $p \\ge 0.05$가 목표입니다.',
        whenToUse:
          '전처리 차수 $d$를 정할 때는 `adfuller`를, 최종 ARIMA($p, d, q$) 모형의 적정성 진단은 `acorr_ljungbox`를 사용합니다.',
      },
      {
        id: 'nuance-ts-acf-pacf-lag0',
        leftLabel: 'ACF 시차 0 ($\\rho_0 = 1$)',
        rightLabel: 'ACF/PACF 시차 $k \\ge 1$',
        difference:
          '시차 0에서의 상관은 자기 자신과의 상관이라 항상 $1.0$이므로 차수 식별에서 반드시 제외해야 하며, 시차 $1$부터 신뢰구간($\\pm 1.96/\\sqrt{n}$) 밖으로 유의하게 튀어나온 지점을 봅니다.',
        whenToUse:
          'Python `acf(y)`와 `pacf(y)`는 인덱스 0에 `1.0`을 포함해 반환하므로 차수 판독 시 반드시 인덱스 `1` 이상부터 해석합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'ts-adf-diff-check',
        title: 'ADF 단위근 검정(adfuller) 및 1차 차분 후 정상성 확인',
        library: 'statsmodels',
        description: '원시계열과 1차 차분 시계열에 대한 adfuller 검정통계량, p-value, 임계값 출력',
        code: `import pandas as pd
from statsmodels.tsa.stattools import adfuller

def check_adf(series: pd.Series, name: str):
    stat, p_val, used_lag, nobs, crit_vals, _ = adfuller(series.dropna())
    print(f"[{name}] ADF={stat:.4f}, p-value={p_val:.4f}, 5% crit={crit_vals['5%']:.4f}")

# 1. 원시계열 정상성 점검 (p >= 0.05면 비정상 -> 차분 필요)
check_adf(y, "원시계열 y")

# 2. 1차 차분 후 재검정 (p < 0.05면 d=1로 정상화 완료)
y_diff = y.diff().dropna()
check_adf(y_diff, "1차 차분 y_diff")`,
        notes: [
          'adfuller 반환값 중 ADF 통계량이 5% 임계값(예: -2.89)보다 더 작은 음수이고 p-value < 0.05이면 단위근 귀무가설을 기각(정상성 확보)합니다.',
        ],
      },
      {
        id: 'ts-acf-pacf-arima',
        title: 'ACF·PACF 계산 및 ARIMA(p, d, q) 적합 · Ljung-Box 잔차 진단',
        library: 'statsmodels',
        description: '차분 시계열의 ACF/PACF 확인 후 ARIMA 적합 및 잔차 백색잡음 검증',
        code: `from statsmodels.tsa.stattools import acf, pacf
from statsmodels.tsa.arima.model import ARIMA
from statsmodels.stats.diagnostic import acorr_ljungbox

# 1. 시차 0~5의 ACF, PACF 값 계산 (인덱스 0은 항상 1.0이므로 1부터 해석)
acf_vals = acf(y_diff, nlags=5)
pacf_vals = pacf(y_diff, nlags=5)
print("ACF  (lag 1~5):", acf_vals[1:].round(3))
print("PACF (lag 1~5):", pacf_vals[1:].round(3))

# 2. 예: PACF가 lag 1에서 절단 -> AR(1) on d=1 -> ARIMA(1, 1, 0)
model = ARIMA(y, order=(1, 1, 0)).fit()
print(model.summary())

# 3. 잔차 Ljung-Box 검정 (p >= 0.05면 잔차 자기상관 없음 = 백색잡음)
lb_res = acorr_ljungbox(model.resid, lags=[10], return_df=True)
print(lb_res)`,
      },
    ],
    resultTables: [
      {
        id: 'ts-adf-table',
        title: '원시계열 vs 1차 차분 vs 로그+차분 ADF 단위근 검정 결과표 (n = 120)',
        sourceLibrary: 'statsmodels',
        description: '추세가 있는 월별 매출 시계열(5% 임계값 = -2.886)에 대한 adfuller 출력 비교입니다.',
        columns: ['시계열 변환 단계', 'ADF 통계량', '5% 임계값', 'p-value', '정상성 판정'],
        rows: [
          ['원시계열 y', -1.245, -2.886, 0.6539, '비정상 (H₀ 기각 불가 → 차분 필요)'],
          ['1차 차분 Δy (d=1)', -6.842, -2.886, 0.000001, '정상 (p < 0.05, H₀ 기각)'],
        ],
        interpretationPoints: [
          '원시계열 y는 ADF(-1.245) > 5% 임계값(-2.886)이고 p = 0.6539 ≥ 0.05이므로 단위근이 존재하는 비정상 시계열입니다.',
          '1차 차분 후 ADF(-6.842) < 5% 임계값(-2.886)이고 p = 1e-6 < 0.05이므로 d = 1에서 정상성이 확보되었습니다.',
        ],
      },
      {
        id: 'ts-acf-pacf-arima-table',
        title: '차분 시계열 ACF·PACF 시차별 값 및 ARIMA(1, 1, 0) 진단표 (n = 119, 95% 신뢰한계 ±0.180)',
        sourceLibrary: 'statsmodels',
        description: '1차 차분 후 시차 1~4의 ACF·PACF와 적합된 ARIMA(1,1,0) 요약 지표입니다.',
        columns: ['시차 (Lag) / 지표', 'ACF 값', 'PACF 값', '판단 기준 / 해석'],
        rows: [
          ['Lag 0', 1.000, 1.000, '자기상관 정의상 1.0 (차수 판독 제외)'],
          ['Lag 1', 0.680, 0.680, 'ACF·PACF 모두 신뢰한계(±0.180) 유의하게 초과'],
          ['Lag 2', 0.452, -0.041, 'ACF 지수 감소(Tail-off), PACF 급격 절단(Cut-off)'],
          ['Lag 3', 0.298, 0.025, 'ACF 서서히 감소, PACF 0 부근 유지'],
          ['Lag 4', 0.195, -0.018, '→ AR(1) 패턴 식별 → ARIMA(1, 1, 0) 적합'],
          ['ARIMA(1,1,0) ar.L1 / Ljung-Box(lag=10)', 'coef=0.684 (p=0.000)', 'LB p-value = 0.742', 'AR 계수 유의 & 잔차 백색잡음(p ≥ 0.05) 만족'],
        ],
        interpretationPoints: [
          'ACF는 0.680 → 0.452 → 0.298 → 0.195로 지수적으로 서서히 감소(Tail-off)하는 반면, PACF는 Lag 1(0.680) 이후 Lag 2(-0.041)부터 신뢰한계(±0.180) 안으로 절단(Cut-off)되므로 AR(1) 구조입니다.',
          '적합된 ARIMA(1,1,0)의 ar.L1 계수는 p = 0.000으로 유의하고, 잔차의 Ljung-Box p-value = 0.742 ≥ 0.05이므로 잔차에 남은 자기상관이 없습니다.',
        ],
      },
    ],
  },
};
