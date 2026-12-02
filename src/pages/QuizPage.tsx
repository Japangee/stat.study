import { ClipboardCheck } from 'lucide-react';
import { PhasePlaceholder } from '@/components/common/PhasePlaceholder';

export function QuizPage() {
  return (
    <PhasePlaceholder
      phaseLabel="Phase 3"
      title="실전 퀴즈 & 오답노트"
      titleEn="Quiz & Wrong-Answer Notebook"
      description="이론 객관식과 Python 실행 결과표 해석 문항을 풀고, 틀린 문제를 자동으로 오답노트에 수집하여 반복 학습할 수 있는 모듈입니다."
      icon={ClipboardCheck}
      plannedItems={[
        '단원별 · 유형별(이론 객관식 vs Python 결과표 해석) 맞춤 퀴즈 모드',
        '즉시 채점 및 KaTeX 수식·Python 코드 기반 상세 해설 제공',
        '오답 자동 수집, 오답노트 전용 재응시, JSON 내보내기/불러오기 백업 모달',
      ]}
    />
  );
}
