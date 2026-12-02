import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { QUIZZES, TOPICS, TOPIC_CATEGORIES, filterTopics, getTopicById } from '@/data';

const KEBAB_CASE_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe('content data integrity', () => {
  it('contains at least 5 core topics with unique kebab-case IDs and sequential orders', () => {
    expect(TOPICS.length).toBeGreaterThanOrEqual(5);

    const topicIds = new Set<string>();
    const orders = new Set<number>();
    const validCategories = new Set(TOPIC_CATEGORIES.map((c) => c.id));

    for (const topic of TOPICS) {
      expect(topic.id).toMatch(KEBAB_CASE_REGEX);
      expect(topicIds.has(topic.id)).toBe(false);
      topicIds.add(topic.id);

      expect(orders.has(topic.order)).toBe(false);
      orders.add(topic.order);

      expect(validCategories.has(topic.category)).toBe(true);
      expect(topic.title.trim().length).toBeGreaterThan(0);
      expect(topic.titleEn.trim().length).toBeGreaterThan(0);
      expect(topic.summary.trim().length).toBeGreaterThan(0);
    }
  });

  it('has valid non-empty theory formulas (compiling cleanly in KaTeX) and unique IDs per topic', () => {
    const formulaIds = new Set<string>();
    const snippetIds = new Set<string>();
    const tableIds = new Set<string>();

    for (const topic of TOPICS) {
      expect(topic.theory.overview.trim().length).toBeGreaterThan(0);
      expect(topic.theory.keyPoints.length).toBeGreaterThan(0);
      expect(topic.theory.formulas.length).toBeGreaterThan(0);
      expect(topic.theory.assumptions.length).toBeGreaterThan(0);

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

  it('validates quiz references and answer index bounds', () => {
    const quizIds = new Set<string>();

    for (const question of QUIZZES) {
      expect(question.id).toMatch(KEBAB_CASE_REGEX);
      expect(quizIds.has(question.id)).toBe(false);
      quizIds.add(question.id);

      expect(getTopicById(question.topicId)).toBeDefined();
      expect(question.options.length).toBeGreaterThanOrEqual(2);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(question.options.length);
    }
  });

  it('supports category and keyword topic filtering', () => {
    expect(filterTopics({ category: 'all' })).toHaveLength(TOPICS.length);
    expect(filterTopics({ category: 'regression' }).map((t) => t.id)).toEqual([
      'correlation-regression',
    ]);
    expect(filterTopics({ query: 'ANOVA' }).map((t) => t.id)).toContain(
      'group-mean-comparison',
    );
    expect(filterTopics({ query: '존재하지않는키워드xyz' })).toHaveLength(0);
  });
});
