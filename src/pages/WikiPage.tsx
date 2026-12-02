import { BookOpen } from 'lucide-react';
import { PhasePlaceholder } from '@/components/common/PhasePlaceholder';

export function WikiPage() {
  return (
    <PhasePlaceholder
      phaseLabel="Phase 2"
      title="개념·수식 위키"
      titleEn="Concept Wiki & Python Cheatsheet"
      description="통계 인증시험 핵심 단원별 이론 요약과 Python 실기 치트시트(scipy, statsmodels)를 한 화면에서 전환하며 학습할 수 있는 공간입니다."
      icon={BookOpen}
      plannedItems={[
        '단원 검색 및 카테고리 필터 (기술통계, 추정, 가설검정, 평균비교, 회귀분석)',
        '단원별 [이론 요약 & 수식] / [Python 실기 치트시트 & 결과표 해석] 탭 전환',
        '초기 핵심 5개 단원 시드 데이터 및 statsmodels OLS 결과표 해석 포인트 탑재',
      ]}
    />
  );
}
