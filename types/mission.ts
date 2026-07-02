import { ExperimentId } from "@/types/experiment";

export type MissionCheckState = {
  hasRun: boolean;
  hasObserved: boolean;
  values: unknown;
  previousRunResult?: unknown;
};

export interface Mission {
  id: string;
  experimentId: ExperimentId;
  title: string;
  description: string;
  targetText: string;
  rewardXp: number;
  rewardScore: number;
  badge?: string;
  hint?: string;
  checkMission: (state: MissionCheckState, result: unknown) => boolean;
}

export type MissionEvaluation = {
  success: boolean;
  statusText: string;
  hintText: string;
};
