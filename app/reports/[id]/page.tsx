"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { ExperimentReportView } from "@/components/reports/ExperimentReportView";
import { getStoredReportById } from "@/lib/report-storage";
import { ExperimentReport } from "@/types/report";

export default function ReportDetailPage() {
  const params = useParams<{ id: string }>();
  const [report, setReport] = useState<ExperimentReport | null>(null);

  useEffect(() => {
    const stored = getStoredReportById(params.id);
    setReport(stored?.fullReportData ?? null);
  }, [params.id]);

  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {report ? <ExperimentReportView report={report} /> : <div className="glass-panel rounded-3xl p-8 text-center text-white/68">리포트를 찾을 수 없습니다.</div>}
      </section>
    </main>
  );
}
