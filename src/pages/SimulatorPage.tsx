import { Activity } from 'lucide-react';
import { PhasePlaceholder } from '@/components/common/PhasePlaceholder';

export function SimulatorPage() {
  return (
    <PhasePlaceholder
      phaseLabel="Phase 4"
      title="인터랙티브 통계 시뮬레이터"
      titleEn="Distribution & Test Selection Simulator"
      description="확률분포 곡선과 기각역·p-value 영역을 실시간 SVG로 탐색하고, 변수 유형과 가정에 맞는 통계 검정법을 선택할 수 있는 도구입니다."
      icon={Activity}
      plannedItems={[
        '정규(Z), t, 카이제곱(χ²), F 분포 선택 및 자유도(df)·유의수준(α) 슬라이더',
        '양측/좌측/우측 검정에 따른 기각역 음영 및 검정통계량 p-value 실시간 계산',
        '종속·독립변수 유형 및 정규성 여부에 따른 가설검정 선택 의사결정 플로우차트',
      ]}
    />
  );
}
