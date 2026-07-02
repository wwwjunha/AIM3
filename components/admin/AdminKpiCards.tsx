"use client";

import { AdminKpiSummary } from "@/types/admin";
import { AdminStatCard } from "@/components/admin/AdminStatCard";

type AdminKpiCardsProps = {
  summary: AdminKpiSummary;
};

export function AdminKpiCards({ summary }: AdminKpiCardsProps) {
  const cards = [
    { label: "총 학생 수", value: `${summary.totalStudents}명` },
    { label: "총 실험 완료 수", value: `${summary.totalExperimentCompletions}회` },
    { label: "저장 리포트", value: `${summary.totalReports}개` },
    { label: "실험 노트", value: `${summary.totalNotes}개` },
    { label: "평균 점수", value: `${summary.averageScore}점` },
    { label: "평균 XP", value: `${summary.averageXp} XP` },
    { label: "총 지급 코인", value: `${summary.totalCoinsIssued.toLocaleString()} Coin` },
    { label: "총 구매 아이템", value: `${summary.totalShopPurchases}개` },
    { label: "가장 인기 있는 실험", value: summary.mostPopularExperiment, hint: "최근 사용량 기준" },
    { label: "가장 어려워하는 개념", value: summary.hardestConcept, hint: "리포트/노트 기준" },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {cards.map((card) => (
        <AdminStatCard key={card.label} label={card.label} value={card.value} hint={card.hint} />
      ))}
    </div>
  );
}
