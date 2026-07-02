import { ExperimentDefinition, ExperimentId, GradeLevel } from "@/types/experiment";

type ExperimentDisplayMeta = {
  title?: string;
  difficulty?: string;
  duration?: string;
  concept?: string;
  goal?: string;
  summary?: string;
  gradeLabelOverride?: string;
};

const gradeLabels: Record<GradeLevel, string> = {
  elementary: "초등 실험실",
  middle: "중등 실험실",
  high: "고등 실험실",
};

const experimentDisplayMap: Partial<Record<ExperimentId, ExperimentDisplayMeta>> = {
  "science-sandbox": {
    gradeLabelOverride: "공통 실험실",
  },
  "cooperative-challenge": {
    gradeLabelOverride: "공통 실험실",
  },
};

export function getDisplayGradeLabel(gradeLevel: GradeLevel) {
  return gradeLabels[gradeLevel];
}

export function getDisplayExperiment(experiment: ExperimentDefinition) {
  const meta = experimentDisplayMap[experiment.id];

  return {
    title: meta?.title ?? experiment.title,
    difficulty: meta?.difficulty ?? experiment.difficulty,
    duration: meta?.duration ?? experiment.duration,
    concept: meta?.concept ?? experiment.concept,
    goal: meta?.goal ?? experiment.goal,
    summary: meta?.summary ?? experiment.summary,
    gradeLabel: meta?.gradeLabelOverride ?? getDisplayGradeLabel(experiment.gradeLevel),
  };
}

export function getDisplayExperimentById(id: ExperimentId) {
  return experimentDisplayMap[id];
}
