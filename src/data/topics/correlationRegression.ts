import type { Topic } from '@/types/content';

const OLS_RAW_OUTPUT = `                            OLS Regression Results                            
==============================================================================
Dep. Variable:                  sales   R-squared:                       0.842
Model:                            OLS   Adj. R-squared:                  0.830
Method:                 Least Squares   F-statistic:                     71.93
Date:                Wed, 02 Dec 2026   Prob (F-statistic):           2.14e-11
Time:                        13:45:00   Log-Likelihood:                -89.412
No. Observations:                  30   AIC:                             184.8
Df Residuals:                      27   BIC:                             189.0
Df Model:                           2                                         
Covariance Type:            nonrobust                                         
==============================================================================
                 coef    std err          t      P>|t|      [0.025      0.975]
------------------------------------------------------------------------------
Intercept     12.4500      3.120      3.990      0.000       6.048      18.852
ad_spend       1.8250      0.215      8.488      0.000       1.384       2.266
discount       0.6400      0.380      1.684      0.104      -0.140       1.420
==============================================================================
Omnibus:                        0.842   Durbin-Watson:                   1.945
Prob(Omnibus):                  0.656   Jarque-Bera (JB):                0.791
Skew:                           0.118   Prob(JB):                        0.673
Kurtosis:                       2.265   Cond. No.                         42.1
==============================================================================`;

export const correlationRegressionTopic: Topic = {
  id: 'correlation-regression',
  order: 5,
  category: 'regression',
  title: '상관분석과 선형회귀',
  titleEn: 'Correlation & Simple / Multiple Linear Regression',
  summary:
    'Pearson·Spearman 상관계수, 최소제곱법(OLS) 회귀모형 추정, 결정계수(R² vs Adj. R²), 다중공선성(VIF), 그리고 시험에 자주 출제되는 statsmodels OLS 결과표의 모든 지표를 해석합니다.',
  tags: ['Pearson r', 'Spearman', 'OLS', 'R-squared', 'VIF', '잔차진단'],
  theory: {
    overview: String.raw`상관분석은 두 변수 간 선형/단조 관계의 강도와 방향을 대칭적으로 측정하며, 선형회귀(Linear Regression)는 독립변수($X$)를 이용해 종속변수($Y$)의 조건부 기댓값을 예측하고 각 변수의 순효과(Partial Effect)를 추정하는 모형입니다.`,
    keyPoints: [
      String.raw`Pearson 상관계수 $r \in [-1, 1]$는 두 연속형 변수의 선형 관계를 측정하며, 비선형 단조 관계나 순위·이상치가 있는 경우에는 Spearman 순위상관계수 $\rho$를 사용합니다.`,
      String.raw`다중선형회귀에서 독립변수를 추가하면 $R^2$는 항상 증가하거나 유지되므로, 모형 복잡도를 비교할 때는 자유도를 보정한 수정 결정계수($\text{Adj. } R^2$) 또는 AIC/BIC를 사용합니다.`,
      String.raw`OLS 결과표의 ` + '`F-statistic`' + String.raw`은 모형 전체의 유의성($H_0: \beta_1 = \dots = \beta_p = 0$)을 검정하고, 개별 변수의 ` + '`t`' + String.raw`와 ` + '`P>|t|`' + String.raw`는 다른 변수를 통제했을 때 해당 회귀계수의 유의성($H_0: \beta_j = 0$)을 검정합니다.`,
      String.raw`독립변수 간 강한 상관관계가 존재하는 다중공선성(Multicollinearity)은 회귀계수의 표준오차를 부풀려 ` + '`P>|t|`' + String.raw`를 왜곡하므로 $\text{VIF} = \frac{1}{1 - R_j^2}$ (보통 $\text{VIF} \ge 10$ 주의)로 진단합니다.`,
    ],
    formulas: [
      {
        id: 'pearson-correlation',
        label: '피어슨 상관계수 (Pearson Correlation Coefficient)',
        latex: String.raw`r = \frac{\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum_{i=1}^{n}(x_i - \bar{x})^2}\sqrt{\sum_{i=1}^{n}(y_i - \bar{y})^2}}`,
        description:
          '공분산 Cov(X, Y)를 각 변수의 표준편차 곱 sₓsᵧ로 나눈 무차원 지표로, 변수 단위 변화(선형 스케일링)에 불변입니다.',
      },
      {
        id: 'ols-r2-adj-r2',
        label: '결정계수(R²)와 수정 결정계수(Adjusted R²)',
        latex: String.raw`R^2 = 1 - \frac{\text{SSE}}{\text{SST}}, \qquad R_{\text{adj}}^2 = 1 - \frac{\text{SSE} / (n - p - 1)}{\text{SST} / (n - 1)}`,
        description:
          '설명력 R²는 전체 변동(SST) 중 회귀모형이 설명하는 변동(SSR)의 비율이며, Adj. R²는 불필요한 변수 추가에 패널티를 부여합니다.',
        variables: [
          { symbol: String.raw`n`, meaning: '관측치 수 (No. Observations)' },
          { symbol: String.raw`p`, meaning: '절편을 제외한 독립변수 수 (Df Model)' },
          { symbol: String.raw`\text{SSE}`, meaning: '잔차 제곱합 (Sum of Squared Errors)' },
        ],
      },
      {
        id: 'vif-formula',
        label: '분산팽창계수 (Variance Inflation Factor, VIF)',
        latex: String.raw`\text{VIF}_j = \frac{1}{1 - R_j^2}`,
        description:
          'j번째 독립변수를 나머지 독립변수들로 회귀했을 때의 Rⱼ²를 이용해 계산하며, 보통 VIF >= 10(엄격하게는 5)이면 다중공선성을 의심합니다.',
      },
    ],
    assumptions: [
      'LINE 가정: 선형성(Linearity), 잔차의 독립성(Independence — Durbin-Watson ≈ 2), 잔차의 정규성(Normality — Jarque-Bera p > 0.05), 등분산성(Equal Variance / Homoscedasticity).',
      '상관관계는 인과관계(Causation)를 의미하지 않으며, 교란변수(Confounder) 통제 없이는 인과적 해석이 불가능합니다.',
      'statsmodels `sm.OLS(y, X)`를 직접 사용할 때는 절편항이 자동 포함되지 않으므로 반드시 `sm.add_constant(X)`를 호출해야 합니다(반면 `ols("y ~ x", data)` formula API는 절편이 자동 포함됩니다).',
    ],
  },
  python: {
    snippets: [
      {
        id: 'reg-scipy-corr',
        title: 'Pearson & Spearman 상관분석 및 유의성 검정',
        library: 'scipy',
        description: '상관계수와 p-value 동시 산출',
        code: `from scipy import stats

ad_spend = [10, 14, 18, 22, 25, 30, 35, 40]
sales    = [31, 38, 44, 52, 57, 68, 74, 85]

r, p_pearson = stats.pearsonr(ad_spend, sales)
rho, p_spearman = stats.spearmanr(ad_spend, sales)

print(f"Pearson  r   = {r:.4f}, p-value = {p_pearson:.6f}")
print(f"Spearman rho = {rho:.4f}, p-value = {p_spearman:.6f}")`,
      },
      {
        id: 'reg-statsmodels-ols-vif',
        title: '다중선형회귀(OLS) 적합 및 VIF 다중공선성 진단',
        library: 'statsmodels',
        description: 'formula API로 OLS 적합 후 summary()와 VIF 계산',
        code: `import pandas as pd
import statsmodels.api as sm
from statsmodels.formula.api import ols
from statsmodels.stats.outliers_influence import variance_inflation_factor

# df 컬럼: sales(종속), ad_spend, discount(독립)
model = ols('sales ~ ad_spend + discount', data=df).fit()
print(model.summary())

# VIF 계산 (절편 포함 디자인 행렬 exog 기준)
X = model.model.exog
vif_df = pd.DataFrame({
    'feature': model.model.exog_names,
    'VIF': [variance_inflation_factor(X, i) for i in range(X.shape[1])],
})
print(vif_df[vif_df['feature'] != 'Intercept'])`,
        notes: [
          'sm.OLS(y, X) 사용 시 상수항 sm.add_constant(X)를 누락하면 원점을 지나는 회귀(No-intercept)가 적합되어 R² 해석이 달라집니다.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'reg-ols-summary-table',
        title: 'statsmodels OLS Regression Results 해석 예제',
        sourceLibrary: 'statsmodels',
        description:
          '광고비(ad_spend)와 할인율(discount)로 매출(sales)을 예측한 다중회귀 결과표입니다(n = 30).',
        columns: ['변수 (Variable)', 'coef', 'std err', 't', 'P>|t|', '95% CI'],
        rows: [
          ['Intercept', 12.4500, 3.120, 3.990, 0.000, '[6.048, 18.852]'],
          ['ad_spend', 1.8250, 0.215, 8.488, 0.000, '[1.384, 2.266]'],
          ['discount', 0.6400, 0.380, 1.684, 0.104, '[-0.140, 1.420]'],
        ],
        rawOutput: OLS_RAW_OUTPUT,
        interpretationPoints: [
          '모형 적합도: Adj. R-squared = 0.830으로 종속변수 변동의 약 83.0%를 설명하며, F = 71.93 (Prob(F) = 2.14e-11 < 0.05)이므로 회귀모형 전체가 통계적으로 유의합니다.',
          '개별 회귀계수: ad_spend는 t = 8.488, P>|t| = 0.000 < 0.05로 유의(다른 조건 동일 시 광고비 1단위 증가당 매출 1.825 증가)하지만, discount는 P>|t| = 0.104 >= 0.05이며 95% 신뢰구간 [-0.140, 1.420]에 0이 포함되어 유의하지 않습니다.',
          '잔차 진단: Durbin-Watson = 1.945(2에 가까워 자기상관 없음), Jarque-Bera p = 0.673 > 0.05(잔차 정규성 만족), Cond. No. = 42.1(< 100으로 심각한 다중공선성 징후 낮음).',
        ],
      },
    ],
  },
};
