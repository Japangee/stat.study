import type { Topic } from '@/types/content';

export const regressionDiagnosticsTopic: Topic = {
  id: 'regression-diagnostics-selection',
  order: 9,
  subject: 'statistics',
  category: 'regression',
  title: '다중회귀 진단 및 변수 선택',
  titleEn: 'Multiple Regression Diagnostics & Variable Selection',
  summary:
    '다중공선성(VIF·공차한계) 진단 및 해결, 잔차 가정(정규성·등분산성·Durbin-Watson 독립성·Cook’s D), 더미변수 기준범주 함정, 그리고 R²·수정된 R²·AIC·BIC를 활용한 모형 선택 기준을 정리합니다.',
  tags: ['VIF', 'Durbin-Watson', 'Breusch-Pagan', '더미변수 함정', 'AIC·BIC', '단계적 선택'],
  theory: {
    overview: String.raw`다중선형회귀 모형을 적합했다고 해서 곧바로 예측과 계수 해석을 신뢰할 수 있는 것은 아닙니다. 독립변수 간 선형 종속성인 **다중공선성(Multicollinearity)**, 잔차의 **LINE 가정(선형성·독립성·정규성·등분산성)**, 범주형 변수의 **더미 인코딩(Dummy Encoding)**, 그리고 과적합을 피하는 **모형 선택 지표(Adj. $R^2$, AIC, BIC)**까지 체계적으로 진단해야 합니다.`,
    keyPoints: [
      String.raw`**다중공선성 (VIF & 공차한계):** $\text{VIF}_j = \frac{1}{1 - R_j^2}$가 보통 $10$ 이상(엄격 기준 $5$ 이상), 또는 공차한계(Tolerance $= 1/\text{VIF}_j$)가 $0.1$ 미만이면 심각한 다중공선성으로 판단합니다. 중복 변수 제거, 변수 결합, 중심화(교호작용/다항항), Ridge 회귀, 주성분회귀(PCR)로 해결합니다.`,
      String.raw`**잔차 진단 (LINE & 영향점):** 잔차 vs 적합값 산점도에서 곡선(U자)이면 비선형성, 나팔(Funnel) 모양이면 이분산성(` + '`het_breuschpagan`' + String.raw` $p < 0.05$)을 의심합니다. 자기상관은 **Durbin-Watson**($2$ 부근 양호), 정규성은 Jarque-Bera/Shapiro-Wilk($p \ge 0.05$), 영향점은 Cook's Distance($D_i > 4/n$ 또는 $> 1$)로 확인합니다.`,
      String.raw`**더미변수 기준범주 함정 (Dummy Variable Trap):** $k$개 범주를 가진 범주형 변수를 절편($\beta_0$) 포함 회귀에 투입할 때는 반드시 **$k - 1$개**만 생성해야 합니다(` + '`drop_first=True`' + String.raw`). $k$개를 모두 넣으면 $\sum D_m = 1$이 되어 절편과 완전 다중공선성이 발생합니다.`,
      String.raw`**모형 선택 지표 비교:** $R^2$는 변수 추가 시 항상 비감소하므로 변수가 다른 모형 비교에는 부적합합니다. **Adj. $R^2$**는 클수록 우수하며, **AIC**와 **BIC**는 작을수록 우수합니다($n \ge 8$이면 $\ln(n) > 2$이므로 BIC가 변수 수에 더 엄격한 패널티를 부여합니다).`,
    ],
    formulas: [
      {
        id: 'diag-vif-tolerance',
        label: '분산팽창계수(VIF)와 공차한계(Tolerance)',
        latex: String.raw`\text{VIF}_j = \frac{1}{1 - R_j^2}, \qquad \text{Tolerance}_j = 1 - R_j^2 = \frac{1}{\text{VIF}_j}`,
        description:
          'j번째 독립변수를 나머지 독립변수들로 회귀했을 때의 설명력 Rⱼ²를 이용해 공선성을 수치화합니다. VIF = 10이면 Tolerance = 0.1입니다.',
        variables: [
          { symbol: String.raw`R_j^2`, meaning: 'j번째 변수를 나머지 독립변수들로 설명한 결정계수' },
          { symbol: String.raw`\text{Tolerance}_j`, meaning: '독립변수가 다른 변수와 공유하지 않는 고유 변동 비율' },
        ],
      },
      {
        id: 'diag-durbin-watson',
        label: 'Durbin-Watson 잔차 자기상관 통계량',
        latex: String.raw`DW = \frac{\sum_{t=2}^{n}(e_t - e_{t-1})^2}{\sum_{t=1}^{n} e_t^2} \approx 2(1 - \hat{\rho}_1) \in [0, 4]`,
        description:
          '인접 잔차 간 1차 자기상관 계수 ρ̂₁을 검정합니다. DW ≈ 2면 자기상관 없음, 0에 가까우면 양(+)의 자기상관, 4에 가까우면 음(-)의 자기상관을 의미합니다.',
      },
      {
        id: 'diag-aic-bic',
        label: '정보기준 AIC 및 BIC (모형 선택)',
        latex: String.raw`\text{AIC} = -2\ln(\hat{L}) + 2k, \qquad \text{BIC} = -2\ln(\hat{L}) + k\ln(n)`,
        description:
          '최대우도(L̂)로 측정한 적합도에 모수 개수 k에 대한 패널티를 더한 값으로, 두 지표 모두 값이 작을수록 좋은 모형입니다.',
        variables: [
          { symbol: String.raw`\hat{L}`, meaning: '모형의 최대우도 (Log-Likelihood = ln L̂)' },
          { symbol: String.raw`k`, meaning: '추정 모수 개수 (절편 + 독립변수 수)' },
          { symbol: String.raw`n`, meaning: '관측치 수' },
        ],
      },
    ],
    assumptions: [
      '잔차 이분산성(Breusch-Pagan p < 0.05)이 확인되면 OLS 계수 추정치 자체는 불편추정량이지만 표준오차와 t/F-검정이 왜곡되므로, 종속변수 로그변환, 가중최소제곱(WLS), 또는 이분산 강건 표준오차(`cov_type="HC3"`)를 사용합니다.',
      '전진선택(Forward)·후진제거(Backward)·단계적 선택(Stepwise)은 탐색적으로 유용하나, 다중검정으로 인해 최종 p-value가 과소추정되는 과적합 위험이 있어 교차검증이나 AIC/BIC를 함께 확인해야 합니다.',
      '더미변수 회귀계수 β_m은 "생략된 기준범주(Reference Category) 대비 평균 Y의 차이"를 의미합니다.',
    ],
    examTraps: [
      {
        id: 'trap-diag-dummy-trap',
        title: '더미변수 함정(Dummy Variable Trap) 및 기준범주 해석 오류',
        trap: '지역 변수(서울·부산·대구, $k=3$)에 대해 `pd.get_dummies(df)`를 `drop_first=True` 없이 호출하고 절편 포함 OLS에 그대로 투입합니다.',
        correction:
          '절편(상수 $1$)이 있는 회귀모형에 $k$개 더미를 모두 넣으면 합이 $1$이 되어 완전 다중공선성이 발생합니다. 반드시 $k - 1$개(`drop_first=True` 또는 `C(region, Treatment("Seoul"))`)만 사용해야 하며, 계수는 기준범주 대비 차이로 해석합니다.',
      },
      {
        id: 'trap-diag-vif-const',
        title: 'VIF 계산 시 절편(`const`) 행 오인 및 `add_constant` 누락',
        trap: '`variance_inflation_factor(X, i)`를 실행한 뒤 `const` 열의 VIF가 $25.4$로 나온 것을 보고 다중공선성이 심각하다고 판단하거나, 상수항 없이 VIF를 구합니다.',
        correction:
          'VIF 계산용 디자인 행렬 `X`에는 절편 열이 포함되어야 올바른 $R_j^2$가 계산되지만, 출력 시 **절편**(`const` / `Intercept`) 행은 해석에서 제외하고 독립변수들의 VIF만 평가해야 합니다.',
      },
      {
        id: 'trap-diag-dw-scale',
        title: 'Durbin-Watson 통계량 "클수록 좋다"는 착각',
        trap: 'Durbin-Watson = $3.75$가 나오면 $2$보다 훨씬 크므로 잔차 독립성이 더 완벽하다고 해석합니다.',
        correction:
          'DW 범위는 $[0, 4]$이며 **$2$에 가까울수록** 독립성 양호(자기상관 없음)입니다. $0$에 가까우면($< 1.5$) 양의 자기상관, $4$에 가까우면($> 2.5$) 음의 자기상관이 존재합니다.',
      },
      {
        id: 'trap-diag-bp-pvalue',
        title: 'Breusch-Pagan / Jarque-Bera 검정의 $p < 0.05$ 역해석',
        trap: 'Breusch-Pagan 등분산 검정에서 $p = 0.008 < 0.05$가 나오면 "유의하게 등분산성을 만족한다"고 해석합니다.',
        correction:
          'Breusch-Pagan의 귀무가설은 "등분산이다", Jarque-Bera의 귀무가설은 "잔차가 정규분포를 따른다"입니다. 따라서 **$p \\ge 0.05$**여야 가정을 만족하며, $p < 0.05$는 가정 위배입니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-diag-aic-bic',
        leftLabel: 'AIC ($-2\\ln L + 2k$)',
        rightLabel: 'BIC ($-2\\ln L + k\\ln n$)',
        difference:
          '둘 다 작을수록 좋은 모형이지만, 표본 크기 $n \\ge 8$이면 $\\ln(n) > 2$이므로 BIC가 모수 개수 $k$에 훨씬 큰 패널티를 부과합니다.',
        whenToUse:
          '예측 정확도를 중시할 때는 AIC를, 불필요한 변수를 쳐내고 간결한 참 모형을 찾고 싶을 때는 BIC를 우선 확인합니다.',
      },
      {
        id: 'nuance-diag-center-ridge',
        leftLabel: '평균 중심화 (Mean Centering)',
        rightLabel: '변수 제거 / Ridge 정규화',
        difference:
          '평균 중심화($X - \\bar{X}$)는 다항항($X, X^2$)이나 교호작용($X_1, X_1 X_2$) 때문에 생긴 구조적 공선성을 크게 낮추지만, 서로 다른 두 변수($X_1, X_2$) 간 본질적 공선성은 줄이지 못합니다.',
        whenToUse:
          '다항·교호작용 항 공선성에는 중심화를, 서로 다른 두 설명변수 간 높은 상관에는 변수 제거·결합 또는 Ridge 정규화를 적용합니다.',
      },
      {
        id: 'nuance-diag-dummies-formula',
        leftLabel: '`pd.get_dummies(drop_first=True)`',
        rightLabel: "`ols('y ~ C(cat, Treatment(...))')`",
        difference:
          '`pd.get_dummies`는 DataFrame 컬럼을 직접 0/1 열로 변환해 `sm.OLS`에 넣을 때 편리하고, Formula API의 `C()`는 원본 컬럼을 유지하면서 기준범주(`Treatment`)를 명시적으로 바꿀 수 있습니다.',
        whenToUse:
          '시험에서 특정 기준범주(예: `"Seoul"`) 대비 계수를 묻는 문제는 `C(region, Treatment("Seoul"))`이 가독성과 정확성 면에서 유리합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'diag-vif-residual-tests',
        title: '다중공선성(VIF·Tolerance) 및 잔차 가정 일괄 진단 (statsmodels)',
        library: 'statsmodels',
        description: 'VIF, Durbin-Watson, Breusch-Pagan 등분산, Cook’s Distance 통합 진단 코드',
        code: `import pandas as pd
import statsmodels.api as sm
from statsmodels.formula.api import ols
from statsmodels.stats.outliers_influence import variance_inflation_factor
from statsmodels.stats.stattools import durbin_watson
from statsmodels.stats.diagnostic import het_breuschpagan

model = ols('sales ~ ad_spend + promo + price', data=df).fit()
resid = model.resid
exog = model.model.exog

# 1. VIF & 공차한계(Tolerance = 1 / VIF) — Intercept 제외 출력
vif_tbl = pd.DataFrame({
    'feature': model.model.exog_names,
    'VIF': [variance_inflation_factor(exog, i) for i in range(exog.shape[1])],
})
vif_tbl['Tolerance'] = 1.0 / vif_tbl['VIF']
print(vif_tbl[vif_tbl['feature'] != 'Intercept'])

# 2. 독립성(Durbin-Watson) & 등분산성(Breusch-Pagan) & 영향점(Cook's D)
dw = durbin_watson(resid)
bp_lm, bp_pval, _, _ = het_breuschpagan(resid, exog)
cooks_d, _ = model.get_influence().cooks_distance
print(f"Durbin-Watson={dw:.3f}, Breusch-Pagan p={bp_pval:.4f}, max Cook's D={cooks_d.max():.4f}")`,
        notes: [
          '이분산성(Breusch-Pagan p < 0.05)이 발견되면 model = ols(...).fit(cov_type="HC3")로 강건 표준오차를 적용할 수 있습니다.',
        ],
      },
      {
        id: 'diag-dummy-and-selection',
        title: '더미변수 인코딩(drop_first / Treatment) 및 AIC·BIC 모형 비교',
        library: 'statsmodels',
        description: '더미변수 함정 회피 방법과 후보 모형 적합도 비교',
        code: `import pandas as pd
import statsmodels.api as sm
from statsmodels.formula.api import ols

# 방법 1: pandas get_dummies (반드시 drop_first=True, dtype=int 지정)
X_dum = pd.get_dummies(df[['ad_spend', 'region']], drop_first=True, dtype=int)
X_dum = sm.add_constant(X_dum)
m_dummies = sm.OLS(df['sales'], X_dum).fit()

# 방법 2: statsmodels Formula API로 기준범주(Seoul) 명시
m_base = ols("sales ~ ad_spend + C(region, Treatment('Seoul'))", data=df).fit()
m_full = ols("sales ~ ad_spend + promo + price + C(region, Treatment('Seoul'))", data=df).fit()

for name, m in [('Base', m_base), ('Full', m_full)]:
    print(f"{name}: Adj.R2={m.rsquared_adj:.4f}, AIC={m.aic:.2f}, BIC={m.bic:.2f}")`,
      },
    ],
    resultTables: [
      {
        id: 'diag-vif-residual-table',
        title: '다중회귀 공선성(VIF) 및 잔차 가정 진단 요약표 예시 (n = 100)',
        sourceLibrary: 'statsmodels',
        description: '4개 수치형 독립변수를 투입한 회귀모형의 다중공선성 및 LINE 진단 결과입니다.',
        columns: ['진단 항목 / 변수', '측정 지표', '결과값', '판정 및 조치'],
        rows: [
          ['ad_tv', 'VIF / Tolerance', '11.80 / 0.085', 'VIF ≥ 10 (Tol < 0.1) → 심각한 다중공선성'],
          ['ad_total (중복 합산)', 'VIF / Tolerance', '12.40 / 0.081', 'ad_tv와 중복 → 변수 제거 또는 결합 필요'],
          ['price', 'VIF / Tolerance', '1.42 / 0.704', 'VIF < 5 → 공선성 양호'],
          ['Durbin-Watson', '잔차 독립성', 1.962, '2 부근 → 자기상관 없음'],
          ['Breusch-Pagan p-value', '잔차 등분산성', 0.314, 'p ≥ 0.05 → 등분산 가정 만족'],
          ['Jarque-Bera p-value', '잔차 정규성', 0.582, 'p ≥ 0.05 → 정규성 가정 만족'],
          ["Max Cook's D", '영향점 진단', 0.038, '4/100 = 0.04 미만 → 극단 영향점 없음'],
        ],
        interpretationPoints: [
          'ad_tv(VIF=11.80)와 ad_total(VIF=12.40)은 공차한계가 0.1 미만으로 중복 정보에 의한 심각한 다중공선성이 존재하므로 둘 중 하나를 제거해야 합니다.',
          'Durbin-Watson(1.962 ≈ 2), Breusch-Pagan(p=0.314 ≥ 0.05), Jarque-Bera(p=0.582 ≥ 0.05), Max Cook’s D(0.038 < 0.04)로 잔차 가정과 영향점은 모두 양호합니다.',
        ],
      },
      {
        id: 'diag-dummy-aic-table',
        title: '더미변수 계수 및 후보 모형 AIC·BIC 비교표 (n = 100)',
        sourceLibrary: 'statsmodels',
        description: "기준범주를 'Seoul'로 설정한 지역 더미 모형(Model A vs 변수 3개 추가 Model B) 비교 결과입니다.",
        columns: ['항목 / 모형', '모수 수(k) / coef', 'Adj. R² / P>|t|', 'AIC', 'BIC'],
        rows: [
          ['C(region)[T.Busan]', 'coef = -4.20', 'P>|t| = 0.002', '-', '-'],
          ['C(region)[T.Daegu]', 'coef = -6.85', 'P>|t| = 0.000', '-', '-'],
          ['Model A (핵심 변수, ll=-210.5)', 'k = 4', 'Adj. R² = 0.782', 429.00, 439.42],
          ['Model B (불필요 변수 추가, ll=-208.9)', 'k = 7', 'Adj. R² = 0.779', 431.80, 450.04],
        ],
        interpretationPoints: [
          'C(region)[T.Busan] = -4.20은 다른 변수가 같을 때 부산의 평균 매출이 기준범주(Seoul)보다 4.20 낮음을 의미합니다.',
          'Model B는 변수를 3개 추가해 Log-Likelihood가 소폭(-210.5 → -208.9) 올랐으나, Adj. R²가 하락(0.782 → 0.779)하고 AIC(429.00 < 431.80) 및 BIC(439.42 < 450.04)가 모두 커졌으므로 Model A가 우수합니다.',
        ],
      },
    ],
  },
};
