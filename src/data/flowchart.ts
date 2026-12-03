import type { DistributionType, TailType } from '@/utils/statsMath';

export interface FlowchartChoice {
  label: string;
  description?: string;
  nextNodeId: string;
}

export interface FlowchartQuestionNode {
  kind: 'question';
  id: string;
  stepLabel: string;
  prompt: string;
  helper?: string;
  choices: FlowchartChoice[];
}

export interface FlowchartResultNode {
  kind: 'result';
  id: string;
  title: string;
  titleEn: string;
  summary: string;
  nullHypothesis: string;
  assumptions: string[];
  pythonCode: string;
  relatedTopicId?: string;
  suggestedDistribution?: {
    type: DistributionType;
    tail: TailType;
    df1?: number;
    df2?: number;
  };
}

export type FlowchartNode = FlowchartQuestionNode | FlowchartResultNode;

export const FLOWCHART_ROOT_ID = 'dep-var-type';

export const FLOWCHART_NODES: Record<string, FlowchartNode> = {
  'dep-var-type': {
    kind: 'question',
    id: 'dep-var-type',
    stepLabel: 'Step 1 · 종속변수(결과변수) 유형',
    prompt: '분석하려는 종속변수(결과값)의 척도 유형은 무엇인가요?',
    helper: '예: 시험 점수·매출·체중은 연속형, 합격/불합격·구매 여부는 범주형입니다.',
    choices: [
      {
        label: '연속형 (Continuous / Numeric)',
        description: '평균·분산 계산이 가능한 수치형 데이터',
        nextNodeId: 'cont-design',
      },
      {
        label: '범주형 (Categorical / Binary)',
        description: '빈도·비율·교차표로 집계되는 명목/이항 데이터',
        nextNodeId: 'cat-design',
      },
    ],
  },
  'cont-design': {
    kind: 'question',
    id: 'cont-design',
    stepLabel: 'Step 2 · 비교/설명 구조',
    prompt: '독립변수(집단 수 또는 설명변수)의 구조는 어떻게 되나요?',
    choices: [
      {
        label: '단일 집단 (기준값 μ₀과 비교)',
        description: '하나의 표본평균이 특정 목표값과 다른지 검정',
        nextNodeId: 'one-sample-normality',
      },
      {
        label: '2개 집단 비교',
        description: '두 그룹 간 평균 또는 사전·사후 변화 비교',
        nextNodeId: 'two-group-independence',
      },
      {
        label: '3개 이상 독립 집단 비교',
        description: '여러 처리군/그룹 간 평균 차이 동시 검정',
        nextNodeId: 'multi-group-normality',
      },
      {
        label: '연속형 독립변수와의 관계/예측',
        description: '두 수치 변수 간 상관성 또는 회귀모형 추정',
        nextNodeId: 'cont-relation-goal',
      },
    ],
  },
  'one-sample-normality': {
    kind: 'question',
    id: 'one-sample-normality',
    stepLabel: 'Step 3 · 정규성 확인',
    prompt: '표본이 정규성 가정(Shapiro-Wilk p > 0.05 또는 대표본 n ≥ 30)을 만족하나요?',
    choices: [
      {
        label: '예 (정규성 만족)',
        description: '모수 검정 적용 가능',
        nextNodeId: 'res-one-sample-t',
      },
      {
        label: '아니오 (소표본 + 심한 비정규/이상치)',
        description: '순위 기반 비모수 검정 권장',
        nextNodeId: 'res-wilcoxon-one',
      },
    ],
  },
  'two-group-independence': {
    kind: 'question',
    id: 'two-group-independence',
    stepLabel: 'Step 3 · 표본 독립성',
    prompt: '비교하는 두 집단의 관측치가 서로 독립인가요, 아니면 짝지어진(대응) 자료인가요?',
    choices: [
      {
        label: '독립 2집단 (예: A안 vs B안 서로 다른 사용자)',
        nextNodeId: 'two-ind-normality',
      },
      {
        label: '대응 2집단 (예: 동일 대상의 사전 vs 사후 측정)',
        nextNodeId: 'two-paired-normality',
      },
    ],
  },
  'two-ind-normality': {
    kind: 'question',
    id: 'two-ind-normality',
    stepLabel: 'Step 4 · 정규성 확인',
    prompt: '두 집단 각각이 정규성 가정을 만족하나요?',
    choices: [
      {
        label: '예 (정규성 만족)',
        nextNodeId: 'two-ind-equal-var',
      },
      {
        label: '아니오 (비정규 분포 또는 순서척도)',
        nextNodeId: 'res-mann-whitney',
      },
    ],
  },
  'two-ind-equal-var': {
    kind: 'question',
    id: 'two-ind-equal-var',
    stepLabel: 'Step 5 · 등분산성 확인 (Levene)',
    prompt: '두 집단의 분산이 같다는 등분산성(Levene p ≥ 0.05)이 성립하나요?',
    helper: '불확실할 때는 Welch t-검정(equal_var=False)이 더 안전합니다.',
    choices: [
      {
        label: '예 (등분산 만족, Levene p ≥ 0.05)',
        nextNodeId: 'res-student-t',
      },
      {
        label: '아니오 / 불확실 (이분산, Levene p < 0.05)',
        nextNodeId: 'res-welch-t',
      },
    ],
  },
  'two-paired-normality': {
    kind: 'question',
    id: 'two-paired-normality',
    stepLabel: 'Step 4 · 차이값의 정규성',
    prompt: '사전·사후 차이값(d = after - before)이 정규성을 만족하나요?',
    choices: [
      {
        label: '예 (정규성 만족)',
        nextNodeId: 'res-paired-t',
      },
      {
        label: '아니오 (비정규 분포)',
        nextNodeId: 'res-wilcoxon-paired',
      },
    ],
  },
  'multi-group-normality': {
    kind: 'question',
    id: 'multi-group-normality',
    stepLabel: 'Step 3 · 정규성 확인',
    prompt: '각 집단이 정규성 및 등분산성 가정을 만족하나요?',
    choices: [
      {
        label: '예 (정규성 · 등분산성 만족)',
        nextNodeId: 'res-oneway-anova',
      },
      {
        label: '아니오 (비정규 또는 순위 데이터)',
        nextNodeId: 'res-kruskal',
      },
    ],
  },
  'cont-relation-goal': {
    kind: 'question',
    id: 'cont-relation-goal',
    stepLabel: 'Step 3 · 분석 목적',
    prompt: '두 변수 간 관계의 강도를 측정하려는 것인가요, 예측 모형을 적합하려는 것인가요?',
    choices: [
      {
        label: '선형 상관관계 측정 (정규성·선형성 만족)',
        nextNodeId: 'res-pearson',
      },
      {
        label: '단조 상관관계 측정 (비선형·순위·이상치 존재)',
        nextNodeId: 'res-spearman',
      },
      {
        label: '종속변수 예측 및 각 독립변수의 순효과 추정',
        nextNodeId: 'res-ols',
      },
    ],
  },
  'cat-design': {
    kind: 'question',
    id: 'cat-design',
    stepLabel: 'Step 2 · 범주형 검정 유형',
    prompt: '범주형 데이터로 어떤 가설을 검정하려 하나요?',
    choices: [
      {
        label: '이항 성공 비율과 기준 비율(p₀) 비교',
        description: '예: 전환율이 기존 10%보다 높아졌는지 검정',
        nextNodeId: 'res-binom-prop',
      },
      {
        label: '단일 범주 변수의 관측 빈도와 기대비율 비교 (적합도)',
        description: '예: 주사위 6개 눈의 빈도가 균일한지 검정',
        nextNodeId: 'res-chi2-gof',
      },
      {
        label: '두 범주형 변수 간 독립성 / 동질성 검정 (교차표)',
        description: '예: 성별과 상품 선호도 간 관련성 여부',
        nextNodeId: 'cat-expected-freq',
      },
    ],
  },
  'cat-expected-freq': {
    kind: 'question',
    id: 'cat-expected-freq',
    stepLabel: 'Step 3 · 기대빈도 조건 확인',
    prompt: '분할표에서 기대빈도가 5 미만인 셀이 전체의 20% 이하인가요?',
    choices: [
      {
        label: '예 (충분한 표본 크기)',
        nextNodeId: 'res-chi2-indep',
      },
      {
        label: '아니오 (소표본 2×2 분할표)',
        nextNodeId: 'res-fisher',
      },
    ],
  },

  // --- Result Nodes ---
  'res-one-sample-t': {
    kind: 'result',
    id: 'res-one-sample-t',
    title: '단일표본 t-검정',
    titleEn: 'One-sample t-test',
    summary: '하나의 표본평균이 알려진 기준 모평균 μ₀와 유의하게 다른지 검정합니다.',
    nullHypothesis: String.raw`$H_0: \mu = \mu_0$`,
    assumptions: ['표본의 독립 추출', '모집단 정규성(또는 중심극한정리에 의한 대표본)'],
    pythonCode: `from scipy import stats

t_stat, p_val = stats.ttest_1samp(sample, popmean=75.0, alternative='two-sided')
print(f"t={t_stat:.4f}, p-value={p_val:.4f}")`,
    relatedTopicId: 'group-mean-comparison',
    suggestedDistribution: { type: 't', tail: 'two-sided', df1: 15 },
  },
  'res-wilcoxon-one': {
    kind: 'result',
    id: 'res-wilcoxon-one',
    title: 'Wilcoxon 부호순위 검정 (단일표본)',
    titleEn: 'One-sample Wilcoxon Signed-Rank Test',
    summary: '정규성 가정이 깨진 단일 표본에서 중앙값이 기준값 m₀와 다른지 검정하는 비모수 방법입니다.',
    nullHypothesis: String.raw`$H_0: \text{Median}(X) = m_0$`,
    assumptions: ['독립 표본', '기준값 대비 차이 분포의 대칭성'],
    pythonCode: `import numpy as np
from scipy import stats

diff = np.asarray(sample) - 75.0
stat, p_val = stats.wilcoxon(diff, alternative='two-sided')
print(f"W={stat:.4f}, p-value={p_val:.4f}")`,
    relatedTopicId: 'normality-nonparametric',
  },
  'res-student-t': {
    kind: 'result',
    id: 'res-student-t',
    title: '독립표본 Student t-검정',
    titleEn: "Independent Two-sample Student's t-test",
    summary: '등분산성이 성립하는 두 독립 집단의 모평균 차이를 합동분산으로 검정합니다.',
    nullHypothesis: String.raw`$H_0: \mu_1 = \mu_2$`,
    assumptions: ['두 집단 간 독립성', '각 집단의 정규성', '등분산성 (Levene p ≥ 0.05)'],
    pythonCode: `from scipy import stats

t_stat, p_val = stats.ttest_ind(group_a, group_b, equal_var=True)
print(f"Student t={t_stat:.4f}, p-value={p_val:.4f}")`,
    relatedTopicId: 'group-mean-comparison',
    suggestedDistribution: { type: 't', tail: 'two-sided', df1: 20 },
  },
  'res-welch-t': {
    kind: 'result',
    id: 'res-welch-t',
    title: "독립표본 Welch's t-검정",
    titleEn: "Welch's t-test (Unequal Variances)",
    summary: '등분산 가정이 기각되었거나 불확실한 두 독립 집단의 평균을 Satterthwaite 자유도로 비교합니다.',
    nullHypothesis: String.raw`$H_0: \mu_1 = \mu_2$`,
    assumptions: ['두 집단 간 독립성', '각 집단의 정규성 (등분산 가정 불필요)'],
    pythonCode: `from scipy import stats

t_stat, p_val = stats.ttest_ind(group_a, group_b, equal_var=False)
print(f"Welch t={t_stat:.4f}, p-value={p_val:.4f}")`,
    relatedTopicId: 'group-mean-comparison',
    suggestedDistribution: { type: 't', tail: 'two-sided', df1: 18 },
  },
  'res-mann-whitney': {
    kind: 'result',
    id: 'res-mann-whitney',
    title: 'Mann-Whitney U 검정',
    titleEn: 'Mann-Whitney U Test (Wilcoxon Rank-Sum)',
    summary: '정규성 가정을 만족하지 않는 두 독립 집단의 분포 위치(순위합) 차이를 검정하는 비모수 방법입니다.',
    nullHypothesis: String.raw`$H_0: P(X > Y) = P(X < Y)$`,
    assumptions: ['두 집단 간 독립성', '순서척도 이상의 측정값'],
    pythonCode: `from scipy import stats

u_stat, p_val = stats.mannwhitneyu(group_a, group_b, alternative='two-sided')
print(f"U={u_stat:.4f}, p-value={p_val:.4f}")`,
    relatedTopicId: 'normality-nonparametric',
  },
  'res-paired-t': {
    kind: 'result',
    id: 'res-paired-t',
    title: '대응표본 t-검정',
    titleEn: 'Paired-samples t-test',
    summary: '동일 대상의 사전·사후(또는 짝지어진 쌍) 차이 평균이 0과 다른지 검정합니다.',
    nullHypothesis: String.raw`$H_0: \mu_d = 0 \quad (d_i = x_{\text{after}, i} - x_{\text{before}, i})$`,
    assumptions: ['짝지어진 쌍 간의 독립성', '차이값 d의 정규성'],
    pythonCode: `from scipy import stats

t_stat, p_val = stats.ttest_rel(after, before)
print(f"Paired t={t_stat:.4f}, p-value={p_val:.4f}")`,
    relatedTopicId: 'group-mean-comparison',
    suggestedDistribution: { type: 't', tail: 'two-sided', df1: 14 },
  },
  'res-wilcoxon-paired': {
    kind: 'result',
    id: 'res-wilcoxon-paired',
    title: 'Wilcoxon 부호순위 검정 (대응표본)',
    titleEn: 'Paired Wilcoxon Signed-Rank Test',
    summary: '대응표본의 차이값이 정규성을 만족하지 않을 때 사용하는 비모수 대안 검정입니다.',
    nullHypothesis: String.raw`$H_0: \text{Median}(d) = 0$`,
    assumptions: ['짝지어진 관측쌍', '차이값 분포의 대칭성'],
    pythonCode: `from scipy import stats

w_stat, p_val = stats.wilcoxon(after, before, alternative='two-sided')
print(f"W={w_stat:.4f}, p-value={p_val:.4f}")`,
    relatedTopicId: 'normality-nonparametric',
  },
  'res-oneway-anova': {
    kind: 'result',
    id: 'res-oneway-anova',
    title: '일원배치 분산분석 (One-way ANOVA) + Tukey HSD',
    titleEn: 'One-way ANOVA & Post-hoc Tukey HSD',
    summary: '3개 이상 독립 집단의 평균 차이를 단일 F-검정으로 평가하고, 유의 시 Tukey HSD 사후검정을 수행합니다.',
    nullHypothesis: String.raw`$H_0: \mu_1 = \mu_2 = \dots = \mu_k$`,
    assumptions: ['집단 간 독립성', '각 집단의 정규성', '등분산성 (Levene p ≥ 0.05)'],
    pythonCode: `from scipy import stats
from statsmodels.stats.multicomp import pairwise_tukeyhsd

f_stat, p_val = stats.f_oneway(grp_a, grp_b, grp_c)
print(f"ANOVA F={f_stat:.4f}, p-value={p_val:.6f}")

# 유의(p < 0.05) 시 사후검정
tukey = pairwise_tukeyhsd(endog=df['score'], groups=df['group'], alpha=0.05)
print(tukey)`,
    relatedTopicId: 'anova-advanced-posthoc',
    suggestedDistribution: { type: 'f', tail: 'right', df1: 3, df2: 20 },
  },
  'res-kruskal': {
    kind: 'result',
    id: 'res-kruskal',
    title: 'Kruskal-Wallis H 검정',
    titleEn: 'Kruskal-Wallis Rank-Sum Test',
    summary: '3개 이상 독립 집단에서 정규성 가정이 위배될 때 사용하는 일원배치 ANOVA의 비모수 대안입니다.',
    nullHypothesis: String.raw`$H_0: \text{모든 집단의 분포(중앙값)가 동일하다}$`,
    assumptions: ['집단 간 독립성', '순서척도 이상'],
    pythonCode: `from scipy import stats

h_stat, p_val = stats.kruskal(grp_a, grp_b, grp_c)
print(f"Kruskal-Wallis H={h_stat:.4f}, p-value={p_val:.4f}")`,
    relatedTopicId: 'normality-nonparametric',
    suggestedDistribution: { type: 'chisq', tail: 'right', df1: 2 },
  },
  'res-pearson': {
    kind: 'result',
    id: 'res-pearson',
    title: 'Pearson 상관분석',
    titleEn: 'Pearson Correlation Test',
    summary: '두 연속형 변수 간의 직선적 선형 관계의 강도와 방향(r ∈ [-1, 1]) 및 유의성을 검정합니다.',
    nullHypothesis: String.raw`$H_0: \rho = 0$`,
    assumptions: ['선형 관계', '이변량 정규성', '극단적 이상치 부재'],
    pythonCode: `from scipy import stats

r, p_val = stats.pearsonr(x, y)
print(f"Pearson r={r:.4f}, p-value={p_val:.6f}")`,
    relatedTopicId: 'correlation-regression',
    suggestedDistribution: { type: 't', tail: 'two-sided', df1: 28 },
  },
  'res-spearman': {
    kind: 'result',
    id: 'res-spearman',
    title: 'Spearman 순위상관분석',
    titleEn: "Spearman's Rank Correlation",
    summary: '비선형 단조 관계이거나 이상치·순위 데이터가 있을 때 순위 기반으로 상관성을 검정합니다.',
    nullHypothesis: String.raw`$H_0: \rho_s = 0$`,
    assumptions: ['단조(Monotonic) 관계', '순서척도 이상'],
    pythonCode: `from scipy import stats

rho, p_val = stats.spearmanr(x, y)
print(f"Spearman rho={rho:.4f}, p-value={p_val:.6f}")`,
    relatedTopicId: 'correlation-regression',
  },
  'res-ols': {
    kind: 'result',
    id: 'res-ols',
    title: '단순 / 다중 선형회귀 (OLS)',
    titleEn: 'Ordinary Least Squares Regression',
    summary: '독립변수들로 연속형 종속변수를 설명·예측하며 F-검정, 개별 계수 t-검정, R² 및 잔차를 진단합니다.',
    nullHypothesis: String.raw`$H_0: \beta_1 = \dots = \beta_p = 0 \text{ (전체 모형)}, \quad H_0: \beta_j = 0 \text{ (개별 변수)}$`,
    assumptions: ['선형성(Linearity)', '잔차 독립성(Durbin-Watson ≈ 2)', '잔차 정규성(JB p > 0.05)', '등분산성 및 다중공선성 없음(VIF < 10)'],
    pythonCode: `from statsmodels.formula.api import ols

model = ols('sales ~ ad_spend + discount', data=df).fit()
print(model.summary())`,
    relatedTopicId: 'correlation-regression',
    suggestedDistribution: { type: 'f', tail: 'right', df1: 2, df2: 27 },
  },
  'res-binom-prop': {
    kind: 'result',
    id: 'res-binom-prop',
    title: '이항검정 / 단일 모비율 Z-검정',
    titleEn: 'Exact Binomial Test / One-proportion Z-test',
    summary: '관측된 성공 비율이 기준 모비율 p₀와 다른지 검정합니다(소표본은 이항검정, 대표본은 Z-검정).',
    nullHypothesis: String.raw`$H_0: p = p_0$`,
    assumptions: ['독립 시행(베르누이 시행)', '일정한 성공 확률 p'],
    pythonCode: `from scipy import stats
from statsmodels.stats.proportion import proportions_ztest

# 정확 이항검정 (소표본 포함 항상 유효)
res = stats.binomtest(k=62, n=100, p=0.5, alternative='two-sided')
print(f"Binomial p-value={res.pvalue:.4f}")

# 대표본 모비율 Z-검정
z_stat, p_val = proportions_ztest(count=62, nobs=100, value=0.5)
print(f"Z={z_stat:.4f}, p-value={p_val:.4f}")`,
    relatedTopicId: 'hypothesis-testing',
    suggestedDistribution: { type: 'normal', tail: 'two-sided' },
  },
  'res-chi2-gof': {
    kind: 'result',
    id: 'res-chi2-gof',
    title: '카이제곱 적합도 검정',
    titleEn: 'Chi-Square Goodness-of-Fit Test',
    summary: '관측 도수 분포가 이론적 기대비율과 일치하는지 검정합니다.',
    nullHypothesis: String.raw`$H_0: O_i \text{는 기대비율 } E_i \text{를 따른다}$`,
    assumptions: ['관측치 독립성', '각 범주의 기대빈도 ≥ 5'],
    pythonCode: `from scipy import stats

observed = [18, 22, 16, 25, 19, 20]
expected = [20, 20, 20, 20, 20, 20]
chi2_stat, p_val = stats.chisquare(f_obs=observed, f_exp=expected)
print(f"Chi2={chi2_stat:.4f}, p-value={p_val:.4f}")`,
    relatedTopicId: 'categorical-chi-square',
    suggestedDistribution: { type: 'chisq', tail: 'right', df1: 5 },
  },
  'res-chi2-indep': {
    kind: 'result',
    id: 'res-chi2-indep',
    title: '카이제곱 독립성 검정',
    titleEn: 'Chi-Square Test of Independence',
    summary: '교차분할표(r × c)에서 두 범주형 변수 간에 통계적 관련성이 있는지 검정합니다.',
    nullHypothesis: String.raw`$H_0: \text{두 범주형 변수는 서로 독립이다}$`,
    assumptions: ['관측치 독립성', '기대빈도 < 5인 셀이 전체의 20% 이하'],
    pythonCode: `from scipy import stats

table = [[30, 15], [12, 28]]
chi2_stat, p_val, dof, expected = stats.chi2_contingency(table)
print(f"Chi2={chi2_stat:.4f}, df={dof}, p-value={p_val:.4f}")`,
    relatedTopicId: 'categorical-chi-square',
    suggestedDistribution: { type: 'chisq', tail: 'right', df1: 1 },
  },
  'res-fisher': {
    kind: 'result',
    id: 'res-fisher',
    title: 'Fisher 정확검정',
    titleEn: "Fisher's Exact Test",
    summary: '기대빈도가 5 미만인 셀이 많은 소표본 2×2 분할표에서 두 범주형 변수의 독립성을 정확히 검정합니다.',
    nullHypothesis: String.raw`$H_0: \text{Odds Ratio} = 1 \text{ (두 변수는 독립)}$`,
    assumptions: ['2×2 분할표', '행·열 주변합 고정 가정'],
    pythonCode: `from scipy import stats

table = [[6, 1], [2, 7]]
odds_ratio, p_val = stats.fisher_exact(table, alternative='two-sided')
print(f"Odds Ratio={odds_ratio:.4f}, p-value={p_val:.4f}")`,
    relatedTopicId: 'categorical-chi-square',
  },
};
