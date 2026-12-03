import type { QuizQuestion } from '@/types/content';

export const nonparametricQuizzes: QuizQuestion[] = [
  {
    id: 'q-nonparam-01',
    topicId: 'normality-nonparametric',
    subject: 'statistics',
    type: 'theory',
    difficulty: 'basic',
    question: String.raw`표본 크기 $n = 35$인 데이터에 대해 정규성 검정(` + '`stats.shapiro`' + String.raw`)과 등분산성 검정(` + '`stats.levene`' + String.raw`)을 수행했을 때, 모수 검정(Student $t$-검정)을 적용하기 위한 조건으로 옳은 것은?`,
    options: [
      'Shapiro-Wilk p < 0.05 그리고 Levene p < 0.05',
      'Shapiro-Wilk p ≥ 0.05 그리고 Levene p ≥ 0.05',
      'Shapiro-Wilk p < 0.05 그리고 Levene p ≥ 0.05',
      'Shapiro-Wilk p ≥ 0.05 그리고 Levene p < 0.05',
      'Shapiro-Wilk 통계량 W가 0에 가까울수록 정규성을 만족한다',
    ],
    correctIndex: 1,
    explanation:
      'Shapiro-Wilk 검정의 귀무가설은 "정규분포를 따른다", Levene 검정의 귀무가설은 "집단 간 분산이 같다"입니다. 따라서 두 검정 모두 귀무가설을 기각하지 못하는 p ≥ 0.05일 때 모수 가정(정규성·등분산성)이 충족된 것으로 판단합니다.',
    optionExplanations: [
      '오답: 두 검정 모두 p < 0.05이면 정규성과 등분산성 가정이 기각(위배)된 것입니다.',
      '정답: 두 사전 가정 검정 모두 H₀가 "가정 만족"이므로 p ≥ 0.05여야 Student t-검정 조건을 충족합니다.',
      '오답: Shapiro-Wilk p < 0.05이면 정규성 가정이 깨진 상태입니다.',
      '오답: Levene p < 0.05이면 등분산이 기각되므로 Student t가 아니라 Welch t(equal_var=False)를 써야 합니다.',
      '오답: Shapiro-Wilk 통계량 W는 1에 가까울수록 정규분포에 가깝고, 0에 가까우면 비정규입니다.',
    ],
  },
  {
    id: 'q-nonparam-02',
    topicId: 'normality-nonparametric',
    subject: 'statistics',
    type: 'theory',
    difficulty: 'intermediate',
    question: String.raw`등분산성 검정인 ` + '`scipy.stats.levene`' + String.raw`과 ` + '`scipy.stats.bartlett`' + String.raw`의 차이에 대한 설명으로 가장 옳은 것은?`,
    options: [
      'Bartlett 검정은 비모수 검정이므로 극단 이상치가 있어도 전혀 영향을 받지 않는다.',
      'Levene 검정(기본 center="median")은 비정규 분포에도 강건하지만, Bartlett 검정은 정규성 가정에 매우 민감해 비정규 분포에서 등분산이 성립해도 잘못 기각하기 쉽다.',
      'Levene 검정은 반드시 각 집단이 완벽한 정규분포를 따를 때만 실행할 수 있다.',
      'Bartlett 검정은 2개 집단만 비교 가능하고 3개 집단 이상에는 사용할 수 없다.',
      'Levene 검정에서 p < 0.05가 나오면 두 집단 간 평균이 유의하게 다르다는 뜻이다.',
    ],
    correctIndex: 1,
    explanation:
      'Bartlett 검정은 정규성 가정이 성립할 때는 검정력이 높지만 비정규성이나 이상치에 매우 민감하게 반응해 거짓 양성(기각)을 잘 일으킵니다. 반면 Levene 검정은 중앙값(`center="median"`)을 기본으로 사용해 비정규 자료에도 강건합니다.',
    optionExplanations: [
      '오답: Bartlett 검정은 정규분포 가정을 강하게 요구하는 검정으로 이상치에 극도로 취약합니다.',
      '정답: Levene(강건) vs Bartlett(정규성 민감)의 핵심 차이를 정확히 설명했습니다.',
      '오답: Levene 검정은 정규성 가정이 다소 깨져도 안정적으로 동작하도록 설계되었습니다.',
      '오답: Levene과 Bartlett 모두 2개 이상의 여러 집단(k ≥ 2) 분산 동일성을 동시에 검정합니다.',
      '오답: Levene 검정은 평균이 아니라 분산의 동일성(등분산성)을 검정합니다.',
    ],
  },
  {
    id: 'q-nonparam-03',
    topicId: 'normality-nonparametric',
    subject: 'statistics',
    type: 'theory',
    difficulty: 'basic',
    question: '모수 검정의 가정이 위배되었을 때 대응하는 비모수 검정 및 `scipy.stats` 함수 연결이 **모두** 올바른 것은?',
    options: [
      '독립 2집단: wilcoxon / 대응 2집단: mannwhitneyu / 독립 3+집단: kruskal',
      '독립 2집단: mannwhitneyu / 대응 2집단: wilcoxon / 독립 3+집단: kruskal',
      '독립 2집단: kruskal / 대응 2집단: mannwhitneyu / 독립 3+집단: spearmanr',
      '독립 2집단: mannwhitneyu / 대응 2집단: f_oneway / 상관: kendalltau',
      '단일표본: mannwhitneyu / 대응 2집단: wilcoxon / 독립 3+집단: bartlett',
    ],
    correctIndex: 1,
    explanation:
      '독립 2집단(ttest_ind 대안)은 Mann-Whitney U(`mannwhitneyu`, Wilcoxon Rank-Sum과 동치), 대응 2집단(ttest_rel 대안) 및 단일표본은 Wilcoxon 부호순위(`wilcoxon`), 3집단 이상(ANOVA 대안)은 Kruskal-Wallis H(`kruskal`)입니다.',
    optionExplanations: [
      '오답: 독립 2집단(mannwhitneyu)과 대응 2집단(wilcoxon)의 함수가 서로 뒤바뀌었습니다.',
      '정답: 독립 2집단(mannwhitneyu), 대응 2집단(wilcoxon), 3집단 이상(kruskal) 연결이 모두 정확합니다.',
      '오답: kruskal은 3집단 이상용이고, spearmanr은 상관분석 함수입니다.',
      '오답: f_oneway는 모수 일원배치 ANOVA 함수입니다.',
      '오답: 단일표본 비모수 중앙값 검정은 mannwhitneyu가 아니라 wilcoxon(x - m0)이며 bartlett은 등분산 검정입니다.',
    ],
  },
  {
    id: 'q-nonparam-04',
    topicId: 'normality-nonparametric',
    subject: 'statistics',
    type: 'theory',
    difficulty: 'intermediate',
    question: '비모수 검정(Kruskal-Wallis H, Mann-Whitney U, Wilcoxon 부호순위)의 성질과 한계에 대한 설명으로 가장 옳은 것은?',
    options: [
      '비모수 검정은 표본 간 독립성 가정이 깨진 반복측정 자료에도 Mann-Whitney U를 그대로 적용할 수 있다.',
      'Kruskal-Wallis H 통계량은 대표본에서 자유도 k - 1인 F-분포를 따른다.',
      '모수 검정의 정규성·등분산성 가정이 실제로 만족될 때도 비모수 검정이 항상 모수 검정보다 검정력(Power)이 높다.',
      '비모수 검정도 독립성(독립표본) 또는 차이 분포 대칭성(Wilcoxon) 같은 가정은 필요하며, Kruskal-Wallis 유의 시 Dunn’s test 등 사후검정이 필요하다.',
      '비모수 검정은 모든 값을 순위로 바꾸므로 표본 크기가 3개 미만이어도 항상 유의한 p-value를 얻는다.',
    ],
    correctIndex: 3,
    formulaLatex: String.raw`H = \frac{12}{N(N+1)}\sum_{i=1}^{k}\frac{R_i^2}{n_i} - 3(N+1) \xrightarrow{d} \chi^2(k-1)`,
    explanation:
      '비모수 검정은 모집단의 분포 형태(정규성) 가정만 완화할 뿐 독립성이나 대칭성 같은 구조적 가정은 여전히 필요합니다. 또한 모수 가정 충족 시 검정력은 모수 검정이 더 높고, Kruskal-Wallis H는 χ²(k-1) 분포에 근사하며 유의 시 Dunn’s test 등으로 사후검정을 합니다.',
    optionExplanations: [
      '오답: 반복측정(대응) 자료에는 독립성 가정이 깨지므로 Mann-Whitney U 대신 Wilcoxon 부호순위를 써야 합니다.',
      '오답: Kruskal-Wallis H 통계량은 F-분포가 아니라 자유도 k - 1인 카이제곱(χ²) 분포에 근사합니다.',
      '오답: 정규성 등 모수 가정이 충족될 때는 원자료 정보를 모두 쓰는 모수 검정이 비모수 검정보다 검정력이 높습니다.',
      '정답: 비모수 검정의 구조적 가정 유지 및 Kruskal-Wallis 유의 시 사후검정 필요성을 정확히 설명했습니다.',
      '오답: 표본 크기가 너무 작으면 순위 조합 수가 적어 아무리 극단적이어도 p < 0.05에 도달할 수 없습니다.',
    ],
  },
  {
    id: 'q-nonparam-05',
    topicId: 'normality-nonparametric',
    subject: 'statistics',
    type: 'theory',
    difficulty: 'intermediate',
    question: 'Mann-Whitney U 검정과 Spearman 순위상관계수(ρ_s)에 대한 설명으로 옳은 것은?',
    options: [
      'Mann-Whitney U 검정에서 U₁ + U₂는 항상 n₁ + n₂와 같다.',
      'Mann-Whitney U의 엄밀한 귀무가설은 두 집단의 확률적 우월성이 같다는 것(P(X > Y) = P(X < Y))이며, 두 분포의 모양이 유사할 때 중앙값 차이 검정으로 해석한다.',
      'Spearman 상관계수는 변수 간 직선적 선형 관계만 측정할 수 있어 지수함수 y = eˣ에서는 0이 나온다.',
      '두 변수의 관측치가 (1, 10), (2, 20), (3, 1000)일 때 Spearman 순위상관계수는 이상치 1000 때문에 0.5 이하로 떨어진다.',
      'scipy.stats.shapiro는 표본 크기가 50,000 이상일수록 가장 정확하고 신뢰할 수 있는 검정이다.',
    ],
    correctIndex: 1,
    formulaLatex: String.raw`U_1 + U_2 = n_1 n_2, \qquad \rho_s = 1 - \frac{6\sum d_i^2}{n(n^2-1)}`,
    explanation:
      'Mann-Whitney U는 두 집단의 모든 쌍 (X, Y) 비교에서 P(X > Y) = 0.5를 검정하며 U₁ + U₂ = n₁n₂를 만족합니다. Spearman ρ_s는 순위 기반이므로 (1,10), (2,20), (3,1000)이나 y = eˣ 같은 순증가 단조 관계에서 정확히 1.0이 됩니다.',
    optionExplanations: [
      '오답: U₁ + U₂는 n₁ + n₂가 아니라 두 표본 크기의 곱 n₁·n₂와 같습니다.',
      '정답: Mann-Whitney U의 정확한 귀무가설(확률적 우월성 동등)과 중앙값 해석 조건을 정확히 기술했습니다.',
      '오답: y = eˣ는 단조 증가 함수이므로 순위가 완전히 일치하여 Spearman ρ_s = 1.0이 나옵니다.',
      '오답: (1,2,3)과 (10,20,1000)은 순위가 모두 (1,2,3)으로 일치하므로 Spearman ρ_s = 1.0입니다.',
      '오답: shapiro는 n = 3 ~ 5,000에 적합하며 n > 5,000에서는 정확도 경고 및 과민 기각 문제가 있습니다.',
    ],
  },
  {
    id: 'q-nonparam-06',
    topicId: 'normality-nonparametric',
    subject: 'statistics',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question: '아래는 이상치가 포함된 두 독립 집단(A, B, 각 n=6)에 대한 사전 가정 검정 및 평균/위치 비교 결과표이다. 유의수준 α = 0.05에서 가장 타당한 해석은?',
    codeSnippet: `from scipy import stats

w_a, p_norm_a = stats.shapiro(grp_a)
w_b, p_norm_b = stats.shapiro(grp_b)
lev_s, lev_p  = stats.levene(grp_a, grp_b, center='median')
bart_s, bart_p = stats.bartlett(grp_a, grp_b)
t_w, p_welch  = stats.ttest_ind(grp_a, grp_b, equal_var=False)
u_s, p_mwu    = stats.mannwhitneyu(grp_a, grp_b)`,
    resultTable: {
      id: 'quiz-nonparam-table-01',
      title: '사전 진단(Shapiro/Levene/Bartlett) 및 Welch t vs Mann-Whitney U 비교',
      sourceLibrary: 'scipy',
      columns: ['검정 항목', '통계량', 'p-value'],
      rows: [
        ['Shapiro-Wilk (Group A)', 0.564, 0.0002],
        ['Shapiro-Wilk (Group B)', 0.982, 0.9605],
        ['Levene (center="median")', 0.453, 0.5162],
        ['Bartlett', 18.742, 0.000015],
        ['Welch t-test', 1.242, 0.2693],
        ['Mann-Whitney U', 34.5, 0.0099],
      ],
      interpretationPoints: [
        'Group A의 Shapiro-Wilk p = 0.0002 < 0.05로 정규성 가정이 깨졌으므로 소표본에서 비모수 Mann-Whitney U(p=0.0099)를 선택해야 합니다.',
        'Bartlett은 비정규에 민감해 p=0.000015로 기각되었으나 강건한 Levene은 p=0.5162로 등분산을 유지했습니다.',
      ],
    },
    options: [
      'Bartlett p = 0.000015가 더 작으므로 Group A의 정규성 여부와 무관하게 Bartlett 결과를 우선 채택한다.',
      'Group A의 정규성이 기각(p = 0.0002 < 0.05)된 소표본이므로 순위 기반 Mann-Whitney U(p = 0.0099 < 0.05)를 채택하여 두 집단 간 유의한 차이가 있다고 결론 내린다.',
      'Group B의 Shapiro-Wilk p = 0.9605 > 0.05이므로 두 집단 모두 정규성을 만족하며 Welch t-test(p=0.2693)로 기각하지 못한다.',
      'Levene p = 0.5162 > 0.05이므로 등분산성이 위배되었다고 판단한다.',
      'Welch t-검정과 Mann-Whitney U의 결론이 다르므로 둘 다 폐기하고 Wilcoxon 부호순위를 수행한다.',
    ],
    correctIndex: 1,
    explanation:
      '독립표본 t-검정은 두 집단 모두 정규성을 충족해야 합니다(소표본 n=6). Group A에서 Shapiro-Wilk p = 0.0002 < 0.05로 정규성이 깨졌고 이상치로 인해 Welch t-검정의 검정력이 떨어졌으므로, 비모수 대안인 Mann-Whitney U 검정(p = 0.0099 < 0.05)을 채택해 유의한 차이가 있다고 결론 내립니다.',
    optionExplanations: [
      '오답: Bartlett은 비정규 분포에서 과민 반응하므로 Group A가 비정규인 상황에서는 신뢰할 수 없고 Levene을 봐야 합니다.',
      '정답: 소표본 정규성 위배(Group A p=0.0002) 확인 → Mann-Whitney U 채택 → p=0.0099 < 0.05 결론이 정확합니다.',
      '오답: 독립표본 모수 검정은 비교하는 모든 집단이 각각 정규성(또는 대표본 CLT)을 만족해야 합니다.',
      '오답: Levene p = 0.5162 ≥ 0.05는 등분산성 귀무가설을 기각하지 못함(등분산 만족)을 의미합니다.',
      '오답: 두 집단은 독립 집단이므로 대응표본용 Wilcoxon 부호순위 검정을 적용할 수 없습니다.',
    ],
  },
  {
    id: 'q-nonparam-07',
    topicId: 'normality-nonparametric',
    subject: 'statistics',
    type: 'output-interpretation',
    difficulty: 'intermediate',
    question: String.raw`아래 ` + '`scipy.stats`' + String.raw` 비모수 검정 실행 결과표를 보고 내릴 수 있는 해석으로 옳지 **않은** 것은? (유의수준 $\alpha = 0.05$)`,
    codeSnippet: `from scipy import stats

w_stat, p_wil  = stats.wilcoxon(after, before, alternative='two-sided')
h_stat, p_kw   = stats.kruskal(grp_1, grp_2, grp_3)
rho_s, p_sp    = stats.spearmanr(x_rank, y_score)`,
    resultTable: {
      id: 'quiz-nonparam-table-02',
      title: '비모수 검정 3종 실행 결과표',
      sourceLibrary: 'scipy',
      columns: ['검정 함수', '적용 상황', '통계량', 'p-value'],
      rows: [
        ['stats.wilcoxon(after, before)', '대응 2집단 (n=15쌍)', 'W = 14.0', 0.0084],
        ['stats.kruskal(grp_1, grp_2, grp_3)', '독립 3집단 (각 n=10)', 'H = 11.42', 0.0033],
        ['stats.spearmanr(x_rank, y_score)', '순위/비선형 단조 상관', 'rho = 0.78', 0.0011],
      ],
      interpretationPoints: [
        'Wilcoxon p = 0.0084 < 0.05로 사전·사후 중앙값(차이)에 유의한 변화가 있습니다.',
        'Kruskal-Wallis p = 0.0033 < 0.05로 적어도 한 집단의 분포 위치가 다르며, 이후 Dunn’s test 등 사후검정이 필요합니다.',
      ],
    },
    options: [
      'wilcoxon 결과 p = 0.0084 < 0.05이므로 사전·사후 차이의 중앙값이 0이라는 귀무가설을 기각한다.',
      'kruskal 결과 p = 0.0033 < 0.05이므로 3개 집단 중 적어도 한 집단의 분포 위치가 다르다.',
      'kruskal에서 유의한 차이가 나왔으므로 구체적인 집단 쌍을 구분하려면 Dunn’s test 등의 사후검정을 수행해야 한다.',
      'spearmanr의 rho = 0.78, p = 0.0011 < 0.05이므로 두 변수 간에 유의한 양의 단조 상관관계가 있다.',
      'kruskal 통계량 H = 11.42는 자유도 3인 t-분포를 따르며 세 집단 모두 서로 유의하게 다름을 이미 확정한다.',
    ],
    correctIndex: 4,
    explanation:
      'Kruskal-Wallis H 통계량은 t-분포가 아니라 자유도 k - 1 = 3 - 1 = 2인 카이제곱(χ²) 분포에 근사하며, ANOVA와 마찬가지로 "적어도 한 집단 이상 다름"만 알려주므로 어느 쌍이 다른지는 사후검정(Dunn’s test 등)을 거쳐야 알 수 있습니다.',
    optionExplanations: [
      '오답(옳은 설명): Wilcoxon 부호순위 검정의 p = 0.0084 < 0.05이므로 유의한 전후 변화가 있습니다.',
      '오답(옳은 설명): Kruskal-Wallis p = 0.0033 < 0.05는 적어도 한 집단의 분포 위치가 다름을 뜻합니다.',
      '오답(옳은 설명): Kruskal-Wallis 유의 후 구체적 쌍 비교에는 Dunn’s test(Bonferroni/Holm 보정)를 사용합니다.',
      '오답(옳은 설명): Spearman rho = 0.78(p = 0.0011)은 유의한 양의 단조 상관관계를 나타냅니다.',
      '정답(옳지 않은 설명): H는 자유도 k-1=2인 카이제곱 분포에 근사하며, 사후검정 없이 모든 쌍이 다르다고 확정할 수 없습니다.',
    ],
  },
];
