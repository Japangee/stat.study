import type {
  QuizQuestion,
  QuizQuestionType,
  Subject,
  SubjectFilter,
  Topic,
  TopicCategory,
} from '@/types/content';
import { anovaAdvancedQuizzes } from './quizzes/anovaAdvancedQuizzes';
import { bayesQuizzes } from './quizzes/bayesQuizzes';
import { categoricalQuizzes } from './quizzes/categoricalQuizzes';
import { comparisonQuizzes } from './quizzes/comparisonQuizzes';
import { descriptiveQuizzes } from './quizzes/descriptiveQuizzes';
import { estimationQuizzes } from './quizzes/estimationQuizzes';
import { hypothesisQuizzes } from './quizzes/hypothesisQuizzes';
import { javaCollectionsQuizzes } from './quizzes/javaCollectionsQuizzes';
import { javaConcurrentQuizzes } from './quizzes/javaConcurrentQuizzes';
import { javaExceptionQuizzes } from './quizzes/javaExceptionQuizzes';
import { javaGenericsQuizzes } from './quizzes/javaGenericsQuizzes';
import { javaJvmQuizzes } from './quizzes/javaJvmQuizzes';
import { javaMemoryQuizzes } from './quizzes/javaMemoryQuizzes';
import { javaMultithreadingQuizzes } from './quizzes/javaMultithreadingQuizzes';
import { javaOopQuizzes } from './quizzes/javaOopQuizzes';
import { javaSpringQuizzes } from './quizzes/javaSpringQuizzes';
import { javaStreamQuizzes } from './quizzes/javaStreamQuizzes';
import { logisticQuizzes } from './quizzes/logisticQuizzes';
import { multivariateQuizzes } from './quizzes/multivariateQuizzes';
import { nonparametricQuizzes } from './quizzes/nonparametricQuizzes';
import { probabilityDistQuizzes } from './quizzes/probabilityDistQuizzes';
import { regressionDiagQuizzes } from './quizzes/regressionDiagQuizzes';
import { regressionQuizzes } from './quizzes/regressionQuizzes';
import { spcReliabilityQuizzes } from './quizzes/spcReliabilityQuizzes';
import { timeSeriesQuizzes } from './quizzes/timeSeriesQuizzes';
import { anovaAdvancedPosthocTopic } from './topics/anovaAdvancedPosthoc';
import { categoricalChiSquareTopic } from './topics/categoricalChiSquare';
import { conditionalProbabilityBayesTopic } from './topics/conditionalProbabilityBayes';
import { correlationRegressionTopic } from './topics/correlationRegression';
import { descriptiveStatsTopic } from './topics/descriptiveStats';
import { estimationCiTopic } from './topics/estimationCi';
import { groupMeanComparisonTopic } from './topics/groupMeanComparison';
import { hypothesisTestingTopic } from './topics/hypothesisTesting';
import { javaCollectionsHashMapTopic } from './topics/javaCollectionsHashMap';
import { javaConcurrentAsyncTopic } from './topics/javaConcurrentAsync';
import { javaExceptionsResourcesTopic } from './topics/javaExceptionsResources';
import { javaGenericsErasureTopic } from './topics/javaGenericsErasure';
import { javaJvmGcTopic } from './topics/javaJvmGc';
import { javaLambdaStreamTopic } from './topics/javaLambdaStream';
import { javaMultithreadingSyncTopic } from './topics/javaMultithreadingSync';
import { javaOopModern17Topic } from './topics/javaOopModern17';
import { javaSpringCoreTxTopic } from './topics/javaSpringCoreTx';
import { javaTypesMemoryTopic } from './topics/javaTypesMemory';
import { logisticRegressionTopic } from './topics/logisticRegression';
import { multivariatePcaClusteringTopic } from './topics/multivariatePcaClustering';
import { normalityNonparametricTopic } from './topics/normalityNonparametric';
import { probabilityDistributionsTopic } from './topics/probabilityDistributions';
import { regressionDiagnosticsTopic } from './topics/regressionDiagnostics';
import { spcReliabilityTopic } from './topics/spcReliability';
import { timeSeriesBasicsTopic } from './topics/timeSeriesBasics';

export interface TopicCategoryMeta {
  id: TopicCategory;
  subject: Subject;
  label: string;
  labelEn: string;
  description: string;
}

export const TOPIC_CATEGORIES: TopicCategoryMeta[] = [
  {
    id: 'descriptive',
    subject: 'statistics',
    label: '기술통계·분포',
    labelEn: 'Descriptive & Distributions',
    description: '요약통계량, 왜도·첨도, 정규분포',
  },
  {
    id: 'estimation',
    subject: 'statistics',
    label: '추정·신뢰구간',
    labelEn: 'Estimation & CI',
    description: '표집분포, CLT, 모평균·모비율 구간추정',
  },
  {
    id: 'hypothesis',
    subject: 'statistics',
    label: '가설검정 원리',
    labelEn: 'Hypothesis Testing',
    description: '1종·2종 오류, p-value, 검정력',
  },
  {
    id: 'comparison',
    subject: 'statistics',
    label: '집단 평균 비교·ANOVA',
    labelEn: 't-test & ANOVA',
    description: '단일/독립/대응 t-검정, 일원·이원 ANOVA, 사후검정',
  },
  {
    id: 'regression',
    subject: 'statistics',
    label: '상관·선형회귀·진단',
    labelEn: 'Correlation, OLS & Diagnostics',
    description: 'Pearson/Spearman, OLS 결과표, VIF, 잔차진단·변수선택',
  },
  {
    id: 'classification',
    subject: 'statistics',
    label: '로지스틱·분류',
    labelEn: 'Logistic & Classification',
    description: '오즈비, Logit, LLR/Pseudo R², 혼동행렬·ROC-AUC',
  },
  {
    id: 'categorical',
    subject: 'statistics',
    label: '범주형 분석',
    labelEn: 'Categorical & Chi-Square',
    description: '적합도·독립성·동질성, Fisher 정확검정',
  },
  {
    id: 'nonparametric',
    subject: 'statistics',
    label: '가정검정·비모수',
    labelEn: 'Assumptions & Nonparametric',
    description: 'Shapiro/Levene, Mann-Whitney, Wilcoxon, Kruskal',
  },
  {
    id: 'probability',
    subject: 'statistics',
    label: '확률분포·베이즈',
    labelEn: 'Probability & Bayes',
    description: '이산·연속 확률분포, 조건부 확률, 베이즈 정리',
  },
  {
    id: 'multivariate',
    subject: 'statistics',
    label: '다변량·군집',
    labelEn: 'Multivariate & Clustering',
    description: 'PCA 고유값·Scree, K-Means 엘보우·실루엣 계수',
  },
  {
    id: 'timeseries',
    subject: 'statistics',
    label: '시계열 분석',
    labelEn: 'Time Series Analysis',
    description: '정상성·차분, ADF 검정, ACF/PACF, ARIMA',
  },
  {
    id: 'quality',
    subject: 'statistics',
    label: '공정관리·신뢰성',
    labelEn: 'SPC & Reliability',
    description: 'X̄-R·계수형 관리도, Cp/Cpk, 와이블 욕조곡선',
  },
  {
    id: 'java-memory',
    subject: 'java',
    label: 'Java 메모리·타입',
    labelEn: 'Java Types & Memory',
    description: 'Primitive vs Wrapper 캐시, Stack/Heap, String Pool',
  },
  {
    id: 'java-oop',
    subject: 'java',
    label: 'Java OOP·모던 문법',
    labelEn: 'OOP & Java 17+',
    description: '합성 vs 상속, record 방어적 복사, sealed class',
  },
  {
    id: 'java-exception',
    subject: 'java',
    label: 'Java 예외·리소스',
    labelEn: 'Exceptions & Resources',
    description: 'Checked/Unchecked, try-with-resources, Suppressed',
  },
  {
    id: 'java-collections',
    subject: 'java',
    label: 'Java 컬렉션·HashMap',
    labelEn: 'Collections & HashMap',
    description: 'ArrayList, HashMap 충돌·트리화, equals/hashCode',
  },
  {
    id: 'java-generics',
    subject: 'java',
    label: 'Java 제네릭·PECS',
    labelEn: 'Generics & Type Erasure',
    description: '불공변성, ? extends / ? super, Type Erasure',
  },
  {
    id: 'java-stream',
    subject: 'java',
    label: 'Java 람다·Stream',
    labelEn: 'Lambda, Stream & Optional',
    description: '지연 연산, orElse vs orElseGet, 병렬 스트림',
  },
  {
    id: 'java-concurrency',
    subject: 'java',
    label: 'Java 동시성·비동기',
    labelEn: 'Concurrency & CompletableFuture',
    description: 'volatile·synchronized·데드락, ExecutorService·ConcurrentHashMap',
  },
  {
    id: 'java-jvm',
    subject: 'java',
    label: 'JVM·GC 아키텍처',
    labelEn: 'JVM Internals & GC',
    description: 'ClassLoader, Metaspace, G1GC·ZGC, WeakHashMap·메모리 누수',
  },
  {
    id: 'java-spring',
    subject: 'java',
    label: 'Spring 핵심·트랜잭션',
    labelEn: 'Spring Core & @Transactional',
    description: 'IoC/DI, Singleton, AOP Self-Invocation, 전파·롤백',
  },
];

const SUBJECT_SORT_ORDER: Record<Subject, number> = {
  statistics: 0,
  java: 1,
};

export const TOPICS: Topic[] = [
  descriptiveStatsTopic,
  estimationCiTopic,
  hypothesisTestingTopic,
  groupMeanComparisonTopic,
  correlationRegressionTopic,
  categoricalChiSquareTopic,
  normalityNonparametricTopic,
  anovaAdvancedPosthocTopic,
  regressionDiagnosticsTopic,
  logisticRegressionTopic,
  probabilityDistributionsTopic,
  conditionalProbabilityBayesTopic,
  multivariatePcaClusteringTopic,
  timeSeriesBasicsTopic,
  spcReliabilityTopic,
  javaTypesMemoryTopic,
  javaOopModern17Topic,
  javaExceptionsResourcesTopic,
  javaCollectionsHashMapTopic,
  javaGenericsErasureTopic,
  javaLambdaStreamTopic,
  javaMultithreadingSyncTopic,
  javaConcurrentAsyncTopic,
  javaJvmGcTopic,
  javaSpringCoreTxTopic,
].sort((a, b) => {
  const subjectDiff = SUBJECT_SORT_ORDER[a.subject] - SUBJECT_SORT_ORDER[b.subject];
  return subjectDiff !== 0 ? subjectDiff : a.order - b.order;
});

export const QUIZZES: QuizQuestion[] = [
  ...descriptiveQuizzes,
  ...estimationQuizzes,
  ...hypothesisQuizzes,
  ...comparisonQuizzes,
  ...regressionQuizzes,
  ...categoricalQuizzes,
  ...nonparametricQuizzes,
  ...anovaAdvancedQuizzes,
  ...regressionDiagQuizzes,
  ...logisticQuizzes,
  ...probabilityDistQuizzes,
  ...bayesQuizzes,
  ...multivariateQuizzes,
  ...timeSeriesQuizzes,
  ...spcReliabilityQuizzes,
  ...javaMemoryQuizzes,
  ...javaOopQuizzes,
  ...javaExceptionQuizzes,
  ...javaCollectionsQuizzes,
  ...javaGenericsQuizzes,
  ...javaStreamQuizzes,
  ...javaMultithreadingQuizzes,
  ...javaConcurrentQuizzes,
  ...javaJvmQuizzes,
  ...javaSpringQuizzes,
];

export function getTopicById(topicId: string): Topic | undefined {
  return TOPICS.find((topic) => topic.id === topicId);
}

export function getCategoryMeta(category: TopicCategory): TopicCategoryMeta | undefined {
  return TOPIC_CATEGORIES.find((item) => item.id === category);
}

export interface TopicFilterOptions {
  subject?: SubjectFilter;
  query?: string;
  category?: TopicCategory | 'all';
}

export function filterTopics({
  subject = 'all',
  query = '',
  category = 'all',
}: TopicFilterOptions): Topic[] {
  const normalizedQuery = query.trim().toLowerCase();

  return TOPICS.filter((topic) => {
    if (subject !== 'all' && topic.subject !== subject) {
      return false;
    }

    if (category !== 'all' && topic.category !== category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const pythonFields = topic.python
      ? topic.python.snippets.map((snippet) => `${snippet.title} ${snippet.library}`)
      : [];
    const javaFields = topic.java
      ? topic.java.snippets.map((snippet) => `${snippet.title} ${snippet.library}`)
      : [];
    const missionFields = topic.practiceMissions
      ? topic.practiceMissions.map((mission) => `${mission.title} ${mission.description}`)
      : [];

    const searchableFields = [
      topic.title,
      topic.titleEn,
      topic.summary,
      ...topic.tags,
      ...topic.theory.formulas.map((formula) => formula.label),
      ...pythonFields,
      ...javaFields,
      ...missionFields,
    ];

    return searchableFields.some((field) => field.toLowerCase().includes(normalizedQuery));
  });
}

export function getQuizById(quizId: string): QuizQuestion | undefined {
  return QUIZZES.find((question) => question.id === quizId);
}

export interface QuizFilterOptions {
  subject?: SubjectFilter;
  topicId?: string | 'all';
  type?: QuizQuestionType | 'all';
  ids?: string[];
}

export function filterQuizzes({
  subject = 'all',
  topicId = 'all',
  type = 'all',
  ids,
}: QuizFilterOptions): QuizQuestion[] {
  const idSet = ids ? new Set(ids) : null;

  return QUIZZES.filter((question) => {
    if (subject !== 'all' && question.subject !== subject) {
      return false;
    }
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
