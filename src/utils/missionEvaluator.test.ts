import { describe, expect, it } from 'vitest';
import { evaluateMissionCode } from '@/utils/missionEvaluator';
import type { PracticeValidationRule } from '@/types/content';

const SAMPLE_RULES: PracticeValidationRule[] = [
  {
    id: 'rule-sb',
    label: 'StringBuilder 사용',
    pattern: 'new\\s+StringBuilder\\s*\\(',
    feedback: 'StringBuilder를 사용하세요.',
  },
  {
    id: 'rule-eq',
    label: 'Objects.equals 사용',
    pattern: 'Objects\\.equals\\s*\\(',
    feedback: 'Objects.equals를 사용하세요.',
  },
];

describe('missionEvaluator', () => {
  it('evaluates all validation rules and returns pass/fail counts', () => {
    const partialCode = 'var sb = new StringBuilder();';
    const partial = evaluateMissionCode(partialCode, SAMPLE_RULES);
    expect(partial.allPassed).toBe(false);
    expect(partial.passedCount).toBe(1);
    expect(partial.totalCount).toBe(2);
    expect(partial.results[0]?.passed).toBe(true);
    expect(partial.results[1]?.passed).toBe(false);

    const fullCode = 'var sb = new StringBuilder(); Objects.equals(a, b);';
    const full = evaluateMissionCode(fullCode, SAMPLE_RULES);
    expect(full.allPassed).toBe(true);
    expect(full.passedCount).toBe(2);
  });

  it('fails gracefully when an invalid regex pattern is passed', () => {
    const invalidRules: PracticeValidationRule[] = [
      {
        id: 'bad-regex',
        label: 'Invalid',
        pattern: '[unclosed',
        feedback: 'Invalid regex',
      },
    ];
    const report = evaluateMissionCode('anything', invalidRules);
    expect(report.allPassed).toBe(false);
    expect(report.results[0]?.passed).toBe(false);
  });
});
