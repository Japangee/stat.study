import type { Topic } from '@/types/content';

export const logisticRegressionTopic: Topic = {
  id: 'logistic-regression',
  order: 10,
  subject: 'statistics',
  category: 'classification',
  title: '로지스틱 회귀분석 (Logistic Regression)',
  titleEn: 'Logistic Regression, Odds Ratio & Classification Metrics',
  summary:
    '이진 분류를 위한 로짓(Logit) 변환과 시그모이드 함수, 회귀계수의 오즈비(exp(β)) 해석, 우도비 검정(LLR p-value)과 McFadden Pseudo R², 그리고 혼동행렬(정밀도·재현율·특이도) 및 ROC-AUC 해석을 다룹니다.',
  tags: ['Odds Ratio', 'Logit', 'MLE', 'LLR p-value', 'Pseudo R²', '혼동행렬', 'ROC-AUC'],
  theory: {
    overview: String.raw`종속변수 $Y$가 합격/불합격, 이탈/유지처럼 이진 범주($0$ 또는 $1$)일 때 일반 선형회귀(OLS)를 쓰면 예측값이 $[0, 1]$ 확률 범위를 벗어나고 잔차 등분산성이 깨집니다. **로지스틱 회귀(Logistic Regression)**는 선형결합을 **시그모이드(Sigmoid)** 함수로 $[0, 1]$ 확률에 사상하고, **로그 오즈(Logit)**를 독립변수의 선형함수로 모델링하여 **최대우도추정법(MLE)**으로 모수를 추정합니다.`,
    keyPoints: [
      String.raw`**오즈(Odds)와 오즈비(Odds Ratio):** 성공 확률이 $p$일 때 $\text{Odds} = \frac{p}{1 - p}$입니다. 다른 변수를 통제하고 $X_j$가 1단위 증가하면 로그 오즈는 $\beta_j$만큼 더해지고, **오즈는 $\text{OR}_j = e^{\beta_j}$배** 변합니다($\beta_j > 0 \iff \text{OR}_j > 1$, $\beta_j < 0 \iff \text{OR}_j < 1$).`,
      String.raw`**OLS vs 로지스틱 모형 검정:** 전체 모형 유의성은 $F$-검정이 아니라 **우도비 검정**(LLR, ` + '`LLR p-value`' + String.raw`)으로, 개별 변수는 $t$-검정이 아니라 **Wald $z$-검정**(` + '`z` / `P>|z|`' + String.raw`)으로 검정하며, 설명력은 **McFadden Pseudo $R^2$**를 보고합니다.`,
      String.raw`**혼동행렬 핵심 지표:** 정밀도(Precision)는 양성 예측 중 실제 양성 비율, 재현율(Recall/민감도)은 실제 양성 중 맞게 찾은 비율, 특이도(Specificity)는 실제 음성 중 맞게 찾은 비율입니다.`,
      String.raw`**ROC 곡선과 AUC:** 분류 임계값(Threshold)을 $0$에서 $1$까지 변화시킬 때 **X축 $\text{FPR}(= 1 - \text{특이도})$**, **Y축 $\text{TPR}(= \text{재현율})$**이 그리는 곡선의 아래 면적(AUC)으로, 임계값에 독립적인 전반적 판별력을 평가합니다($0.5$ 무작위, $1.0$ 완벽).`,
    ],
    formulas: [
      {
        id: 'logit-sigmoid-odds',
        label: '시그모이드(로지스틱) 함수 및 로짓(Logit) 변환',
        latex: String.raw`p(X) = \frac{1}{1 + e^{-(\beta_0 + \beta_1 X_1 + \dots + \beta_p X_p)}}, \qquad \ln\!\left(\frac{p}{1 - p}\right) = \beta_0 + \sum_{j=1}^{p} \beta_j X_j`,
        description:
          '로그 오즈(Logit)는 선형식을 따르지만 확률 p(X)는 S자형 비선형 곡선을 따르므로, X가 1단위 증가할 때의 확률 변화량은 현재 X 위치에 따라 달라집니다.',
      },
      {
        id: 'odds-ratio-pseudo-r2',
        label: '오즈비(Odds Ratio)와 McFadden Pseudo R²',
        latex: String.raw`\text{OR}_j = e^{\beta_j}, \qquad R_{\text{McFadden}}^2 = 1 - \frac{\ln \hat{L}_{\text{model}}}{\ln \hat{L}_{\text{null}}}, \qquad \text{LLR} = -2(\ln \hat{L}_{\text{null}} - \ln \hat{L}_{\text{model}}) \sim \chi^2(p)`,
        description:
          '오즈비 OR_j = exp(β_j)는 1을 기준으로 승수 효과를 나타내며, 우도비 통계량(LLR)은 절편만 있는 영모형 대비 현재 모형의 우도 개선을 카이제곱 분포로 검정합니다.',
      },
      {
        id: 'confusion-matrix-metrics',
        label: '혼동행렬(Confusion Matrix) 기반 분류 평가 지표',
        latex: String.raw`\text{Precision} = \frac{TP}{TP + FP}, \quad \text{Recall (TPR)} = \frac{TP}{TP + FN}, \quad \text{Specificity} = \frac{TN}{TN + FP}, \quad F_1 = \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}`,
        description:
          '오탐(FP) 비용이 크면 정밀도(Precision)를, 미탐(FN) 비용이 크면 재현율(Recall)을 우선 관리하며, F₁은 두 지표의 조화평균입니다.',
      },
    ],
    assumptions: [
      '종속변수는 이진형(0 또는 1)이어야 합니다(`statsmodels` `logit`은 문자열 `"Yes"/"No"`를 그대로 넣으면 오류가 발생하므로 0/1 정수 인코딩 필수).',
      '관측치 간 독립성, 독립변수와 **로그 오즈(Logit)** 간의 선형성, 그리고 독립변수 간 다중공선성 없음(VIF < 10)을 가정합니다.',
      '완전 분리(Complete Separation — 특정 변수 기준으로 0과 1이 완벽히 갈리는 현상)가 발생하면 MLE 계수가 무한대로 발산해 수렴 경고가 뜹니다.',
    ],
    examTraps: [
      {
        id: 'trap-logit-beta-vs-or',
        title: '회귀계수 β를 확률 증가량이나 오즈비 그대로 해석하는 함정',
        trap: '`coef = 0.6931`을 보고 "$X$가 1 증가하면 성공 확률 $p$가 $69.3\%$ 증가(또는 오즈가 $0.6931$배)"라고 해석합니다.',
        correction:
          '`coef`는 확률이 아니라 **로그 오즈**의 변화량입니다. 오즈비는 반드시 $e^{0.6931} \\approx 2.00$으로 지수 변환해 "오즈가 $2.00$배(즉 $100\\%$ 증가)"로 해석해야 합니다.',
      },
      {
        id: 'trap-logit-or-ci-one',
        title: '오즈비(OR) 신뢰구간의 귀무가설 기준값(0 vs 1) 혼동',
        trap: '오즈비 95% 신뢰구간이 `[0.85, 1.42]`로 나왔을 때 "구간에 0이 없으므로 유의하다"고 판정합니다.',
        correction:
          '로그 오즈($\\beta_j$)의 기준값은 $0$이지만, 지수 변환된 **오즈비($e^{\\beta_j}$)의 기준값은 $e^0 = 1$**입니다. OR 신뢰구간 `[0.85, 1.42]`에 **$1$이 포함**되어 있으면 유의하지 않습니다($P > |z| \\ge 0.05$).',
      },
      {
        id: 'trap-logit-pseudo-r2',
        title: 'Pseudo R²를 선형회귀 R² 척도로 오해하는 함정',
        trap: '로지스틱 요약표에서 `Pseudo R-squ. = 0.28`이 나오자 설명력이 28%뿐이므로 매우 나쁜 모형이라고 판단합니다.',
        correction:
          'McFadden Pseudo $R^2$는 분산 설명 비율이 아니라 로그우도 개선 비율이므로 OLS $R^2$보다 훨씬 작게 나옵니다. 보통 **$0.2 \\sim 0.4$** 범위면 매우 우수한 모형 적합도로 해석합니다.',
      },
      {
        id: 'trap-logit-accuracy-imbalance',
        title: '불균형 클래스에서 정확도(Accuracy) 착시 함정',
        trap: '연체율 2% 데이터에서 Accuracy 98%가 나왔으므로 완벽한 분류 모형이라고 보고합니다.',
        correction:
          '모두 정상(0)으로만 예측해도 Accuracy는 98%가 됩니다. 불균형 이진 분류에서는 반드시 **재현율(Recall), 정밀도(Precision), F₁-score, ROC-AUC**를 함께 확인해야 합니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-logit-odds-or',
        leftLabel: '오즈 (Odds $= \\frac{p}{1 - p}$)',
        rightLabel: '오즈비 (Odds Ratio $= \\frac{\\text{Odds}_1}{\\text{Odds}_0}$)',
        difference:
          '오즈는 단일 집단·조건에서의 실패 대비 성공 비율이고, 오즈비는 두 조건(예: $X$가 1단위 증가할 때)의 오즈 비율($e^{\\beta}$)입니다.',
        whenToUse:
          '성공 확률 $p = 0.8$인 단일 집단의 승산은 $\\text{Odds} = 0.8/0.2 = 4$이고, 처리군과 대조군의 효과 비교 및 회귀계수 해석은 오즈비($e^{\\beta}$)로 보고합니다.',
      },
      {
        id: 'nuance-logit-prec-rec',
        leftLabel: '정밀도 (Precision)',
        rightLabel: '재현율 (Recall / 민감도)',
        difference:
          '정밀도는 **모델이 양성(1)이라 예측한 것** 중 실제 양성 비율($TP/(TP+FP)$)이고, 재현율은 **실제 양성(1)인 것** 중 모델이 찾아낸 비율($TP/(TP+FN)$)입니다.',
        whenToUse:
          '정상 메일을 스팸으로 분류하면 안 되는 스팸 필터는 정밀도가, 실제 암 환자나 사기 거래를 놓치면 안 되는 탐지 모델은 재현율이 핵심입니다.',
      },
      {
        id: 'nuance-logit-ols-mle',
        leftLabel: '선형회귀 OLS (`ols`)',
        rightLabel: '로지스틱 회귀 MLE (`logit`)',
        difference:
          'OLS는 잔차 제곱합을 최소화하고 `F-statistic`, `t`, `R-squared`를 출력하지만, 로지스틱 회귀는 로그우도를 최대화하고 `LLR p-value`, Wald `z`, `Pseudo R-squ.`를 출력합니다.',
        whenToUse:
          '연속형 종속변수 예측은 OLS를, 이진(0/1) 사건 발생 확률 예측과 오즈비 추정은 `logit`을 선택합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'logit-statsmodels-summary',
        title: 'statsmodels.formula.api.logit 적합 및 오즈비(OR)·95% CI 산출',
        library: 'statsmodels',
        description: '이진 분류 로지스틱 회귀 적합과 exp(coef) 오즈비 변환 테이블 생성',
        code: `import numpy as np
import pandas as pd
from statsmodels.formula.api import logit

# 종속변수 churn은 반드시 0 / 1 정수여야 함
model = logit('churn ~ tenure + monthly_fee + C(support_tier)', data=df).fit()
print(model.summary())

# 회귀계수 및 95% 신뢰구간을 오즈비(Odds Ratio)로 변환
or_df = pd.DataFrame({
    'coef': model.params,
    'OR (exp_coef)': np.exp(model.params),
    'OR_lower': np.exp(model.conf_int()[0]),
    'OR_upper': np.exp(model.conf_int()[1]),
    'p_value': model.pvalues,
})
print(or_df.round(4))
print(f"Pseudo R2={model.prsquared:.4f}, LLR p-val={model.llr_pvalue:.2e}")`,
      },
      {
        id: 'logit-confusion-roc',
        title: '예측 확률 기반 혼동행렬 · Precision · Recall · Specificity · ROC-AUC',
        library: 'sklearn',
        description: 'model.predict() 확률값을 임계값 0.5 기준으로 분류하고 성능 지표 계산',
        code: `import numpy as np
from sklearn.metrics import (
    confusion_matrix, precision_score, recall_score, f1_score, roc_auc_score
)

y_true = df['churn'].to_numpy()
y_prob = model.predict(df).to_numpy()
y_pred = (y_prob >= 0.5).astype(int)

tn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()
specificity = tn / (tn + fp)

print(f"TP={tp}, FP={fp}, FN={fn}, TN={tn}")
print(f"Precision={precision_score(y_true, y_pred):.3f}")
print(f"Recall   ={recall_score(y_true, y_pred):.3f}")
print(f"Specificity={specificity:.3f}")
print(f"F1={f1_score(y_true, y_pred):.4f}, ROC-AUC={roc_auc_score(y_true, y_prob):.4f}")`,
        notes: [
          'roc_auc_score에는 이진 예측값(y_pred)이 아니라 반드시 연속형 예측 확률(y_prob)을 전달해야 정확한 ROC 곡선 면적이 계산됩니다.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'logit-summary-table',
        title: 'statsmodels Logit Regression Results 및 오즈비 변환 예시 (n = 100)',
        sourceLibrary: 'statsmodels',
        description:
          '고객 이탈(churn=1) 예측 로지스틱 모형 결과입니다 (Log-Likelihood=-48.2, LL-Null=-68.5, LLR=40.6, LLR p-value=1.52e-09, Pseudo R-squ.=0.2964).',
        columns: ['변수 (Variable)', 'coef', 'std err', 'z', 'P>|z|', 'OR = exp(coef)', 'OR 95% CI'],
        rows: [
          ['Intercept', -1.2500, 0.480, -2.604, 0.009, 0.287, '[0.112, 0.734]'],
          ['monthly_fee (만원)', 0.6931, 0.195, 3.554, 0.000, 2.000, '[1.365, 2.931]'],
          ['tenure (년)', -0.4055, 0.145, -2.797, 0.005, 0.667, '[0.502, 0.886]'],
          ['support_call (회)', 0.1200, 0.160, 0.750, 0.453, 1.127, '[0.824, 1.543]'],
        ],
        interpretationPoints: [
          'LLR p-value = 1.52e-09 < 0.05로 모형 전체가 유의하며, McFadden Pseudo R² = 1 - (-48.2 / -68.5) = 0.2964로 양호한 적합도를 보입니다.',
          'monthly_fee(coef=+0.6931, OR=2.000): 다른 변수가 같을 때 월 요금이 1만원 오르면 이탈 오즈가 2.0배(100% 증가)가 됩니다(OR 95% CI에 1 미포함).',
          'tenure(coef=-0.4055, OR=0.667): 이용 기간이 1년 늘면 이탈 오즈가 0.667배(약 33.3% 감소)로 줄어듭니다.',
          'support_call은 P>|z| = 0.453 ≥ 0.05이고 OR 95% CI [0.824, 1.543]에 기준값 1이 포함되어 유의하지 않습니다.',
        ],
      },
      {
        id: 'logit-confusion-table',
        title: '이진 분류 혼동행렬 및 성능 지표 결과 예시 (N = 100, Threshold = 0.5)',
        sourceLibrary: 'sklearn',
        description: '실제 이탈 52명, 유지 48명에 대한 예측 분류 성능 요약입니다.',
        columns: ['실제 \\ 예측 / 지표', '예측 0 (유지) / 값', '예측 1 (이탈) / 계산식'],
        rows: [
          ['실제 0 (유지, 48명)', 'TN = 40', 'FP = 8'],
          ['실제 1 (이탈, 52명)', 'FN = 10', 'TP = 42'],
          ['정밀도 (Precision)', 0.840, '42 / (42 + 8) = 42 / 50'],
          ['재현율 (Recall / 민감도)', 0.808, '42 / (42 + 10) = 42 / 52'],
          ['특이도 (Specificity)', 0.833, '40 / (40 + 8) = 40 / 48 (FPR = 0.167)'],
          ['정확도 / F1-score', '0.820 / 0.8235', 'Acc=(42+40)/100, F1=2·P·R/(P+R)'],
        ],
        interpretationPoints: [
          '분류 임계값을 0.5에서 0.3으로 낮추면 더 많은 고객을 이탈(1)로 예측해 재현율(Recall)은 올라가지만, 오탐(FP)이 늘어 정밀도(Precision)와 특이도는 낮아집니다.',
        ],
      },
    ],
  },
};
