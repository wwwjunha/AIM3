import Link from "next/link";
import { StoredExperimentReport } from "@/types/report";

type ReportCardProps = {
  report: StoredExperimentReport;
  onDelete: (reportId: string) => void;
};

export function ReportCard({ report, onDelete }: ReportCardProps) {
  return (
    <article className="glass-panel rounded-3xl p-5 shadow-panel">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-goldsoft/70">Experiment Report</p>
          <h2 className="mt-2 text-xl font-semibold text-white">{report.experimentTitle}</h2>
          <p className="mt-2 text-sm text-white/60">{new Date(report.createdAt).toLocaleString("ko-KR")}</p>
        </div>
        <div className="rounded-2xl border border-slategold/20 bg-slategold/10 px-4 py-3 text-right">
          <p className="text-sm text-white/60">점수 / XP</p>
          <p className="mt-1 text-xl font-semibold text-goldsoft">
            {report.score} / {report.xp}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3 text-sm text-white/72">
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">배지: {report.badge ?? "기본 배지"}</span>
      </div>

      <p className="mt-4 line-clamp-3 text-sm leading-6 text-white/68">{report.summary}</p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Link href={`/reports/${report.reportId}`} className="gold-button rounded-2xl px-5 py-3 text-center text-sm font-bold">
          자세히 보기
        </Link>
        <button
          onClick={() => onDelete(report.reportId)}
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          삭제
        </button>
      </div>
    </article>
  );
}
