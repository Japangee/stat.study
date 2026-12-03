import type { Topic } from '@/types/content';

export const multivariatePcaClusteringTopic: Topic = {
  id: 'multivariate-pca-clustering',
  order: 13,
  subject: 'statistics',
  category: 'multivariate',
  title: '다변량 분석 기초 (PCA · 군집분석)',
  titleEn: 'Multivariate Analysis: PCA & K-Means Clustering',
  summary:
    '주성분분석(PCA)의 표준화 필요성, 고유값과 분산설명률, Scree plot·Kaiser·누적기여율 기준 주성분 수 결정, 그리고 K-평균(K-Means) 군집분석의 스케일링 주의, 엘보우 기법 및 실루엣 계수 해석을 다룹니다.',
  tags: ['PCA', '고유값', '분산설명률', 'Scree plot', 'K-Means', '엘보우 기법', '실루엣 계수'],
  theory: {
    overview: String.raw`다변량 비지도 학습의 대표 기법인 **주성분분석(PCA)**은 상관관계가 높은 여러 연속형 변수를 서로 직교(무상관)하는 소수의 주성분으로 축약해 차원의 저주와 다중공선성을 완화하며, **K-평균 군집분석(K-Means Clustering)**은 관측치 간 유클리드 거리를 기반으로 데이터를 $K$개의 유사 그룹으로 분할합니다. 두 기법 모두 **변수 스케일(단위)**에 극도로 민감하므로 전처리 표준화가 필수적입니다.`,
    keyPoints: [
      String.raw`**PCA 표준화의 필요성:** 원변수의 단위와 분산이 다르면(예: 연봉 3,000만~1억 vs 근속연수 1~10년) 공분산 행렬 기반 PCA에서 분산이 큰 변수가 제1주성분(PC1)을 사실상 독점합니다. 따라서 반드시 ` + '`StandardScaler`' + String.raw`로 표준화한 **상관행렬 기반 PCA**를 수행해야 합니다.`,
      String.raw`**고유값($\lambda_k$)과 주성분 수 결정:** $p$개 변수를 표준화하면 총 분산은 $p$가 됩니다. 각 주성분의 분산은 고유값 $\lambda_k$이며 분산설명률은 $\lambda_k / p$입니다. 주성분 수 $k$는 (1) **Kaiser 기준**($\lambda_k \ge 1$), (2) **Scree Plot**의 팔꿈치(Elbow) 직전, (3) **누적기여율**($70\% \sim 85\%$ 이상)로 결정합니다.`,
      String.raw`**K-평균 군집분석(K-Means):** 군집 내 제곱합(WCSS / Inertia)을 최소화하도록 중심점(Centroid)과 할당을 반복합니다. 유클리드 거리 기반이므로 PCA와 동일하게 스케일링(` + '`StandardScaler`' + String.raw`)이 필수이며, 구형·유사 크기 군집에 적합하고 이상치에 민감합니다.`,
      String.raw`**최적 $K$ 결정 (엘보우 vs 실루엣):** $K$가 커질수록 Inertia는 항상 단조 감소하므로 감소 폭이 급격히 둔화되는 **엘보우(Elbow) 지점**을 찾으며, **실루엣 계수** $s(i) \in [-1, 1]$는 응집도($a_i$)와 분리도($b_i$)를 동시에 평가해 **$+1$에 가까울수록** 군집 품질이 우수합니다.`,
    ],
    formulas: [
      {
        id: 'pca-variance-ratio',
        label: '주성분 분산설명률 및 누적기여율 (Eigenvalue Ratio)',
        latex: String.raw`\text{EVR}_k = \frac{\lambda_k}{\sum_{j=1}^{p}\lambda_j}, \qquad \text{Cumulative Ratio}_m = \frac{\sum_{k=1}^{m}\lambda_k}{\sum_{j=1}^{p}\lambda_j}`,
        description:
          '표준화된 p개 변수에서는 총 분산(고유값 합)이 p이므로, 고유값 λ_k ≥ 1인 주성분은 원변수 1개 이상의 분산을 설명한다는 Kaiser 기준의 근거가 됩니다.',
        variables: [
          { symbol: String.raw`\lambda_k`, meaning: 'k번째 주성분의 고유값 (분산 크기)' },
          { symbol: String.raw`p`, meaning: '원래 입력 변수의 개수' },
        ],
      },
      {
        id: 'kmeans-inertia-objective',
        label: 'K-Means 목적함수 — 군집 내 제곱합 (WCSS / Inertia)',
        latex: String.raw`J = \sum_{k=1}^{K}\sum_{x_i \in C_k} \|x_i - \mu_k\|^2`,
        description:
          '각 데이터 x_i와 소속 군집 중심점 μ_k 간 유클리드 거리 제곱합(inertia_)을 최소화합니다. K가 증가해 N에 가까워지면 J는 0으로 단조 감소합니다.',
      },
      {
        id: 'silhouette-coefficient',
        label: '실루엣 계수 (Silhouette Coefficient)',
        latex: String.raw`s(i) = \frac{b(i) - a(i)}{\max(a(i),\, b(i))} \in [-1, 1]`,
        description:
          'a(i)는 같은 군집 내 다른 점들과의 평균 거리(응집도, 작을수록 좋음), b(i)는 가장 가까운 다른 군집 점들과의 평균 거리(분리도, 클수록 좋음)입니다.',
        variables: [
          { symbol: String.raw`a(i)`, meaning: '군집 내 평균 거리 (Intra-cluster distance)' },
          { symbol: String.raw`b(i)`, meaning: '최근접 타 군집과의 평균 거리 (Nearest-cluster distance)' },
        ],
      },
    ],
    assumptions: [
      'PCA는 변수 간 **선형 상관관계**를 가정하며 비선형 매니폴드 구조는 포착하지 못합니다. 또한 추출된 주성분들은 서로 직교(상관계수 0)입니다.',
      'K-Means는 모든 방향의 분산이 비슷한 **구형(Spherical) 볼록 군집**을 가정하므로 고리형·초승달형·밀도 편차가 큰 데이터에는 DBSCAN이나 계층적 군집이 적합합니다.',
      'train/test 분할이 있는 지도학습 파이프라인에서는 `StandardScaler.fit_transform`을 학습 데이터에만 적용하고 테스트 데이터에는 `transform`만 호출해야 데이터 누수(Data Leakage)를 막습니다.',
    ],
    examTraps: [
      {
        id: 'trap-pca-no-scaling',
        title: 'PCA 및 K-Means 전 `StandardScaler` 표준화 누락 함정',
        trap: '단위가 다른 변수(예: 매출액 원 단위 vs 방문 횟수 회 단위)를 스케일링 없이 `PCA()`나 `KMeans()`에 바로 넣습니다.',
        correction:
          '분산과 유클리드 거리는 단위가 큰 변수에 지배되므로, 원자료 그대로 넣으면 매출액 변수 하나가 PC1과 군집 경계를 독점합니다. 반드시 `StandardScaler`로 표준화(평균 0, 표준편차 1) 후 적용해야 합니다.',
      },
      {
        id: 'trap-kmeans-min-inertia',
        title: '엘보우 기법에서 Inertia 최솟값을 최적 K로 착각',
        trap: '$K=2, 3, 4, 5$ 중 $K=5$의 `inertia_`가 가장 작으므로 $K=5$가 최적 군집 수라고 결론짓습니다.',
        correction:
          '군집 수 $K$가 늘어날수록 중심점이 많아져 Inertia는 항상 **단조 감소**합니다($K=N$이면 Inertia=0). 최적 $K$는 최솟값이 아니라 감소 폭이 꺾이는 **팔꿈치(Elbow) 지점**과 **실루엣 계수 최댓값**을 함께 보고 선택합니다.',
      },
      {
        id: 'trap-pca-kaiser-unscaled',
        title: '비표준화 공분산 PCA에 Kaiser 기준($\\lambda \\ge 1$) 오용',
        trap: '표준화하지 않은 원자료 공분산 PCA에서 고유값이 $1$ 이상인 주성분을 Kaiser 기준으로 선택합니다.',
        correction:
          'Kaiser 기준($\\lambda_k \\ge 1$)은 모든 변수 분산이 $1$로 통일된 **표준화(상관행렬) PCA**에서만 의미가 있습니다. 비표준화 PCA에서는 단위에 따라 고유값이 수만 단위로 커지므로 반드시 `explained_variance_ratio_` 누적기여율로 판단해야 합니다.',
      },
      {
        id: 'trap-silhouette-negative',
        title: '실루엣 계수 0 또는 음수(-) 해석 오류',
        trap: '실루엣 계수 $-0.25$나 $0.05$가 나오면 군집이 완벽히 분리되었다고 해석합니다.',
        correction:
          '실루엣 계수는 $+1$에 가까울수록 군집 응집·분리가 우수하고, **$0$ 근처는 군집 경계에 겹침**, **음수($s_i < 0$)는 다른 군집에 더 가까워 잘못 할당되었음**($a_i > b_i$)을 의미합니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-pca-cov-corr',
        leftLabel: '원자료 공분산 행렬 PCA',
        rightLabel: '표준화 상관행렬 PCA (`StandardScaler` + `PCA`)',
        difference:
          '원자료 공분산 PCA는 변수 원래 분산 크기를 보존해 측정 단위가 같은 데이터에 맞고, 표준화 PCA는 모든 변수의 분산을 1로 맞춰 동등한 가중치로 상관구조를 추출합니다.',
        whenToUse:
          '시험·실무에서 센서·고객 데이터처럼 변수들의 단위(원, cm, 점, 회)가 다르면 무조건 `StandardScaler` 후 PCA를 수행합니다.',
      },
      {
        id: 'nuance-kmeans-elbow-sil',
        leftLabel: '엘보우 기법 (`kmeans.inertia_`)',
        rightLabel: '실루엣 계수 (`silhouette_score`)',
        difference:
          '엘보우 기법은 군집 내 응집도(거리 제곱합)만 봐서 꺾이는 지점이 주관적일 수 있지만, 실루엣 계수는 군집 내 응집도($a_i$)와 타 군집과의 분리도($b_i$)를 동시에 $[-1, 1]$ 척도로 수치화합니다.',
        whenToUse:
          '실무에서는 엘보우 곡선으로 후보 $K$ 범위를 좁힌 뒤, 실루엣 점수가 가장 높고 음수 샘플이 적은 $K$를 최종 선택합니다.',
      },
      {
        id: 'nuance-pca-vs-kmeans',
        leftLabel: '주성분분석 (PCA — 특성 차원 축소)',
        rightLabel: 'K-평균 군집분석 (K-Means — 관측치 그룹화)',
        difference:
          'PCA는 열(변수)을 직교 선형결합해 차원을 압축하고, K-Means는 행(관측치)을 유사한 군집으로 분할합니다. 단, PCA로 노이즈 차원을 줄인 뒤 K-Means를 수행할 수 있습니다.',
        whenToUse:
          '다중공선성 제거·시각화(2D/3D 투영)에는 PCA를, 고객 세분화(Segmentation)에는 K-Means를 사용합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'multi-sklearn-pca',
        title: 'StandardScaler + PCA 적합, 고유값·분산설명률·누적기여율 산출',
        library: 'sklearn',
        description: '표준화 후 PCA 고유값(explained_variance_)과 분산설명률 확인',
        code: `import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA

# 1. 반드시 표준화 먼저 수행 (단위 차이 제거 -> 상관행렬 기반 PCA)
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_df)

# 2. 전체 주성분 적합 후 고유값 및 누적기여율 확인
pca = PCA()
X_pca = pca.fit_transform(X_scaled)

pca_summary = pd.DataFrame({
    'PC': [f'PC{i+1}' for i in range(X_df.shape[1])],
    'Eigenvalue': pca.explained_variance_,
    'Variance_Ratio': pca.explained_variance_ratio_,
    'Cumulative_Ratio': np.cumsum(pca.explained_variance_ratio_),
})
print(pca_summary.round(4))

# 3. 누적 분산설명률 80% 이상을 유지하는 최소 주성분 자동 선택
pca_80 = PCA(n_components=0.80)
X_reduced = pca_80.fit_transform(X_scaled)
print("선택된 주성분 수:", pca_80.n_components_)`,
        notes: [
          'PCA(n_components=0.80)처럼 0~1 사이 소수를 넘기면 누적 분산설명률이 80% 이상이 되는 최소 주성분 개수를 자동으로 선택합니다.',
        ],
      },
      {
        id: 'multi-sklearn-kmeans',
        title: 'K-Means 군집화, 엘보우(Inertia) & 실루엣 계수 최적 K 탐색',
        library: 'sklearn',
        description: 'StandardScaler 적용 후 K=2..5에 대한 inertia_와 silhouette_score 비교',
        code: `from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

X_scaled = StandardScaler().fit_transform(X_df)

for k in range(2, 6):
    km = KMeans(n_clusters=k, init='k-means++', n_init=10, random_state=42)
    labels = km.fit_predict(X_scaled)
    sil = silhouette_score(X_scaled, labels)
    print(f"K={k}: Inertia={km.inertia_:.2f}, Silhouette={sil:.4f}")`,
      },
    ],
    resultTables: [
      {
        id: 'multi-pca-table',
        title: '표준화 PCA 고유값 및 분산설명률 요약표 (5개 변수, 총 분산 = 5.0)',
        sourceLibrary: 'sklearn',
        description: 'StandardScaler 적용 후 5개 연속형 변수에 대해 PCA를 수행한 결과입니다.',
        columns: ['주성분', '고유값 (Eigenvalue)', '분산설명률 (Ratio)', '누적기여율 (Cumulative)', 'Kaiser (λ ≥ 1)'],
        rows: [
          ['PC1', 2.45, 0.49, 0.49, '선택 (≥ 1)'],
          ['PC2', 1.35, 0.27, 0.76, '선택 (≥ 1)'],
          ['PC3', 0.65, 0.13, 0.89, '미만'],
          ['PC4', 0.35, 0.07, 0.96, '미만'],
          ['PC5', 0.20, 0.04, 1.00, '미만'],
        ],
        interpretationPoints: [
          'Kaiser 기준(고유값 ≥ 1)으로는 PC1(2.45)과 PC2(1.35) 총 2개 주성분이 선택되며, 원분산의 76.0%를 설명합니다.',
          '만약 시험/실무 기준이 "누적기여율 80% 이상"이라면 PC2(76%)로는 부족하므로 PC3까지 3개(89.0%)를 선택해야 합니다.',
        ],
      },
      {
        id: 'multi-kmeans-table',
        title: 'K-Means 군집 수(K)별 Inertia 및 실루엣 계수 비교표',
        sourceLibrary: 'sklearn',
        description: '표준화된 고객 데이터에 K=2~5를 적용해 최적 군집 수를 탐색한 결과입니다.',
        columns: ['군집 수 (K)', 'Inertia (WCSS)', '이전 K 대비 감소폭', 'Silhouette Score'],
        rows: [
          [2, 420.5, '-', 0.48],
          [3, 215.2, 205.3, 0.62],
          [4, 178.4, 36.8, 0.44],
          [5, 154.0, 24.4, 0.36],
        ],
        interpretationPoints: [
          'Inertia는 K=2→3에서 205.3만큼 급감한 뒤 K=3→4부터 감소폭(36.8)이 완만해지므로 K=3이 엘보우 지점입니다.',
          '실루엣 계수 역시 K=3에서 0.62로 최고점을 기록하므로 최적 군집 수는 K=3으로 결정합니다.',
        ],
      },
    ],
  },
};
