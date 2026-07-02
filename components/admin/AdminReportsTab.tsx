"use client";

import { useMemo, useState } from "react";
import { AdminDataTable } from "@/components/admin/AdminDataTable";
import { AdminDetailModal } from "@/components/admin/AdminDetailModal";
import { AdminReportRecord } from "@/types/admin";

type AdminReportsTabProps = {
  reports: AdminReportRecord[];
  onDelete: (reportId: string) => void;
};

export function AdminReportsTab({ reports, onDelete }: AdminReportsTabProps) {
  const [query, setQuery] = useState("");
  const [sortType, setSortType] = useState("latest");
  const [selectedReport, setSelectedReport] = useState<AdminReportRecord | null>(null);

  const visibleReports = useMemo(() => {
    const filtered = reports.filter((report) => {
      const q = query.toLowerCase();
      return report.experimentTitle.toLowerCase().includes(q) || report.studentName.toLowerCase().includes(q);
    });

    return filtered.sort((left, right) => {
      if (sortType === "score") return right.score - left.score;
      return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
    });
  }, [query, reports, sortType]);

  return (
    <>
      <AdminDataTable
        title="리포트 목록"
        description="저장된 리포트를 검토하고 필요 시 제거합니다."
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder="실험명 또는 학생명 검색"
        sortValue={sortType}
        onSortChange={setSortType}
        sortOptions={[
          { label: "날짜 최신순", value: "latest" },
          { label: "점수 높은순", value: "score" },
        ]}
        headers={["리포트 ID", "실험명", "학생명", "학년", "생성일", "점수", "XP", "배지", "보기", "삭제"]}
        rows={visibleReports.map((report) => [
          report.reportId,
          report.experimentTitle,
          report.studentName,
          report.gradeLevel,
          new Date(report.createdAt).toLocaleString("ko-KR"),
          `${report.score}점`,
          `${report.xp}`,
          report.badge ?? "-",
          <button key="view" onClick={() => setSelectedReport(report)} className="rounded-full border border-slategold/20 bg-slategold/10 px-3 py-2 text-xs font-semibold text-goldsoft">보기</button>,
          <button key="delete" onClick={() => onDelete(report.reportId)} className="rounded-full border border-rose-400/20 bg-rose-400/10 px-3 py-2 text-xs font-semibold text-rose-200">삭제</button>,
        ])}
        mobileCards={visibleReports.map((report) => (
          <button key={report.reportId} onClick={() => setSelectedReport(report)} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 text-left">
            <p className="text-lg font-semibold text-white">{report.experimentTitle}</p>
            <p className="mt-2 text-sm text-white/58">{report.studentName} · {report.score}점</p>
          </button>
        ))}
        emptyMessage="표시할 리포트가 없습니다."
      />

      <AdminDetailModal title={selectedReport?.experimentTitle ?? ""} open={Boolean(selectedReport)} onClose={() => setSelectedReport(null)}>
        {selectedReport ? (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-white/55">실험 목표</p>
              <p className="mt-3 text-sm text-white/78">{selectedReport.goal}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-white/55">획득 보상</p>
              <p className="mt-3 text-sm text-white/78">XP {selectedReport.xp} · Coin {selectedReport.coinsGained} · {selectedReport.badge ?? "기본 배지"}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-white/55">조작 변수</p>
              <div className="mt-3 space-y-2 text-sm text-white/78">
                {selectedReport.variables.map((item) => <div key={item.label}>{item.label}: {item.value}</div>)}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-white/55">핵심 개념</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedReport.keyConcepts.map((concept) => <span key={concept} className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-sm text-white/78">{concept}</span>)}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:col-span-2">
              <p className="text-sm text-white/55">관찰 결과 / AI 요약</p>
              <p className="mt-3 text-sm text-white/78">{selectedReport.observation}</p>
              <p className="mt-3 text-sm text-goldsoft/80">{selectedReport.aiSummary}</p>
              <p className="mt-3 text-sm text-white/68">퀴즈: {selectedReport.quizSummary}</p>
              <p className="mt-2 text-sm text-white/68">미션: {selectedReport.missionSummary}</p>
            </div>
          </div>
        ) : null}
      </AdminDetailModal>
    </>
  );
}
