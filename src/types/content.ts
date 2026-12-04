export type Subject = 'statistics' | 'java';

export type SubjectFilter = 'all' | Subject;

export type TopicCategory =
  | 'descriptive'
  | 'estimation'
  | 'hypothesis'
  | 'comparison'
  | 'regression'
  | 'categorical'
  | 'nonparametric'
  | 'classification'
  | 'probability'
  | 'multivariate'
  | 'timeseries'
  | 'quality'
  | 'java-memory'
  | 'java-oop'
  | 'java-exception'
  | 'java-collections'
  | 'java-generics'
  | 'java-stream'
  | 'java-concurrency'
  | 'java-jvm'
  | 'java-spring';

export type PythonLibrary =
  | 'scipy'
  | 'statsmodels'
  | 'pandas'
  | 'numpy'
  | 'pingouin'
  | 'sklearn';

export type JavaLibrary =
  | 'java-core'
  | 'java-17'
  | 'java-io'
  | 'java-collections'
  | 'java-stream'
  | 'java-concurrent'
  | 'java-jvm'
  | 'spring-core';

export type CodeLibrary = PythonLibrary | JavaLibrary;

export interface FormulaVariable {
  symbol: string;
  meaning: string;
}

export interface FormulaItem {
  id: string;
  label: string;
  latex: string;
  description: string;
  variables?: FormulaVariable[];
}

export interface PythonSnippet {
  id: string;
  title: string;
  library: PythonLibrary;
  description?: string;
  code: string;
  notes?: string[];
}

export interface JavaSnippet {
  id: string;
  title: string;
  library: JavaLibrary;
  description?: string;
  code: string;
  notes?: string[];
}

export interface ResultTableExample {
  id: string;
  title: string;
  sourceLibrary: CodeLibrary;
  description?: string;
  columns: string[];
  rows: (string | number)[][];
  rawOutput?: string;
  interpretationPoints: string[];
}

export interface ExamTrap {
  id: string;
  title: string;
  trap: string;
  correction: string;
}

export interface NuanceComparison {
  id: string;
  leftLabel: string;
  rightLabel: string;
  difference: string;
  whenToUse: string;
}

export interface TopicTheorySection {
  overview: string;
  keyPoints: string[];
  formulas: FormulaItem[];
  assumptions: string[];
  examTraps: ExamTrap[];
  nuanceComparisons: NuanceComparison[];
}

export interface TopicPythonSection {
  snippets: PythonSnippet[];
  resultTables: ResultTableExample[];
}

export interface TopicJavaSection {
  snippets: JavaSnippet[];
  resultTables: ResultTableExample[];
}

export interface PracticeTestCase {
  id: string;
  name: string;
  input: string;
  expectedOutput: string;
  scenario: string;
}

export interface PracticeValidationRule {
  id: string;
  label: string;
  pattern: string;
  flags?: string;
  feedback: string;
}

export interface PracticeMission {
  id: string;
  title: string;
  difficulty?: QuizDifficulty;
  description: string;
  starterCode: string;
  testCases: PracticeTestCase[];
  validationRules: PracticeValidationRule[];
  solutionCode: string;
  solutionExplanation: string;
}

export interface Topic {
  id: string;
  order: number;
  subject: Subject;
  category: TopicCategory;
  title: string;
  titleEn: string;
  summary: string;
  tags: string[];
  theory: TopicTheorySection;
  python?: TopicPythonSection;
  java?: TopicJavaSection;
  practiceMissions?: PracticeMission[];
}

export type QuizQuestionType = 'theory' | 'output-interpretation';

export type QuizDifficulty = 'basic' | 'intermediate' | 'advanced';

export interface QuizQuestion {
  id: string;
  topicId: string;
  subject: Subject;
  type: QuizQuestionType;
  difficulty: QuizDifficulty;
  question: string;
  codeSnippet?: string;
  resultTable?: ResultTableExample;
  options: string[];
  correctIndex: number;
  explanation: string;
  optionExplanations: string[];
  formulaLatex?: string;
}
