import { scienceMissions } from "@/lib/missions";
import { Mission, MissionCheckState, MissionEvaluation } from "@/types/mission";
import { ExperimentId } from "@/types/experiment";

export function getMissionsByExperiment(experimentId: ExperimentId) {
  return scienceMissions.filter((mission) => mission.experimentId === experimentId);
}

export function evaluateMission(
  mission: Mission,
  state: MissionCheckState,
  result: unknown,
  isCompleted: boolean,
): MissionEvaluation {
  const success = mission.checkMission(state, result);

  if (isCompleted) {
    return {
      success: true,
      statusText: "미션 완료",
      hintText: mission.badge ? `획득 배지: ${mission.badge}` : "이미 보상을 획득한 미션입니다.",
    };
  }

  if (success) {
    return {
      success: true,
      statusText: "성공",
      hintText: mission.badge ? `보너스 배지 ${mission.badge} 획득 가능` : "보상을 받을 수 있는 상태입니다.",
    };
  }

  return {
    success: false,
    statusText: state.hasRun ? "미달성" : "도전 전",
    hintText: mission.hint ?? "조건을 다시 조절한 뒤 실험을 실행해 보세요.",
  };
}
