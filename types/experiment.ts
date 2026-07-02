export type GradeLevel = "elementary" | "middle" | "high";

export type ExperimentStep = {
  title: string;
  instruction: string;
  options: string[];
  correctOption: string;
  observation: string;
  explanation: string;
};

export type Quiz = {
  question: string;
  options: string[];
  answer: string;
  rewardXp: number;
};

export type Experiment = {
  id: string;
  title: string;
  gradeLevel: GradeLevel;
  difficulty: string;
  duration: string;
  concept: string;
  goal: string;
  tools: string[];
  result: string;
  aiExplanation: string;
  steps: ExperimentStep[];
  quiz: Quiz;
  badge: string;
};

export type GradeMeta = {
  id: GradeLevel;
  label: string;
  subtitle: string;
};

export type ExperimentAnswer = {
  stepTitle: string;
  selectedOption: string;
  wasCorrect: boolean;
};

export type ExperimentId =
  | "water-state"
  | "magnet-force"
  | "light-reflection"
  | "ice-cream-freeze"
  | "compass-magnet"
  | "mirror-maze"
  | "electric-circuit"
  | "ph-reaction"
  | "density"
  | "traffic-light-circuit"
  | "cabbage-indicator"
  | "floating-egg"
  | "projectile-motion"
  | "reaction-rate"
  | "genetics"
  | "soccer-free-kick"
  | "tablet-dissolve"
  | "rabbit-genetics"
  | "science-sandbox"
  | "cooperative-challenge";

export type SimulationType =
  | "water-state"
  | "magnet-force"
  | "light-reflection"
  | "electric-circuit"
  | "ph-reaction"
  | "density"
  | "projectile-motion"
  | "reaction-rate"
  | "genetics"
  | "sandbox"
  | "cooperative";

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: string;
  hint: string;
};

export type SimulationMetric = {
  label: string;
  value: string;
};

export type SimulationResult = {
  headline: string;
  observation: string;
  formula?: string;
  metrics: SimulationMetric[];
  aiContext: string;
  simpleExplanation: string;
  funExplanation: string;
  warning?: string;
};

export type ExperimentDefinition = {
  id: ExperimentId;
  simulationType: SimulationType;
  title: string;
  subtitle: string;
  gradeLevel: GradeLevel;
  gradeLabel: string;
  difficulty: string;
  duration: string;
  concept: string;
  goal: string;
  mission: string;
  summary: string;
  tools: string[];
  badge: string;
  controlsDescription: string;
  visualHint: string;
  quiz: QuizQuestion[];
};
