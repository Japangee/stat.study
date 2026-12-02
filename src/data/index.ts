import type { QuizQuestion, Topic, TopicCategory } from '@/types/content';
import { correlationRegressionTopic } from './topics/correlationRegression';
import { descriptiveStatsTopic } from './topics/descriptiveStats';
import { estimationCiTopic } from './topics/estimationCi';
import { groupMeanComparisonTopic } from './topics/groupMeanComparison';
import { hypothesisTestingTopic } from './topics/hypothesisTesting';

export interface TopicCategoryMeta {
  id: TopicCategory;
  label: string;
  labelEn: string;
  description: string;
}

export const TOPIC_CATEGORIES: TopicCategoryMeta[] = [
  {
    id: 'descriptive',
    label: '기술통계·분포',
    labelEn: 'Descriptive & Distributions',
    description: '요약통계량, 왜도·첨도, 정규분포',
  },
  {
    id: 'estimation',
    label: '추정·신뢰구간',
    labelEn: 'Estimation & CI',
    description: '표집분포, CLT, 모평균·모비율 구간추정',
  },
  {
    id: 'hypothesis',
    label: '가설검정 원리',
    labelEn: 'Hypothesis Testing',
    description: '1종·2종 오류, p-value, 검정력',
  },
  {
    id: 'comparison',
    label: '집단 평균 비교',
    labelEn: 't-test & ANOVA',
    description: '단일/독립/대응 t-검정, 분산분석',
  },
  {
    id: 'regression',
    label: '상관·선형회귀',
    labelEn: 'Correlation & Regression',
    description: 'Pearson/Spearman, OLS 결과표, VIF',
  },
];

export const TOPICS: Topic[] = [
  descriptiveStatsTopic,
  estimationCiTopic,
  hypothesisTestingTopic,
  groupMeanComparisonTopic,
  correlationRegressionTopic,
].sort((a, b) => a.order - b.order);

// Phase 3에서 퀴즈 문항이 추가될 정적 레지스트리
export const QUIZZES: QuizQuestion[] = [];

export function getTopicById(topicId: string): Topic | undefined {
  return TOPICS.find((topic) => topic.id === topicId);
}

export function getCategoryMeta(category: TopicCategory): TopicCategoryMeta | undefined {
  return TOPIC_CATEGORIES.find((item) => item.id === category);
}

export interface TopicFilterOptions {
  query?: string;
  category?: TopicCategory | 'all';
}

export function filterTopics({ query = '', category = 'all' }: TopicFilterOptions): Topic[] {
  const normalizedQuery = query.trim().toLowerCase();

  return TOPICS.filter((topic) => {
    if (category !== 'all' && topic.category !== category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableFields = [
      topic.title,
      topic.titleEn,
      topic.summary,
      ...topic.tags,
      ...topic.theory.formulas.map((formula) => formula.label),
      ...topic.python.snippets.map((snippet) => `${snippet.title} ${snippet.library}`),
    ];

    return searchableFields.some((field) => field.toLowerCase().includes(normalizedQuery));
  });
}
