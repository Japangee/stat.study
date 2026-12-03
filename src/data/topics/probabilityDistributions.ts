import type { Topic } from '@/types/content';

export const probabilityDistributionsTopic: Topic = {
  id: 'probability-distributions',
  order: 11,
  subject: 'statistics',
  category: 'probability',
  title: '주요 이산·연속 확률분포',
  titleEn: 'Discrete & Continuous Probability Distributions',
  summary:
    '이산형 4대 분포(이항·포아송·기하·초기하)와 연속형 4대 분포(균등·지수·감마·베타)의 성립 조건, 기댓값·분산, 무기억성(기하·지수), 분포 간 근사 조건(이항→포아송/정규), 그리고 scipy.stats 공통 메서드 사용법을 정리합니다.',
  tags: ['이항분포', '포아송분포', '기하·초기하', '지수·감마·베타', '무기억성', 'scipy.stats'],
  theory: {
    overview: String.raw`데이터 생성 메커니즘(성공 횟수, 단위시간 발생 건수, 비복원 추출, 대기 시간, 비율 모수)에 따라 적합한 확률분포 모형이 결정됩니다. 이산확률분포는 **확률질량함수(PMF)**로, 연속확률분포는 **확률밀도함수(PDF)**로 정의되며, 무기억성과 분포 간 극한 근사 조건을 이해하면 실무 모델링과 ` + '`scipy.stats`' + String.raw` 활용에서 흔한 파라미터 오류를 피할 수 있습니다.`,
    keyPoints: [
      String.raw`**이산형 4대 분포:** (1) **이항** $B(n,p)$: 독립 베르누이 $n$회 성공 수($E=np, V=np(1-p)$), (2) **포아송** $\text{Poisson}(\lambda)$: 단위 시간·공간 사건 수($E=V=\lambda$), (3) **기하** $\text{Geom}(p)$: 첫 성공까지 시행 수($E=1/p, V=(1-p)/p^2$, 이산 유일 **무기억성**), (4) **초기하** $\text{Hypergeom}(N,K,n)$: 유한 모집단 비복원 추출 성공 수.`,
      String.raw`**연속형 4대 분포:** (1) **균등** $U(a,b)$: 구간 내 동일 밀도($E=(a+b)/2, V=(b-a)^2/12$), (2) **지수** $\text{Exp}(\lambda)$: 다음 포아송 사건까지 대기시간($E=1/\lambda, V=1/\lambda^2$, 연속 유일 **무기억성**), (3) **감마** $\text{Gamma}(\alpha, \lambda)$: $\alpha$번째 사건까지 총 대기시간($\alpha=1$이면 지수, $\alpha=\nu/2, \text{scale}=2$이면 $\chi^2(\nu)$), (4) **베타** $\text{Beta}(\alpha, \beta)$: $[0,1]$ 위 비율/확률 모형($E=\alpha/(\alpha+\beta)$, 이항 켤레 사전분포).`,
      String.raw`**분포 간 근사 조건:** $n$이 크고($n \ge 20$) $p$가 매우 작을 때($p \le 0.05$) $B(n,p) \approx \text{Poisson}(\lambda=np)$로 근사하고, $np \ge 5$ 및 $n(1-p) \ge 5$를 모두 만족하면 $B(n,p) \approx N(np, np(1-p))$로 정규근사합니다. 비복원 초기하분포는 $N \ge 20n$($n/N \le 0.05$)이면 이항분포로 근사합니다.`,
      String.raw`**scipy.stats 공통 5대 메서드:** ` + '`pmf(k)`' + String.raw`(이산 점확률) / ` + '`pdf(x)`' + String.raw`(연속 밀도), ` + '`cdf(x)`' + String.raw`($P(X \le x)$), ` + '`sf(x)`' + String.raw`($P(X > x) = 1 - \text{cdf}(x)$), ` + '`ppf(q)`' + String.raw`(누적확률 $q$ 분위수), ` + '`rvs(size=...)`' + String.raw`(무작위 표본 추출)가 모든 분포 객체에서 일관되게 동작합니다.`,
    ],
    formulas: [
      {
        id: 'discrete-moments',
        label: '주요 이산확률분포 기댓값과 분산 (이항 · 포아송 · 기하 · 초기하)',
        latex: String.raw`\begin{aligned}
B(n,p):&\; E[X]=np,\quad \text{Var}(X)=np(1-p) \\
\text{Poisson}(\lambda):&\; E[X]=\lambda,\quad \text{Var}(X)=\lambda \\
\text{Geom}(p):&\; E[X]=\frac{1}{p},\quad \text{Var}(X)=\frac{1-p}{p^2} \quad (k=1,2,\dots) \\
\text{Hypergeom}(N,K,n):&\; E[X]=n\frac{K}{N},\quad \text{Var}(X)=n\frac{K}{N}\!\left(1-\frac{K}{N}\right)\!\frac{N-n}{N-1}
\end{aligned}`,
        description:
          '초기하분포의 분산에는 유한모집단 수정계수 (N-n)/(N-1)이 곱해지므로, 동일 비율(K/N)의 이항분포보다 분산이 더 작습니다.',
      },
      {
        id: 'continuous-moments',
        label: '주요 연속확률분포 기댓값과 분산 (균등 · 지수 · 감마 · 베타)',
        latex: String.raw`\begin{aligned}
U(a,b):&\; E[X]=\frac{a+b}{2},\quad \text{Var}(X)=\frac{(b-a)^2}{12} \\
\text{Exp}(\lambda):&\; E[X]=\frac{1}{\lambda},\quad \text{Var}(X)=\frac{1}{\lambda^2} \quad (\text{scale}=\theta=1/\lambda) \\
\text{Gamma}(\alpha, \text{scale}=\theta):&\; E[X]=\alpha\theta,\quad \text{Var}(X)=\alpha\theta^2 \\
\text{Beta}(\alpha, \beta):&\; E[X]=\frac{\alpha}{\alpha+\beta},\quad \text{Var}(X)=\frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}
\end{aligned}`,
        description:
          'scipy.stats의 expon과 gamma는 발생률(rate λ)이 아니라 척도 파라미터 scale = θ = 1/λ를 사용함에 유의하세요.',
      },
      {
        id: 'memoryless-property',
        label: '무기억성 (Memoryless Property — 기하 · 지수분포 전용)',
        latex: String.raw`P(X > s + t \mid X > s) = P(X > t) \quad (\forall\, s, t > 0)`,
        description:
          '이미 s만큼 실패하거나 기다렸다는 조건이 앞으로 t만큼 더 기다릴 확률에 전혀 영향을 주지 않는 성질로, 이산형은 기하분포, 연속형은 지수분포만 이 성질을 가집니다.',
      },
    ],
    assumptions: [
      '연속확률분포에서 특정 한 점의 확률은 항상 0(P(X = x) = 0)이므로 P(X ≤ x)와 P(X < x)가 같고, 확률은 반드시 구간 적분(cdf 차이)으로 계산합니다.',
      '이항분포와 포아송분포는 시행/발생 간 독립성과 일정한 발생률(또는 성공확률 p)을 가정합니다.',
      '포아송분포의 분산이 평균보다 현저히 크다면(과대산포, Overdispersion) 포아송 대신 음이항분포(Negative Binomial) 등을 고려해야 합니다.',
    ],
    examTraps: [
      {
        id: 'trap-dist-expon-uniform-scale',
        title: '`stats.expon` 및 `stats.uniform`의 `scale` 파라미터 함정',
        trap: '시간당 평균 4건 발생하는 지수분포를 `stats.expon(scale=4)`로, 구간 $[2, 10]$ 균등분포를 `stats.uniform(loc=2, scale=10)`으로 작성합니다.',
        correction:
          '`expon`의 `scale`은 발생률 $\\lambda$가 아니라 **평균 대기시간 $1/\\lambda = 0.25$**여야 합니다. 또한 `uniform(loc=a, scale=...)`의 `scale`은 상한 $b$가 아니라 **구간 길이 $b - a = 8$**입니다.',
      },
      {
        id: 'trap-dist-pdf-prob',
        title: '연속분포 `pdf(x)` 값을 확률 $P(X=x)$로 착각',
        trap: '연속균등분포 $U(0, 0.5)$에서 `stats.uniform(0, 0.5).pdf(0.2) = 2.0`이 나오자 확률이 1을 넘었으니 오류라고 생각하거나, `pdf(x)`를 곧바로 사건 발생 확률로 씁니다.',
        correction:
          '`pdf(x)`는 확률이 아니라 **확률밀도(높이)**이므로 면적 적분이 1이기만 하면 $1$을 초과할 수 있습니다. 연속형 확률은 반드시 `cdf(b) - cdf(a)`로 계산해야 합니다.',
      },
      {
        id: 'trap-dist-discrete-sf-boundary',
        title: '이산분포 $P(X \\ge k)$ 계산 시 경계값 누락 함정',
        trap: '이항/포아송 분포에서 "성공 횟수가 3회 이상일 확률 $P(X \\ge 3)$"을 구할 때 `1 - dist.cdf(3)` 또는 `dist.sf(3)`을 호출합니다.',
        correction:
          '이산형에서 `cdf(3)`은 $P(X \\le 3)$이므로 `1 - cdf(3)`은 $P(X \\ge 4)$를 계산합니다. $3$ 이상($X \\ge 3$)을 구하려면 **반드시** `1 - dist.cdf(2)` 또는 `dist.sf(2)`($k - 1$)를 써야 합니다.',
      },
      {
        id: 'trap-dist-hypergeom-args',
        title: '`stats.hypergeom(M, n, N)` 인자 알파벳 혼동',
        trap: '총 $50$개 중 불량 $5$개인 로트에서 $10$개를 비복원 추출할 때 표본 수 $n=10$을 두 번째 인자에 넣어 `hypergeom(50, 10, 5)`로 씁니다.',
        correction:
          '`scipy.stats.hypergeom(M, n, N)`에서 `M`은 모집단 전체 크기(50), `n`은 **모집단 내 성공 개수(5)**, `N`은 **추출 표본 수(10)**입니다. 즉 `hypergeom(M=50, n=5, N=10)`이 맞습니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-dist-binom-hypergeom',
        leftLabel: '이항분포 $B(n, p)$',
        rightLabel: '초기하분포 $\\text{Hypergeom}(N, K, n)$',
        difference:
          '이항분포는 복원 추출(독립 시행, $p$ 일정)이고, 초기하분포는 유한 모집단 비복원 추출(시행마다 확률이 변함)이므로 분산에 유한모집단 수정계수 $(N-n)/(N-1) < 1$이 곱해져 분산이 더 작습니다.',
        whenToUse:
          '비복원 추출이라도 모집단이 표본의 20배 이상($N \\ge 20n$)이면 이항분포로 근사 가능하지만, 소규모 로트 비복원 검사는 초기하분포를 사용합니다.',
      },
      {
        id: 'nuance-dist-poisson-expon',
        leftLabel: '포아송분포 $\\text{Poisson}(\\lambda)$',
        rightLabel: '지수분포 $\\text{Exp}(\\lambda)$',
        difference:
          '같은 포아송 과정(평균 발생률 $\\lambda$)에서 포아송분포는 **고정 시간 동안의 사건 발생 횟수**(이산형)를, 지수분포는 **다음 사건이 발생할 때까지의 대기시간**(연속형)을 모형화합니다.',
        whenToUse:
          '"1시간에 방문자가 3명 이상 올 확률"은 포아송분포로, "다음 방문자가 10분 이내에 올 확률"은 지수분포로 계산합니다.',
      },
      {
        id: 'nuance-dist-pois-norm-approx',
        leftLabel: '이항 → 포아송 근사 ($n$ 대, $p$ 극소)',
        rightLabel: '이항 → 정규 근사 ($np \\ge 5, n(1-p) \\ge 5$)',
        difference:
          '두 근사 모두 $n$이 클 때 사용하지만, 포아송 근사는 $p$가 매우 작아 $np = \\lambda$가 작은 상수로 유지되는 희귀 사건(예: $n=100, p=0.02$)에 맞고, 정규 근사는 $np$와 $n(1-p)$가 모두 5 이상인 대칭적 종형 상황에 맞습니다.',
        whenToUse:
          '$np < 5$이면서 $n$이 크고 $p$가 작으면 포아송 근사를, $np \\ge 5$와 $n(1-p) \\ge 5$를 동시에 충족하면 정규근사(연속성 보정 $\\pm 0.5$ 권장)를 적용합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'dist-scipy-discrete',
        title: '이산형 4대 분포 (binom, poisson, geom, hypergeom) 및 경계값 계산',
        library: 'scipy',
        description: 'pmf, cdf, sf(k-1)를 이용한 정확한 이산 확률 및 분포 근사 비교',
        code: `from scipy import stats

# 1. 이항분포 B(100, 0.02) vs 포아송 근사 Poisson(2)
b_dist = stats.binom(n=100, p=0.02)
p_dist = stats.poisson(mu=100 * 0.02)
print(f"P(X<=3) Binom={b_dist.cdf(3):.4f}, Poisson={p_dist.cdf(3):.4f}")
print(f"P(X>=3) Binom={b_dist.sf(2):.4f} (1 - cdf(2))")  # 주의: sf(3)이 아님!

# 2. 기하분포: 성공확률 p=0.25일 때 4번째 시행에 첫 성공할 확률 & 평균 시행 수
g_dist = stats.geom(p=0.25)
print(f"Geom P(X=4)={g_dist.pmf(4):.4f}, E[X]={g_dist.mean():.2f}")

# 3. 초기하분포: 총 50개(M), 불량 5개(n) 중 10개(N) 비복원 추출 시 불량 2개 이상 확률
h_dist = stats.hypergeom(M=50, n=5, N=10)
print(f"Hypergeom P(X>=2)={h_dist.sf(1):.4f}")`,
      },
      {
        id: 'dist-scipy-continuous',
        title: '연속형 4대 분포 (uniform, expon, gamma, beta) 공통 메서드',
        library: 'scipy',
        description: 'scale=1/lambda 변환, 구간 길이 scale=b-a, pdf/cdf/ppf/rvs 사용법',
        code: `from scipy import stats

# 1. 연속균등 U(2, 10) -> loc=2, scale=8 (b - a)
u_dist = stats.uniform(loc=2, scale=8)
print(f"Uniform mean={u_dist.mean():.2f}, var={u_dist.var():.2f}, P(X<=6)={u_dist.cdf(6):.2f}")

# 2. 지수분포: 시간당 평균 lambda=0.5건 -> scale = 1/0.5 = 2.0시간
e_dist = stats.expon(scale=1 / 0.5)
print(f"Expon P(X>2)={e_dist.sf(2):.4f}, P(X>5 | X>3)={e_dist.sf(5)/e_dist.sf(3):.4f}")

# 3. 감마분포(alpha=3, rate=0.5 -> scale=2) & 베타분포(alpha=2, beta=8)
gam = stats.gamma(a=3, scale=2)
bet = stats.beta(a=2, b=8)
print(f"Gamma mean={gam.mean():.2f}, 95th pct={gam.ppf(0.95):.3f}")
print(f"Beta  mean={bet.mean():.2f}, samples={bet.rvs(size=3, random_state=42).round(3)}")`,
      },
    ],
    resultTables: [
      {
        id: 'dist-summary-mapping-table',
        title: '주요 8대 확률분포 모수·적률 및 scipy.stats 매핑 요약표',
        sourceLibrary: 'scipy',
        description: '시험과 실기에서 가장 빈출되는 이산·연속 분포의 핵심 공식과 Python 호출 파라미터입니다.',
        columns: ['분포 (Distribution)', '기댓값 E[X]', '분산 Var(X)', 'scipy.stats 호출 주의점'],
        rows: [
          ['이항 B(n, p)', 'np', 'np(1 - p)', 'stats.binom(n=n, p=p)'],
          ['포아송 Poisson(λ)', 'λ', 'λ', 'stats.poisson(mu=λ)'],
          ['기하 Geom(p) (시행 수)', '1 / p', '(1 - p) / p²', 'stats.geom(p=p) (k ≥ 1 정의)'],
          ['초기하 Hypergeom(N,K,n)', 'n(K/N)', 'n(K/N)(1-K/N)(N-n)/(N-1)', 'stats.hypergeom(M=N, n=K, N=n)'],
          ['균등 U(a, b)', '(a + b) / 2', '(b - a)² / 12', 'stats.uniform(loc=a, scale=b-a)'],
          ['지수 Exp(λ)', '1 / λ', '1 / λ²', 'stats.expon(scale=1/λ)'],
          ['감마 Gamma(α, θ)', 'αθ', 'αθ²', 'stats.gamma(a=α, scale=θ=1/λ)'],
          ['베타 Beta(α, β)', 'α / (α + β)', 'αβ / ((α+β)²(α+β+1))', 'stats.beta(a=α, b=β)'],
        ],
        interpretationPoints: [
          '포아송분포는 기댓값과 분산이 모두 λ로 동일하고, 지수·감마분포는 rate(λ)가 아닌 scale(θ = 1/λ)을 인자로 받습니다.',
          '기하(이산)와 지수(연속)분포만 무기억성을 가지며, 감마(a=1)는 지수분포, 베타(a=1, b=1)는 U(0, 1)과 동일합니다.',
        ],
      },
      {
        id: 'dist-approx-memoryless-table',
        title: '분포 근사 비교 및 무기억성 검증 실행 결과 예시',
        sourceLibrary: 'scipy',
        description: 'n=100, p=0.02 (np=2 < 5)에서의 근사 정확도와 지수분포(scale=2) 무기억성 확인 결과입니다.',
        columns: ['비교 항목', '계산식 / 함수', '결과값', '해석'],
        rows: [
          ['정확 이항 P(X ≤ 3)', 'binom(100, 0.02).cdf(3)', 0.8590, '참값'],
          ['포아송 근사 P(X ≤ 3)', 'poisson(2).cdf(3)', 0.8571, 'n 크고 p 극소(np=2) → 오차 0.0019로 매우 정확'],
          ['정규 근사(무보정) P(X ≤ 3)', 'norm(2, √1.96).cdf(3)', 0.7625, 'np=2 < 5라 무보정 정규근사 오차 큼'],
          ['지수 P(X > 2)', 'expon(scale=2).sf(2)', 0.3679, 'e^(-0.5 × 2) = e^(-1)'],
          ['지수 P(X > 5 | X > 3)', 'sf(5) / sf(3)', 0.3679, 'P(X > 2)와 정확히 일치 (무기억성 입증)'],
        ],
        interpretationPoints: [
          'np = 2 < 5인 희귀 사건 이항분포는 정규근사보다 포아송 근사(0.8590 vs 0.8571)가 훨씬 정확합니다.',
          '지수분포에서 P(X > 5 | X > 3) = P(X > 2) = 0.3679로 무기억성이 수치적으로 확인됩니다.',
        ],
      },
    ],
  },
};
