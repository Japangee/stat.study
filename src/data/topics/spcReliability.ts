import type { Topic } from '@/types/content';

export const spcReliabilityTopic: Topic = {
  id: 'spc-reliability',
  order: 15,
  subject: 'statistics',
  category: 'quality',
  title: '통계적 공정관리(SPC) 및 신뢰성 기초',
  titleEn: 'Statistical Process Control (SPC) & Reliability Basics',
  summary:
    '우연원인과 이상원인 변동, 계량형(X̄-R·X̄-s)·계수형(p·np·c·u) 관리도 선택 기준, 관리한계(UCL/LCL)와 규격한계(USL/LSL)의 차이, 공정능력지수(Cp, Cpk), 그리고 와이블(Weibull) 분포 형상모수와 욕조곡선을 정리합니다.',
  tags: ['SPC', '관리도', 'Xbar-R', 'p·np·c·u', 'UCL vs USL', 'Cp·Cpk', '와이블 분포', '욕조곡선'],
  theory: {
    overview: String.raw`통계적 공정관리(SPC)는 공정의 변동 원인을 **우연원인(Common Cause)**과 **이상원인(Special Cause)**으로 구분하여 관리도(Control Chart)로 이상 징후를 조기에 탐지하고, **공정능력지수($C_p, C_{pk}$)**로 규격 충족 능력을 평가합니다. 함께 다루는 **신뢰성 공학**에서는 **와이블(Weibull) 분포**의 형상모수($\beta$)를 이용해 제품 수명의 고장률 변화(욕조곡선)를 모형화합니다.`,
    keyPoints: [
      String.raw`**우연원인 vs 이상원인:** 우연원인은 공정에 내재된 일상적 무작위 변동(관리상태, 과잉 조정 금지)이며, 이상원인은 설비 마모·자재 불량 등 제거해야 할 특이 변동(관리이탈, 원인 규명·제거 필수)입니다.`,
      String.raw`**관리도 선택 체계:** 연속 측정치(계량형)에서 부분군 크기 $n \le 9$면 **$\bar{X}-R$**, $n \ge 10$이면 **$\bar{X}-s$**, $n=1$이면 **$I-MR$** 관리도를 씁니다. 이산 자료(계수형)에서 불량품 **비율/개수**는 부분군 크기 일정 시 **$np$**(또는 $p$), 가변 시 **$p$** 관리도를 쓰고, 단위당 **결점 수**는 검사 단위 일정 시 **$c$**, 가변 시 **$u$** 관리도를 씁니다.`,
      String.raw`**관리한계(UCL/LCL) vs 규격한계(USL/LSL):** UCL/LCL은 공정의 실제 산포($\mu \pm 3\sigma$)에서 도출한 안정성 감시선이고, USL/LSL은 고객·설계가 정한 합격 기준입니다. 점이 모두 UCL/LCL 안에 있어도 규격 폭이 더 좁으면 불량이 발생합니다.`,
      String.raw`**공정능력지수 ($C_p$ vs $C_{pk}$):** $C_p$는 산포만 반영한 잠재 능력이고, $C_{pk}$는 평균 치우침(편심)까지 반영한 실제 능력입니다(항상 $C_{pk} \le C_p$). 보통 $C_{pk} \ge 1.33$이면 양호, $< 1.00$이면 부적합 공정입니다.`,
      String.raw`**와이블(Weibull) 분포와 욕조곡선:** 고장률 함수 $h(t) = \frac{\beta}{\eta}(t/\eta)^{\beta-1}$에서 형상모수 **$\beta < 1$**이면 고장률 감소(**초기 고장기**), **$\beta = 1$**이면 고장률 일정(**우발 고장기**, 지수분포와 동일), **$\beta > 1$**이면 고장률 증가(**마모 고장기**)에 해당합니다.`,
    ],
    formulas: [
      {
        id: 'spc-xbar-r-limits',
        label: 'X̄-R 관리도 관리한계선 및 공정 표준편차 추정',
        latex: String.raw`\text{UCL}_{\bar{X}} = \bar{\bar{X}} + A_2 \bar{R}, \quad \text{LCL}_{\bar{X}} = \bar{\bar{X}} - A_2 \bar{R}, \qquad \text{UCL}_R = D_4 \bar{R}, \quad \text{LCL}_R = D_3 \bar{R}, \quad \hat{\sigma} = \frac{\bar{R}}{d_2}`,
        description:
          '부분군 크기 n에 따른 계수 A₂, D₃, D₄, d₂를 이용해 관리한계선과 군내 표준편차 σ̂을 산출합니다(예: n=5일 때 A₂=0.577, D₃=0, D₄=2.114, d₂=2.326).',
      },
      {
        id: 'spc-cp-cpk',
        label: '공정능력지수 Cp와 치우침 반영 Cpk',
        latex: String.raw`C_p = \frac{\text{USL} - \text{LSL}}{6\sigma}, \qquad C_{pk} = \min\!\left(\frac{\text{USL} - \mu}{3\sigma},\, \frac{\mu - \text{LSL}}{3\sigma}\right) = (1 - k) C_p`,
        description:
          'k = |μ - M| / ((USL - LSL)/2)는 규격 중앙 M으로부터 공정 평균이 벗어난 치우침 계수입니다. μ = M일 때만 Cpk = Cp이며 그 외에는 항상 Cpk < Cp입니다.',
        variables: [
          { symbol: String.raw`\text{USL}, \text{LSL}`, meaning: '상한 규격한계, 하한 규격한계' },
          { symbol: String.raw`\mu, \sigma`, meaning: '공정 평균, 공정 표준편차 (σ̂ = R̄ / d₂)' },
        ],
      },
      {
        id: 'weibull-reliability-hazard',
        label: '와이블(Weibull) 분포 신뢰도 함수와 고장률 함수',
        latex: String.raw`R(t) = \exp\!\left[-\left(\frac{t}{\eta}\right)^{\beta}\right], \qquad h(t) = \frac{\beta}{\eta}\left(\frac{t}{\eta}\right)^{\beta - 1}`,
        description:
          'β는 형상모수(Shape, 고장률 추세 결정), η는 척도모수(Scale, 특성수명: t = η일 때 신뢰도 R(η) = e⁻¹ ≈ 36.8%)입니다.',
      },
    ],
    assumptions: [
      '공정능력지수($C_p, C_{pk}$)는 공정이 **통계적 관리상태(In-control)**에 있고 측정치가 **정규분포**를 따를 때만 정확하게 해석할 수 있습니다(관리이탈 상태에서 구한 $C_{pk}$는 무의미!).',
      '관리도 해석 시 점이 관리한계(UCL/LCL)를 벗어나지 않더라도 7~8개 이상 연속 한쪽 편향(Run), 연속 상승/하강 추세(Trend) 같은 비무작위 패턴(Western Electric Rules)이 보이면 이상원인 신호입니다.',
      '신규 공정에서는 먼저 산포를 감시하는 **$R$ 관리도(또는 $s$ 관리도)**가 관리상태인지 확인한 뒤, 평균을 감시하는 **$\bar{X}$ 관리도**를 해석해야 합니다(산포가 불안정하면 $\bar{X}$ 한계선 자체가 왜곡되기 때문).',
    ],
    examTraps: [
      {
        id: 'trap-spc-ucl-vs-usl',
        title: '관리한계선(UCL/LCL)과 규격한계선(USL/LSL) 혼동 함정',
        trap: '모든 표본 점이 UCL과 LCL 안에 들어왔으므로 규격을 벗어나는 불량품이 0%라고 결론짓거나, $\\bar{X}$ 관리도에 USL/LSL을 그대로 그려 넣습니다.',
        correction:
          'UCL/LCL은 공정의 **자연 변동($\\pm 3\\sigma_{\\bar{X}}$)**으로 정해지는 안정성 감시선이고, USL/LSL은 고객의 **허용 공차**입니다. 공정 산포가 크거나 평균이 치우치면 관리상태여도 불량이 발생할 수 있으며, $\\bar{X}$ 관리도는 부분군 평균 분포라 개별 규격(USL/LSL)과 직접 비교해서는 안 됩니다.',
      },
      {
        id: 'trap-spc-cp-only',
        title: '$C_p$만 높으면 불량이 없다고 착각 ($C_{pk}$ 누락 함정)',
        trap: '$C_p = 1.60 > 1.33$이므로 공정 평균 위치와 관계없이 불량률이 극히 낮다고 판단합니다.',
        correction:
          '$C_p$는 분자에 (USL - LSL)만 있어 평균 $\\mu$의 치우침을 전혀 보지 못합니다. 평균이 규격 한쪽에 쏠리면 $C_p = 1.60$이어도 $C_{pk}$는 $1.0$ 미만으로 떨어져 대량 불량이 발생할 수 있으므로 반드시 **$C_{pk}$**로 최종 판정해야 합니다.',
      },
      {
        id: 'trap-spc-overadjustment',
        title: '우연원인 변동에 설비 조건을 매번 조정(Over-adjustment / Tampering)',
        trap: '관리한계 안쪽에서 점이 평균보다 약간 높거나 낮게 나올 때마다 작업자가 즉시 설비 세팅을 반대로 수정합니다.',
        correction:
          '관리상태 내 우연원인 변동에 인위적으로 개입하면 오히려 전체 공정의 분산이 커지는(Deming의 Funnel 실험) 과잉조정 오류가 발생합니다. 이상원인 신호가 떴을 때만 원인을 찾아 조치합니다.',
      },
      {
        id: 'trap-spc-count-charts',
        title: '계수형 관리도($p, np, c, u$) 및 와이블 $\\beta$ 혼동 함정',
        trap: '검사 면적(단위 크기)이 매번 다른 원단에서 단위당 흠집 수를 관리할 때 $c$ 관리도를 쓰거나, 와이블 분포 $\\beta = 0.7$을 마모 고장기라고 해석합니다.',
        correction:
          '검사 단위 크기가 **가변**인 결점 수는 $c$가 아니라 **$u$ 관리도**, 표본 크기가 **가변**인 불량률은 $np$가 아니라 **$p$ 관리도**를 씁니다. 또한 와이블 $\\beta < 1$은 고장률 감소(**초기 고장기**), $\\beta > 1$이 **마모 고장기**입니다.',
      },
    ],
    nuanceComparisons: [
      {
        id: 'nuance-spc-ucl-usl',
        leftLabel: '관리한계 (UCL / LCL)',
        rightLabel: '규격한계 (USL / LSL)',
        difference:
          'UCL/LCL은 공정 데이터로부터 통계적으로 계산되는 **"공정의 목소리(Voice of the Process)"**이고, USL/LSL은 고객·설계 도면으로 주어지는 **"고객의 목소리(Voice of the Customer)"**입니다.',
        whenToUse:
          '관리도에서 이상원인(관리이탈) 탐지는 UCL/LCL로, 공정능력($C_p, C_{pk}$) 및 합격·불합격 판정은 USL/LSL로 수행합니다.',
      },
      {
        id: 'nuance-spc-cp-cpk',
        leftLabel: '잠재 공정능력 $C_p$',
        rightLabel: '실제 공정능력 $C_{pk}$',
        difference:
          '$C_p$는 평균이 규격 정중앙($M$)에 있다고 가정할 때의 산포 능력만 재고, $C_{pk}$는 평균 치우침까지 차감한 실제 공정능력으로 항상 $C_{pk} \\le C_p$입니다.',
        whenToUse:
          '$C_p$는 높은데 $C_{pk}$가 낮다면(예: $C_p=1.60, C_{pk}=1.20$) 설비 정밀도는 좋으나 평균 조정이 필요한 상태이므로 중심 이동(Centering)만으로 품질이 개선됩니다.',
      },
      {
        id: 'nuance-spc-p-np-c-u',
        leftLabel: '불량품 관리도 ($p$ / $np$ — 이항 기반)',
        rightLabel: '결점 수 관리도 ($c$ / $u$ — 포아송 기반)',
        difference:
          '$p, np$는 제품 1개당 양품/불량품 이진 판정을 다루고, $c, u$는 제품·면적 내 발생한 여러 결점(스크래치, 버그 수) 횟수를 다룹니다. 또한 $n$이 일정하면 $np, c$, 가변이면 $p, u$를 씁니다.',
        whenToUse:
          '부분군 크기(또는 검사 단위)가 일정하지 않고 매번 달라질 때는 반드시 비율/단위당 평균 형태인 **$p$ 관리도** 또는 **$u$ 관리도**를 선택합니다.',
      },
    ],
  },
  python: {
    snippets: [
      {
        id: 'spc-xbar-r-cp-cpk',
        title: 'NumPy/Pandas 기반 X̄-R 관리한계 및 공정능력지수(Cp, Cpk) 산출',
        library: 'numpy',
        description: '부분군 크기 n=5의 측정치에서 R̄, X̄̄, UCL/LCL, σ̂, Cp, Cpk 계산',
        code: `import numpy as np
import pandas as pd

# 부분군 크기 n=5인 공정 데이터 (각 행이 하나의 부분군)
# n=5 상수: A2=0.577, D3=0.0, D4=2.114, d2=2.326
A2, D3, D4, d2 = 0.577, 0.0, 2.114, 2.326
USL, LSL = 106.0, 94.0

x_bar_bar = 101.50    # 전체 평균 (X_double_bar)
r_bar = 2.9075        # 평균 범위 (R_bar)

# 1. Xbar-R 관리한계선 (UCL/LCL)
ucl_x = x_bar_bar + A2 * r_bar
lcl_x = x_bar_bar - A2 * r_bar
ucl_r = D4 * r_bar
lcl_r = D3 * r_bar

# 2. 군내 표준편차 추정 및 공정능력지수 Cp, Cpk
sigma_hat = r_bar / d2
cp = (USL - LSL) / (6 * sigma_hat)
cpu = (USL - x_bar_bar) / (3 * sigma_hat)
cpl = (x_bar_bar - LSL) / (3 * sigma_hat)
cpk = min(cpu, cpl)

print(f"Xbar UCL={ucl_x:.3f}, LCL={lcl_x:.3f} | R UCL={ucl_r:.3f}, LCL={lcl_r:.3f}")
print(f"sigma_hat={sigma_hat:.4f}, Cp={cp:.4f}, Cpk={cpk:.4f}")`,
      },
      {
        id: 'spc-weibull-scipy',
        title: '와이블(Weibull) 분포 신뢰도 R(t) 및 고장률 h(t) 비교 (scipy.stats)',
        library: 'scipy',
        description: '형상모수 beta(0.7, 1.0, 2.5)에 따른 초기·우발·마모 고장률 변화 확인',
        code: `import numpy as np
from scipy import stats

eta = 1000.0  # 특성수명 (Scale parameter, hours)
for beta in [0.7, 1.0, 2.5]:
    dist = stats.weibull_min(c=beta, scale=eta)
    r_500 = dist.sf(500)      # R(500) = P(T > 500)
    r_eta = dist.sf(eta)      # 항상 exp(-1) ≈ 0.3679
    h_500 = dist.pdf(500) / r_500
    h_1000 = dist.pdf(1000) / dist.sf(1000)
    print(f"beta={beta}: R(500)={r_500:.4f}, h(500)={h_500:.6f} -> h(1000)={h_1000:.6f}")`,
      },
    ],
    resultTables: [
      {
        id: 'spc-capability-table',
        title: 'X̄-R 관리한계 및 공정능력지수(Cp, Cpk) 산출 결과표 (n = 5, USL=106, LSL=94)',
        sourceLibrary: 'numpy',
        description: '공정 평균 101.50, 평균 범위 R̄ = 2.9075(σ̂ = 1.25)인 공정의 SPC 요약표입니다.',
        columns: ['지표 (Metric)', '계산식 / 기준', '결과값', '해석'],
        rows: [
          ['X̄ 관리한계 (UCL / LCL)', '101.50 ± 0.577 × 2.9075', '103.178 / 99.822', '군 평균의 3σ 관리선'],
          ['R 관리한계 (UCL / LCL)', '2.114 × 2.9075 / 0 × 2.9075', '6.146 / 0.000', '군 범위의 관리선'],
          ['추정 표준편차 (σ̂)', 'R̄ / d₂ = 2.9075 / 2.326', 1.2500, '군내 순수 산포 추정치'],
          ['잠재 공정능력 (Cp)', '(106 - 94) / (6 × 1.25)', 1.6000, '≥ 1.33 → 산포 자체는 매우 우수'],
          ['상/하측 치우침 (CPU / CPL)', '(106-101.5)/3.75, (101.5-94)/3.75', '1.2000 / 2.0000', '상한(106) 쪽으로 +1.5 치우침'],
          ['실제 공정능력 (Cpk)', 'min(CPU, CPL)', 1.2000, '< 1.33 → 평균을 100.0으로 중심화 필요'],
        ],
        interpretationPoints: [
          'Cp = 1.6000으로 공정 산포 자체는 충분히 좁지만, 공정 평균(101.50)이 규격 중앙(100.0)보다 상한 쪽으로 치우쳐 Cpk = 1.2000(< 1.33)으로 하락했습니다.',
          '설비 산포를 줄이는 고비용 개선 없이 평균만 100.0으로 중심 이동(Centering)하면 Cpk를 1.60까지 끌어올릴 수 있습니다.',
        ],
      },
      {
        id: 'spc-weibull-table',
        title: '와이블(Weibull) 형상모수(β)별 신뢰도 및 고장률 변화표 (η = 1,000시간)',
        sourceLibrary: 'scipy',
        description: '동일한 특성수명 η = 1,000시간에서 형상모수 β 변화에 따른 욕조곡선 3구간 특성입니다.',
        columns: ['형상모수 (β)', '욕조곡선 구간', 'R(500시간)', 'R(η=1000시간)', '고장률 추이 h(500) → h(1000)'],
        rows: [
          ['β = 0.7 (< 1)', '초기 고장기 (DFR)', 0.5403, 0.3679, '0.000862 → 0.000700 (감소)'],
          ['β = 1.0 (= 1)', '우발 고장기 (CFR, 지수)', 0.6065, 0.3679, '0.001000 → 0.001000 (일정)'],
          ['β = 2.5 (> 1)', '마모 고장기 (IFR)', 0.8380, 0.3679, '0.000884 → 0.002500 (증가)'],
        ],
        interpretationPoints: [
          '어떤 형상모수 β를 가지더라도 특성수명 t = η 시점의 신뢰도 R(η)는 항상 e⁻¹ ≈ 0.3679(약 36.8%)로 동일합니다.',
          'β < 1이면 시간이 지날수록 고장률이 낮아지므로 초기 번인(Burn-in) 검사가 효과적이고, β > 1이면 노화로 고장률이 급증하므로 예방 정비·부품 교체 주기를 설정해야 합니다.',
        ],
      },
    ],
  },
};
