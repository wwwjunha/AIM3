export type ExplanationLevel = "elementary" | "middle" | "high";

export type CoachQuestionType =
  | "explain-result"
  | "simple-explanation"
  | "deep-explanation"
  | "mission-hint"
  | "quiz-hint"
  | "suggest-next"
  | "summarize"
  | "free-question";

export interface CoachRequest {
  experimentId: string;
  experimentTitle: string;
  currentState: Record<string, unknown>;
  result: Record<string, unknown>;
  questionType: CoachQuestionType;
  level: ExplanationLevel;
  userQuestion?: string;
}

export interface CoachResponse {
  message: string;
  suggestedActions: string[];
  relatedConcepts: string[];
}
