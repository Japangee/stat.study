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
  | 'quality';

export type PythonLibrary =
  | 'scipy'
  | 'statsmodels'
  | 'pandas'
  | 'numpy'
  | 'pingouin'
  | 'sklearn';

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

export interface ResultTableExample {
  id: string;
  title: string;
  sourceLibrary: PythonLibrary;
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

export interface Topic {
  id: string;
  order: number;
  category: TopicCategory;
  title: string;
  titleEn: string;
  summary: string;
  tags: string[];
  theory: TopicTheorySection;
  python: TopicPythonSection;
}

export type QuizQuestionType = 'theory' | 'output-interpretation';

export type QuizDifficulty = 'basic' | 'intermediate' | 'advanced';

export interface QuizQuestion {
  id: string;
  topicId: string;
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
