import { getDisplayExperiment } from "@/lib/experiment-display";
import { ExperimentDefinition } from "@/types/experiment";

const recommendationReasons: Record<string, string> = {
  "water-state": "온도를 바꾸면 결과가 바로 보여서 처음 시작하기 좋습니다.",
  "electric-circuit": "전압과 저항을 조절하며 전류 변화를 쉽게 비교할 수 있습니다.",
  "projectile-motion": "각도와 속도를 바꾸며 결과 차이를 분석하는 재미가 큽니다.",
  density: "밀도를 계산하고 뜨는지 가라앉는지 바로 확인할 수 있습니다.",
};

export function getTodayRecommendedExperiment(experiments: ExperimentDefinition[]) {
  const todayIndex = new Date().getDate() % 4;
  const recommendedIds = ["water-state", "electric-circuit", "projectile-motion", "density"] as const;
  const selectedId = recommendedIds[todayIndex];
  const experiment =
    experiments.find((item) => item.id === selectedId) ??
    experiments.find((item) => item.id === "water-state") ??
    experiments[0];

  const display = getDisplayExperiment(experiment);

  return {
    experiment,
    display,
    reason: recommendationReasons[experiment.id] ?? "지금 바로 시작하기 좋은 대표 실험입니다.",
    label: "오늘의 추천 실험",
  };
}
