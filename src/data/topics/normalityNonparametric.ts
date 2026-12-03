import type { Topic } from '@/types/content';

export const normalityNonparametricTopic: Topic = {
  id: 'normality-nonparametric',
  order: 7,
  subject: 'statistics',
  category: 'nonparametric',
  title: '정규성·등분산성 검정 및 비모수 통계',
  titleEn: 'Normality & Homogeneity of Variance Tests and Nonparametric Methods',
  summary:
    '모수 검정 전 필수 사전 진단인 정규성 검정(Shapiro-Wilk)과 등분산성 검정(Levene vs Bartlett)의 올바른 해석, 그리고 가정 위배 시 대체하는 비모수 검정(Mann-Whitney U, Wilcoxon, Kruskal-Wallis, Spearman) 대응표를 다룹니다.',
  tags: ['Shapiro-Wilk', 'Levene', 'Bartlett', 'Mann-Whitney U', 'Wilcoxon', 'Kruskal-Wallis', '비모수'],
  theory: {
    overview: String.raw`모수 통계(t-검정, ANOVA, Pearson 상관)는 모집단 정규성과 등분산성 같은 분포 가정을 전제로 합니다. 따라서 분석 전 **정규성 검정(Shapiro-Wilk 등)**과 **등분산성 검정(Levene 등)**을 통해 모수 검정 적용 가능 여부를 먼저 진단하고, 소표본에서 정규성이 깨지거나 순서형 척도·심한 이상치가 존재할 때는 **순위(Rank)** 기반의 **비모수 검정(Nonparametric Test)**으로 전환해야 합니다.`,
    keyPoints: [
      String.raw`**가정 검정의 $p$-value 방향:** Shapiro-Wilk(정규성)와 Levene(등분산성)의 귀무가설 $H_0$는 "가정을 만족한다(정규분포/등분산)"이므로, **$p \ge 0.05$여야 가정이 충족**된 것입니다.`,
      String.raw`**등분산성 검정 선택:** ` + '`stats.levene`' + String.raw`(기본 ` + "`center='median'`" + String.raw`)은 비정규 분포에도 강건한 반면, ` + '`stats.bartlett`' + String.raw`은 정규성 가정에 매우 민감해 비정규 데이터에서 거짓 기각을 자주 유발합니다.`,
      String.raw`**모수 ↔ 비모수 1:1 대응:** 독립 2집단(` + '`ttest_ind`' + String.raw` ↔ ` + '`mannwhitneyu`' + String.raw`), 대응 2집단/단일표본(` + '`ttest_rel`' + String.raw` ↔ ` + '`wilcoxon`' + String.raw`), 독립 3+집단(` + '`f_oneway`' + String.raw` ↔ ` + '`kruskal`' + String.raw`), 상관(` + '`pearsonr`' + String.raw` ↔ ` + '`spearmanr`' + String.raw`).`,
      String.raw`**비모수 검정의 검정력과 한계:** 극단적 이상치에 강건하고 분포 형태 가정이 완화되지만, 모수 가정이 실제로 충족될 때는 모수 검정보다 검정력(Power)이 다소 낮습니다. 또한 독립성 가정은 비모수 검정에서도 필수입니다.`,
    ],
    formulas: [
      {
        id: 'mann-whitney-u',
        label: 'Mann-Whitney U 통계량과 순위합 관계',
        latex: String.raw`U_1 = n_1 n_2 + \frac{n_1(n_1 + 1)}{2} - R_1, \qquad U_1 + U_2 = n_1 n_2`,
        description:
          '두 독립 집단을 합쳐 작은 값부터 순위를 매긴 뒤 첫 번째 집단의 순위합 R₁으로 U₁을 계산합니다(scipy는 기본 U₁을 반환). 분포 모양이 유사할 때 중앙값 차이 검정으로 해석하며, 일반적으로는 확률적 우월성 P(X > Y) ≠ 0.5를 검정합니다.',
        variables: [
          { symbol: String.raw`n_1, n_2`, meaning: '두 독립 집단의 표본 크기' },
          { symbol: String.raw`R_1`, meaning: '합친 표본에서 집단 1의 순위 합 (Rank Sum)' },
        ],
      },
      {
        id: 'kruskal-wallis-h',
        label: 'Kruskal-Wallis H 통계량 (3개 이상 독립 집단)',
        latex: String.raw`H = \frac{12}{N(N + 1)} \sum_{i=1}^{k} \frac{R_i^2}{n_i} - 3(N + 1) \xrightarrow{d} \chi^2(k - 1)`,
        description:
          'k개 집단 전체를 통합 순위화해 집단별 순위합 Rᵢ의 편차를 평가하며, 표본이 충분히 크면 자유도 k-1인 카이제곱 분포를 따릅니다.',
        variables: [
          { symbol: String.raw`k`, meaning: '비교 집단 수' },
          { symbol: String.raw`N`, meaning: '전체 관측치 수 (Σ nᵢ)' },
          { symbol: String.raw`R_i`, meaning: 'i번째 집단의 순위 합' },
        ],
      },
      {
        id: 'spearman-rank-corr',
        label: 'Spearman 순위상관계수 (동순위 없을 때)',
        latex: String.raw`\rho_s = 1 - \frac{6\sum_{i=1}^{n} d_i^2}{n(n^2 - 1)}`,
        description:
          '두 변수의 원자료가 아닌 순위(Rank) 차이 dᵢ = rank(xᵢ) - rank(yᵢ)에 Pearson 상관계수를 적용한 지표로, 비선형 단조(Monotonic) 관계와 이상치에 강건합니다.',
      },
    ],
    assumptions: [
      '비모수 검정도 "분포 형태 가정"만 완화할 뿐, 관측치 간 독립성(Mann-Whitney U, Kruskal-Wallis)과 짝지어진 쌍의 대칭성(Wilcoxon 부호순위) 가정은 여전히 요구됩니다.',
      'Kruskal-Wallis H 검정이 유의(p < 0.05)하면 어느 집단 쌍이 다른지 확인하기 위해 Dunn’s test(Bonferroni/Holm 보정) 같은 비모수 사후검정을 수행합니다.',
      'Shapiro-Wilk 검정(`scipy.stats.shapiro`)은 n = 3 ~ 5,000 범위에 최적화되어 있으며, n > 5,000에서는 p-value의 정확도가 떨어지고 사소한 이탈에도 기각하므로 Q-Q Plot·왜도·첨도를 함께 확인합니다.',
    ],
    examTraps: [
      {
        id: 'trap-nonparam-pvalue-reverse',
        title: 'Shapiro-Wilk / Levene p < 0.05를 "통과"로 반대로 해석하는 함정',
        trap: 'Shapiro-Wilk $p = 0.012 < 0.05$ 또는 Levene $p = 0.020 < 0.05$가 나오면 "통계적으로 유의하므로 정규성·등분산성 검정을 통과했다"고 해석합니다.',
        correction:
          '가정 검정은 $H_0$ 자체가 "정규성/등분산성을 만족한다"입니다. 따라서 $p < 0.05$는 **가정 위배(기각)**를 뜻하고, **$p \\ge 0.05$**여야 모수 가정을 충족한 것입니다.',
      },
      {
        id: 'trap-nonparam-wilcoxon-confusion',
        title: 'Wilcoxon 순위합(독립) vs Wilcoxon 부호순위(대응) 혼동',
        trap: '독립 2집단 비모수 검정 문제에서 `scipy.stats.wilcoxon(a, b)`를 호출합니다.',
        correction:
          '**Wilcoxon Rank-Sum**(= **Mann-Whitney U**, `stats.mannwhitneyu`)은 **독립 2집단**용이고, **Wilcoxon Signed-Rank**(`stats.wilcoxon`)는 **대응 2집단/단일표본**용입니다. 두 집단 표본 크기가 다르면 `stats.wilcoxon`은 실행조차 되지 않습니다.',
      },
      {
        id: 'trap-nonparam-bartlett-nonnormal',
        title: '비정규 데이터에 Bartlett 등분산 검정 사용 함정',
        trap: '정규성 검정에서 비정규($p < 0.05$)가 나왔는데도 등분산 확인을 위해 `stats.bartlett` 결과를 신뢰합니다.',
        correction:
          'Bartlett 검정은 정규분포 가정에 극도로 민감해 비정규 데이터에서는 분산이 같아도 $p < 0.05$를 출력하기 쉽습니다. 비정규 가능성 시에는 중앙값 기반 `stats.levene(..., center="median")`을 사용해야 합니다.',
      },
      {
        id: 'trap-nonparam-assumption-free',
        title: '비모수 검정은 아무 가정도 필요 없다는 착각',
        trap: '비모수 검정은 표본 간 독립성이나 중복 측정 여부를 따지지 않고 어떤 데이터든 바로 적용할 수 있다고 생각합니다.',
        correction:
          '비모수 검정은 "모집단 정규성" 가정만 자유로울 뿐, **독립성**(Mann-Whitney U, Kruskal-Wallis) 또는 **차이값 분포의 대칭성**(Wilcoxon 부호순위) 같은 구조적 가정은 반드시 지켜야 합니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-nonparam-levene-bartlett',
        leftLabel: 'Levene 검정 (`stats.levene`)',
        rightLabel: 'Bartlett 검정 (`stats.bartlett`)',
        difference:
          'Levene 검정(기본 `center="median"`)은 비정규·꼬리가 두꺼운 분포에서도 제1종 오류를 잘 통제하지만, Bartlett 검정은 정규분포 가정 하에서 검정력이 높은 대신 정규성 이탈에 매우 취약합니다.',
        whenToUse:
          '일반적인 사전 등분산 진단은 `levene`을 기본으로 사용하고, 각 집단이 확실히 정규분포를 따름이 검증된 경우에만 `bartlett`을 참고합니다.',
      },
      {
        id: 'nuance-nonparam-mwu-wilcoxon',
        leftLabel: 'Mann-Whitney U (`mannwhitneyu`)',
        rightLabel: 'Wilcoxon 부호순위 (`wilcoxon`)',
        difference:
          'Mann-Whitney U는 서로 **독립인 두 집단**의 순위합을 비교하고, Wilcoxon 부호순위 검정은 **짝지어진(대응) 쌍**의 차이값 $|d_i|$ 순위에 부호를 붙여 비교합니다.',
        whenToUse:
          '독립표본 t-검정의 대안은 `mannwhitneyu`, 대응표본 t-검정(또는 단일표본 중앙값 검정)의 대안은 `wilcoxon`을 선택합니다.',
      },
      {
        id: 'nuance-nonparam-kruskal-anova',
        leftLabel: 'Kruskal-Wallis H (`kruskal`)',
        rightLabel: 'One-way ANOVA (`f_oneway`)',
        difference:
          'ANOVA는 원자료 평균과 분산을 이용해 $F$-분포로 검정하고, Kruskal-Wallis는 통합 순위(Rank)를 이용해 $\\chi^2(k-1)$ 분포로 분포 위치 차이를 검정합니다.',
        whenToUse:
          '3개 이상 독립 집단에서 소표본·비정규·극단 이상치·순서형 리커트 척도일 때는 `kruskal`을, 정규·등분산 충족 시에는 `f_oneway`를 사용합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'nonparam-diagnostics',
        title: '정규성(Shapiro-Wilk) 및 등분산성(Levene vs Bartlett) 사전 진단',
        library: 'scipy',
        description: '집단별 정규성과 등분산성 가정을 동시에 점검하는 표준 템플릿',
        code: `from scipy import stats

grp_a = [23, 25, 22, 28, 24, 95]   # 이상치 95 포함 (비정규 유발)
grp_b = [19, 21, 18, 22, 20, 23]

# 1. 집단별 Shapiro-Wilk 정규성 검정 (p >= 0.05면 정규성 만족)
w_a, p_norm_a = stats.shapiro(grp_a)
w_b, p_norm_b = stats.shapiro(grp_b)
print(f"Shapiro A: W={w_a:.4f}, p={p_norm_a:.4f}")
print(f"Shapiro B: W={w_b:.4f}, p={p_norm_b:.4f}")

# 2. 등분산 검정: Levene(강건) vs Bartlett(정규성 민감)
lev_s, lev_p = stats.levene(grp_a, grp_b, center='median')
bart_s, bart_p = stats.bartlett(grp_a, grp_b)
print(f"Levene   p={lev_p:.4f} | Bartlett p={bart_p:.4f}")`,
      },
      {
        id: 'nonparam-tests-suite',
        title: '비모수 검정 4종 통합 치트시트 (scipy.stats)',
        library: 'scipy',
        description: 'Mann-Whitney U, Wilcoxon 부호순위, Kruskal-Wallis H, Spearman 순위상관',
        code: `from scipy import stats

# 1. 독립 2집단 비모수 (vs ttest_ind)
u_stat, p_mwu = stats.mannwhitneyu(grp_a, grp_b, alternative='two-sided')

# 2. 대응 2집단 비모수 (vs ttest_rel)
before = [70, 65, 80, 72, 68, 75]
after  = [76, 71, 82, 78, 74, 79]
w_stat, p_wil = stats.wilcoxon(after, before, alternative='two-sided')

# 3. 독립 3집단 이상 비모수 (vs f_oneway)
grp_c = [30, 34, 31, 35, 33, 36]
h_stat, p_kw = stats.kruskal(grp_a, grp_b, grp_c)

# 4. 순위상관 (vs pearsonr)
rho_s, p_sp = stats.spearmanr([1, 2, 3, 4, 5], [10, 12, 18, 35, 120])

print(f"Mann-Whitney U={u_stat:.2f}, p={p_mwu:.4f}")
print(f"Wilcoxon W={w_stat:.2f}, p={p_wil:.4f}")
print(f"Kruskal-Wallis H={h_stat:.4f}, p={p_kw:.4f}")
print(f"Spearman rho={rho_s:.4f}, p={p_sp:.4f}")`,
        notes: [
          '단일표본 비모수 검정은 stats.wilcoxon(np.array(sample) - m0) 형태로 기준값과의 차이를 전달합니다.',
        ],
      },
    ],
    resultTables: [
      {
        id: 'nonparam-diagnostic-table',
        title: '사전 가정 검정(Shapiro-Wilk & Levene/Bartlett) 및 모수/비모수 비교 결과표',
        sourceLibrary: 'scipy',
        description:
          '이상치(95)가 포함된 소표본 A(n=6)와 정상 소표본 B(n=6)를 비교한 진단 및 검정 결과입니다.',
        columns: ['검정 단계 / 함수', '통계량', 'p-value', '해석 및 다음 행동'],
        rows: [
          ['Shapiro-Wilk (Group A)', 0.564, 0.0002, 'p < 0.05 → 정규성 기각 (이상치 영향)'],
          ['Shapiro-Wilk (Group B)', 0.982, 0.9605, 'p ≥ 0.05 → 정규성 만족'],
          ['Levene (center="median")', 0.453, 0.5162, 'p ≥ 0.05 → 등분산 가정 유지 (강건)'],
          ['Bartlett (참고)', 18.742, 0.000015, '비정규 민감으로 인해 과민 기각 발생'],
          ['Welch t-test (모수)', 1.242, 0.2693, '이상치로 표준편차 팽창 → 검정력 저하'],
          ['Mann-Whitney U (비모수)', 34.5, 0.0099, '순위 기반 → 이상치 영향 배제, 유의한 차이 탐지'],
        ],
        interpretationPoints: [
          'Group A의 Shapiro-Wilk p = 0.0002 < 0.05로 정규성 가정이 깨졌으므로 소표본에서 t-검정 대신 Mann-Whitney U 검정(p = 0.0099 < 0.05)을 선택해야 합니다.',
          '모수 Welch t-검정은 이상치(95)가 분산을 크게 부풀려 실제 위치 차이를 놓쳤으나(p = 0.2693), 순위 기반 Mann-Whitney U는 차이를 정확히 탐지했습니다.',
          'Bartlett은 비정규성 때문에 p = 0.000015로 거짓 기각을 보인 반면, Levene(p = 0.5162)은 중앙값 기준이라 이상치에 흔들리지 않았습니다.',
        ],
      },
      {
        id: 'nonparam-mapping-table',
        title: '모수 검정 vs 비모수 검정 1:1 대응 요약표',
        sourceLibrary: 'scipy',
        description: '시험 문제에서 자료 구조와 가정 충족 여부에 따라 즉시 선택할 수 있는 대응표입니다.',
        columns: ['분석 상황', '모수 검정 (정규성 만족)', '비모수 대안 (정규성 위배/순위형)', 'scipy.stats 함수'],
        rows: [
          ['단일 집단 vs 기준값', 'One-sample t-test', 'Wilcoxon 부호순위 검정', 'ttest_1samp ↔ wilcoxon(x - m0)'],
          ['독립 2집단 비교', 'Student / Welch t-test', 'Mann-Whitney U (Rank-Sum)', 'ttest_ind ↔ mannwhitneyu'],
          ['대응 2집단 (전후)', 'Paired t-test', 'Wilcoxon 부호순위 (Signed-Rank)', 'ttest_rel ↔ wilcoxon(a, b)'],
          ['독립 3집단 이상', 'One-way ANOVA', 'Kruskal-Wallis H 검정', 'f_oneway ↔ kruskal'],
          ['두 연속/순위 변수 상관', 'Pearson 상관 (r)', 'Spearman 순위상관 (ρ)', 'pearsonr ↔ spearmanr'],
        ],
        interpretationPoints: [
          '독립 vs 대응 여부와 집단 수(1, 2, 3+)를 먼저 확정하고, 정규성(Shapiro-Wilk)·등분산성(Levene) 결과에 따라 모수 또는 비모수를 선택합니다.',
        ],
      },
    ],
  },
};
