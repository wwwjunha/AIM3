"use client";

import { useEffect, useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { ReportCard } from "@/components/reports/ReportCard";
import { clearStoredReports, deleteStoredReport, getStoredReports } from "@/lib/report-storage";
import { StoredExperimentReport } from "@/types/report";

type SortType = "latest" | "score";

export default function ReportsPage() {
  const [reports, setReports] = useState<StoredExperimentReport[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortType, setSortType] = useState<SortType>("latest");

  useEffect(() => {
    setReports(getStoredReports());
  }, []);

  const experimentOptions = useMemo(
    () => ["all", ...Array.from(new Set(reports.map((report) => report.experimentTitle)))],
    [reports],
  );

  const visibleReports = useMemo(() => {
    const filtered = reports.filter((report) => {
      const matchesQuery = report.experimentTitle.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === "all" || report.experimentTitle === filter;
      return matchesQuery && matchesFilter;
    });

    return filtered.sort((a, b) => {
      if (sortType === "score") {
        return b.score - a.score;
      }

      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [filter, query, reports, sortType]);

  const handleDelete = (reportId: string) => {
    deleteStoredReport(reportId);
    setReports(getStoredReports());
  };

  const handleClear = () => {
    clearStoredReports();
    setReports([]);
  };

  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">My Reports</p>
            <h1 className="mt-2 text-4xl font-semibold text-white">나의 실험 기록</h1>
            <p className="mt-4 max-w-3xl text-white/68">저장한 실험 리포트를 다시 보고, 학습 결과를 비교할 수 있습니다.</p>
          </div>
          <button onClick={handleClear} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            전체 삭제
          </button>
        </div>

        <div className="glass-panel mb-6 rounded-3xl p-5 shadow-panel">
          <div className="grid gap-3 md:grid-cols-3">
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="실험명 검색" className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35" />
            <select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white">
              {experimentOptions.map((option) => (
                <option key={option} value={option}>{option === "all" ? "전체 실험" : option}</option>
              ))}
            </select>
            <select value={sortType} onChange={(event) => setSortType(event.target.value as SortType)} className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white">
              <option value="latest">날짜 최신순</option>
              <option value="score">점수 높은순</option>
            </select>
          </div>
        </div>

        <div className="grid gap-5">
          {visibleReports.length ? visibleReports.map((report) => <ReportCard key={report.reportId} report={report} onDelete={handleDelete} />) : <div className="glass-panel rounded-3xl p-8 text-center text-white/68">저장된 실험 리포트가 없습니다.</div>}
        </div>
      </section>
    </main>
  );
}
