import type { QuizQuestion, QuizQuestionType, Topic, TopicCategory } from '@/types/content';
import { anovaAdvancedQuizzes } from './quizzes/anovaAdvancedQuizzes';
import { categoricalQuizzes } from './quizzes/categoricalQuizzes';
import { comparisonQuizzes } from './quizzes/comparisonQuizzes';
import { descriptiveQuizzes } from './quizzes/descriptiveQuizzes';
import { estimationQuizzes } from './quizzes/estimationQuizzes';
import { hypothesisQuizzes } from './quizzes/hypothesisQuizzes';
import { nonparametricQuizzes } from './quizzes/nonparametricQuizzes';
import { regressionQuizzes } from './quizzes/regressionQuizzes';
import { anovaAdvancedPosthocTopic } from './topics/anovaAdvancedPosthoc';
import { categoricalChiSquareTopic } from './topics/categoricalChiSquare';
import { correlationRegressionTopic } from './topics/correlationRegression';
import { descriptiveStatsTopic } from './topics/descriptiveStats';
import { estimationCiTopic } from './topics/estimationCi';
import { groupMeanComparisonTopic } from './topics/groupMeanComparison';
import { hypothesisTestingTopic } from './topics/hypothesisTesting';
import { normalityNonparametricTopic } from './topics/normalityNonparametric';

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
    label: '집단 평균 비교·ANOVA',
    labelEn: 't-test & ANOVA',
    description: '단일/독립/대응 t-검정, 일원·이원 ANOVA, 사후검정',
  },
  {
    id: 'regression',
    label: '상관·선형회귀',
    labelEn: 'Correlation & Regression',
    description: 'Pearson/Spearman, OLS 결과표, VIF',
  },
  {
    id: 'categorical',
    label: '범주형 분석',
    labelEn: 'Categorical & Chi-Square',
    description: '적합도·독립성·동질성, Fisher 정확검정',
  },
  {
    id: 'nonparametric',
    label: '가정검정·비모수',
    labelEn: 'Assumptions & Nonparametric',
    description: 'Shapiro/Levene, Mann-Whitney, Wilcoxon, Kruskal',
  },
];

export const TOPICS: Topic[] = [
  descriptiveStatsTopic,
  estimationCiTopic,
  hypothesisTestingTopic,
  groupMeanComparisonTopic,
  correlationRegressionTopic,
  categoricalChiSquareTopic,
  normalityNonparametricTopic,
  anovaAdvancedPosthocTopic,
].sort((a, b) => a.order - b.order);

export const QUIZZES: QuizQuestion[] = [
  ...descriptiveQuizzes,
  ...estimationQuizzes,
  ...hypothesisQuizzes,
  ...comparisonQuizzes,
  ...regressionQuizzes,
  ...categoricalQuizzes,
  ...nonparametricQuizzes,
  ...anovaAdvancedQuizzes,
];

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

export function getQuizById(quizId: string): QuizQuestion | undefined {
  return QUIZZES.find((question) => question.id === quizId);
}

export interface QuizFilterOptions {
  topicId?: string | 'all';
  type?: QuizQuestionType | 'all';
  ids?: string[];
}

export function filterQuizzes({
  topicId = 'all',
  type = 'all',
  ids,
}: QuizFilterOptions): QuizQuestion[] {
  const idSet = ids ? new Set(ids) : null;

  return QUIZZES.filter((question) => {
    if (idSet && !idSet.has(question.id)) {
      return false;
    }
    if (topicId !== 'all' && question.topicId !== topicId) {
      return false;
    }
    if (type !== 'all' && question.type !== type) {
      return false;
    }
    return true;
  });
}
