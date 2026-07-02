import { StoredExperimentReport } from "@/types/report";

export type LearningSnapshot = {
  completedExperiments: number;
  totalXp: number;
  earnedBadges: number;
  latestExperiment: string;
  nextRecommendedExperiment: string;
  streak: number;
  isEmpty: boolean;
};

export function getLearningSnapshot(reports: StoredExperimentReport[]): LearningSnapshot {
  if (!reports.length) {
    return {
      completedExperiments: 0,
      totalXp: 0,
      earnedBadges: 0,
      latestExperiment: "",
      nextRecommendedExperiment: "물의 상태 변화 실험",
      streak: 0,
      isEmpty: true,
    };
  }

  const totalXp = reports.reduce((sum, report) => sum + report.xp, 0);
  const badges = new Set(reports.map((report) => report.badge).filter(Boolean));
  const latestExperiment = reports[0]?.experimentTitle ?? "";

  return {
    completedExperiments: reports.length,
    totalXp,
    earnedBadges: badges.size,
    latestExperiment,
    nextRecommendedExperiment: reports[0]?.fullReportData.nextRecommendedExperiments?.[0] ?? "밀도 측정 실험",
    streak: Math.min(7, Math.max(1, reports.length)),
    isEmpty: false,
  };
}
