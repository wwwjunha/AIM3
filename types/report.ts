export interface ReportVariable {
  label: string;
  value: string;
}

export interface ConceptSummary {
  title: string;
  description: string;
}

export interface MissionResult {
  id: string;
  title: string;
  completed: boolean;
}

export interface QuizResult {
  question: string;
  wasCorrect: boolean;
}

export interface ExperimentReportInput {
  experimentId: string;
  experimentTitle: string;
  gradeLevel: string;
  goal: string;
  state: Record<string, unknown>;
  result: Record<string, unknown>;
  missionResults: MissionResult[];
  quizResults: QuizResult[];
  score: number;
  xp: number;
  badge?: string;
}

export interface ExperimentReport {
  reportId: string;
  experimentId: string;
  experimentTitle: string;
  createdAt: string;
  gradeLevel: string;
  goal: string;
  variables: ReportVariable[];
  observation: string;
  calculationSummary: string;
  aiSummary: string;
  keyConcepts: ConceptSummary[];
  learnedPoint: string;
  missionSummary: string;
  quizSummary: string;
  missionResults: MissionResult[];
  quizResults: QuizResult[];
  score: number;
  xp: number;
  badge?: string;
  nextRecommendedExperiments: string[];
}

export interface StoredExperimentReport {
  reportId: string;
  experimentId: string;
  experimentTitle: string;
  createdAt: string;
  score: number;
  xp: number;
  badge?: string;
  summary: string;
  fullReportData: ExperimentReport;
}
