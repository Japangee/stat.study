import type { PracticeValidationRule } from '@/types/content';

export interface RuleCheckResult {
  rule: PracticeValidationRule;
  passed: boolean;
}

export interface MissionCheckReport {
  allPassed: boolean;
  passedCount: number;
  totalCount: number;
  results: RuleCheckResult[];
}

export function evaluateMissionCode(
  code: string,
  rules: PracticeValidationRule[],
): MissionCheckReport {
  const results: RuleCheckResult[] = rules.map((rule) => {
    try {
      const regex = new RegExp(rule.pattern, rule.flags ?? 'm');
      return {
        rule,
        passed: regex.test(code),
      };
    } catch {
      return {
        rule,
        passed: false,
      };
    }
  });

  const passedCount = results.filter((item) => item.passed).length;

  return {
    allPassed: results.length > 0 && passedCount === results.length,
    passedCount,
    totalCount: results.length,
    results,
  };
}
