import katex from 'katex';
import { describe, expect, it } from 'vitest';
import {
  QUIZZES,
  TOPICS,
  TOPIC_CATEGORIES,
  filterQuizzes,
  filterTopics,
  getTopicById,
} from '@/data';
import { FLOWCHART_NODES, FLOWCHART_ROOT_ID } from '@/data/flowchart';

const KEBAB_CASE_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe('content data integrity', () => {
  it('contains at least 15 topics with unique kebab-case IDs and sequential orders', () => {
    expect(TOPICS.length).toBeGreaterThanOrEqual(15);

    const topicIds = new Set<string>();
    const orders = new Set<number>();
    const validCategories = new Set(TOPIC_CATEGORIES.map((c) => c.id));

    for (let idx = 0; idx < TOPICS.length; idx += 1) {
      const topic = TOPICS[idx];
      expect(topic).toBeDefined();
      if (!topic) continue;

      expect(topic.id).toMatch(KEBAB_CASE_REGEX);
      expect(topicIds.has(topic.id)).toBe(false);
      topicIds.add(topic.id);

      expect(orders.has(topic.order)).toBe(false);
      expect(topic.order).toBe(idx + 1);
      orders.add(topic.order);

      expect(validCategories.has(topic.category)).toBe(true);
      expect(topic.title.trim().length).toBeGreaterThan(0);
      expect(topic.titleEn.trim().length).toBeGreaterThan(0);
      expect(topic.summary.trim().length).toBeGreaterThan(0);
    }
  });

  it('has valid non-empty theory formulas, examTraps (>=3), nuanceComparisons (>=2), and unique IDs per topic', () => {
    const formulaIds = new Set<string>();
    const trapIds = new Set<string>();
    const comparisonIds = new Set<string>();
    const snippetIds = new Set<string>();
    const tableIds = new Set<string>();

    for (const topic of TOPICS) {
      expect(topic.theory.overview.trim().length).toBeGreaterThan(0);
      expect(topic.theory.keyPoints.length).toBeGreaterThan(0);
      expect(topic.theory.formulas.length).toBeGreaterThan(0);
      expect(topic.theory.assumptions.length).toBeGreaterThan(0);
      expect(topic.theory.examTraps.length).toBeGreaterThanOrEqual(3);
      expect(topic.theory.nuanceComparisons.length).toBeGreaterThanOrEqual(2);

      for (const formula of topic.theory.formulas) {
        expect(formula.id).toMatch(KEBAB_CASE_REGEX);
        expect(formulaIds.has(formula.id)).toBe(false);
        formulaIds.add(formula.id);

        expect(() =>
          katex.renderToString(formula.latex, {
            displayMode: true,
            throwOnError: true,
            strict: false,
          }),
        ).not.toThrow();
      }

      for (const trap of topic.theory.examTraps) {
        expect(trap.id).toMatch(KEBAB_CASE_REGEX);
        expect(trapIds.has(trap.id)).toBe(false);
        trapIds.add(trap.id);
        expect(trap.title.trim().length).toBeGreaterThan(0);
        expect(trap.trap.trim().length).toBeGreaterThan(0);
        expect(trap.correction.trim().length).toBeGreaterThan(0);
      }

      for (const comparison of topic.theory.nuanceComparisons) {
        expect(comparison.id).toMatch(KEBAB_CASE_REGEX);
        expect(comparisonIds.has(comparison.id)).toBe(false);
        comparisonIds.add(comparison.id);
        expect(comparison.leftLabel.trim().length).toBeGreaterThan(0);
        expect(comparison.rightLabel.trim().length).toBeGreaterThan(0);
        expect(comparison.difference.trim().length).toBeGreaterThan(0);
        expect(comparison.whenToUse.trim().length).toBeGreaterThan(0);
      }

      expect(topic.python.snippets.length).toBeGreaterThan(0);
      for (const snippet of topic.python.snippets) {
        expect(snippet.id).toMatch(KEBAB_CASE_REGEX);
        expect(snippetIds.has(snippet.id)).toBe(false);
        snippetIds.add(snippet.id);
        expect(snippet.code.trim().length).toBeGreaterThan(0);
      }

      expect(topic.python.resultTables.length).toBeGreaterThan(0);
      for (const table of topic.python.resultTables) {
        expect(table.id).toMatch(KEBAB_CASE_REGEX);
        expect(tableIds.has(table.id)).toBe(false);
        tableIds.add(table.id);
        expect(table.columns.length).toBeGreaterThan(0);
        expect(table.rows.length).toBeGreaterThan(0);
        expect(table.interpretationPoints.length).toBeGreaterThan(0);

        for (const row of table.rows) {
          expect(row.length).toBe(table.columns.length);
        }
      }
    }
  });

  it('contains valid 5-option quizzes with 1:1 optionExplanations, valid topicId references, and KaTeX formulas', () => {
    expect(QUIZZES.length).toBeGreaterThanOrEqual(105);

    const quizIds = new Set<string>();
    const quizTableIds = new Set<string>();

    for (const question of QUIZZES) {
      expect(question.id).toMatch(KEBAB_CASE_REGEX);
      expect(quizIds.has(question.id)).toBe(false);
      quizIds.add(question.id);

      expect(getTopicById(question.topicId)).toBeDefined();
      expect(question.question.trim().length).toBeGreaterThan(0);
      expect(question.explanation.trim().length).toBeGreaterThan(0);
      expect(question.options).toHaveLength(5);
      expect(question.optionExplanations).toHaveLength(question.options.length);
      for (const opt of question.options) {
        expect(opt.trim().length).toBeGreaterThan(0);
      }
      for (const optExp of question.optionExplanations) {
        expect(optExp.trim().length).toBeGreaterThan(0);
      }
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(question.options.length);

      if (question.formulaLatex) {
        expect(() =>
          katex.renderToString(question.formulaLatex as string, {
            displayMode: true,
            throwOnError: true,
            strict: false,
          }),
        ).not.toThrow();
      }

      if (question.resultTable) {
        expect(question.resultTable.id).toMatch(KEBAB_CASE_REGEX);
        expect(quizTableIds.has(question.resultTable.id)).toBe(false);
        quizTableIds.add(question.resultTable.id);
        for (const row of question.resultTable.rows) {
          expect(row.length).toBe(question.resultTable.columns.length);
        }
      }
    }

    for (const topic of TOPICS) {
      const theoryCount = filterQuizzes({ topicId: topic.id, type: 'theory' }).length;
      const outputCount = filterQuizzes({
        topicId: topic.id,
        type: 'output-interpretation',
      }).length;
      expect(theoryCount).toBeGreaterThanOrEqual(1);
      expect(outputCount).toBeGreaterThanOrEqual(1);
    }
  });

  it('supports category and keyword topic filtering and quiz filtering', () => {
    expect(filterTopics({ category: 'all' })).toHaveLength(TOPICS.length);
    expect(filterTopics({ category: 'regression' }).map((t) => t.id)).toEqual([
      'correlation-regression',
      'regression-diagnostics-selection',
    ]);
    expect(filterTopics({ category: 'classification' }).map((t) => t.id)).toEqual([
      'logistic-regression',
    ]);
    expect(filterTopics({ category: 'probability' }).map((t) => t.id)).toEqual([
      'probability-distributions',
      'conditional-probability-bayes',
    ]);
    expect(filterTopics({ category: 'multivariate' }).map((t) => t.id)).toEqual([
      'multivariate-pca-clustering',
    ]);
    expect(filterTopics({ category: 'timeseries' }).map((t) => t.id)).toEqual([
      'time-series-basics',
    ]);
    expect(filterTopics({ category: 'quality' }).map((t) => t.id)).toEqual([
      'spc-reliability',
    ]);
    expect(filterTopics({ category: 'categorical' }).map((t) => t.id)).toEqual([
      'categorical-chi-square',
    ]);
    expect(filterTopics({ category: 'nonparametric' }).map((t) => t.id)).toEqual([
      'normality-nonparametric',
    ]);
    expect(filterTopics({ query: 'ANOVA' }).map((t) => t.id)).toContain(
      'group-mean-comparison',
    );
    expect(filterTopics({ query: 'ANOVA' }).map((t) => t.id)).toContain(
      'anova-advanced-posthoc',
    );
    expect(filterTopics({ query: '존재하지않는키워드xyz' })).toHaveLength(0);

    expect(filterQuizzes({ type: 'output-interpretation' }).length).toBeGreaterThanOrEqual(30);
  });

  it('validates hypothesis test flowchart graph references, acyclicity, and topic links', () => {
    expect(FLOWCHART_NODES[FLOWCHART_ROOT_ID]).toBeDefined();

    for (const [key, node] of Object.entries(FLOWCHART_NODES)) {
      expect(key).toBe(node.id);
      expect(node.id).toMatch(KEBAB_CASE_REGEX);

      if (node.kind === 'question') {
        expect(node.choices.length).toBeGreaterThanOrEqual(2);
        for (const choice of node.choices) {
          expect(FLOWCHART_NODES[choice.nextNodeId]).toBeDefined();
        }
      } else {
        expect(node.pythonCode.trim().length).toBeGreaterThan(0);
        if (node.relatedTopicId) {
          expect(getTopicById(node.relatedTopicId)).toBeDefined();
        }
      }
    }

    // Ensure DFS from root has no cycles and reaches all nodes
    const visited = new Set<string>();
    const stack = new Set<string>();

    const dfs = (nodeId: string) => {
      expect(stack.has(nodeId)).toBe(false);
      if (visited.has(nodeId)) return;
      visited.add(nodeId);
      stack.add(nodeId);
      const node = FLOWCHART_NODES[nodeId];
      if (node?.kind === 'question') {
        for (const choice of node.choices) {
          dfs(choice.nextNodeId);
        }
      }
      stack.delete(nodeId);
    };

    dfs(FLOWCHART_ROOT_ID);
    expect(visited.size).toBe(Object.keys(FLOWCHART_NODES).length);
  });
});
