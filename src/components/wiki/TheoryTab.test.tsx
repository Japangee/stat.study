import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { QuizExplanationBox } from '@/components/quiz/QuizExplanationBox';
import { TheoryTab } from '@/components/wiki/TheoryTab';
import { QUIZZES, TOPICS } from '@/data';

describe('TheoryTab & QuizExplanationBox extended sections', () => {
  it('renders examTraps and nuanceComparisons in TheoryTab without KaTeX errors', () => {
    for (const topic of TOPICS) {
      const html = renderToStaticMarkup(<TheoryTab theory={topic.theory} />);
      expect(html).toContain('시험 단골 함정');
      expect(html).toContain('유사 개념 비교');
      expect(html).not.toContain('수식 렌더링 오류');
      expect(html).not.toContain('**');
    }
  });

  it('renders 1:1 optionExplanations in QuizExplanationBox without KaTeX errors', () => {
    for (const question of QUIZZES) {
      const html = renderToStaticMarkup(
        <QuizExplanationBox
          question={question}
          selectedOption={0}
          isCorrect={question.correctIndex === 0}
          isLast={false}
          canRemoveFromWrongNote={false}
          onRemoveWrongAnswer={() => {}}
          onNext={() => {}}
        />,
      );
      expect(html).toContain('선지별 상세 해설');
      expect(html).not.toContain('수식 렌더링 오류');
      expect(html).not.toContain('**');
    }
  });
});
