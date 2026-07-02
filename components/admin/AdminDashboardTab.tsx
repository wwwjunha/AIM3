"use client";

import { AdminExperimentAnalytics, AdminKpiSummary, AdminNoteRecord, AdminReportRecord, AdminStudent } from "@/types/admin";
import { AdminKpiCards } from "@/components/admin/AdminKpiCards";
import { AdminProgressBar } from "@/components/admin/AdminProgressBar";
import { AdminStatCard } from "@/components/admin/AdminStatCard";

type AdminDashboardTabProps = {
  summary: AdminKpiSummary;
  students: AdminStudent[];
  experiments: AdminExperimentAnalytics[];
  reports: AdminReportRecord[];
  notes: AdminNoteRecord[];
};

export function AdminDashboardTab({ summary, students, experiments, reports, notes }: AdminDashboardTabProps) {
  const gradeStats = [
    { label: "초등", count: students.filter((student) => student.gradeLevel === "elementary").length },
    { label: "중등", count: students.filter((student) => student.gradeLevel === "middle").length },
    { label: "고등", count: students.filter((student) => student.gradeLevel === "high").length },
  ];

  const recentActivity = [
    ...reports.slice(0, 3).map((report) => `${report.studentName} - ${report.experimentTitle} 리포트 저장`),
    ...notes.slice(0, 2).map((note) => `${note.studentName} - ${note.experimentTitle} 노트 작성`),
  ].slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slategold/15 bg-slategold/10 p-4 text-sm text-white/84">
        관리자 모드 안내 배너가 활성화되어 있습니다. 인증 로직은 추후 `Clerk`, `Supabase Auth`, `NextAuth` 등으로 교체할 수 있도록 분리해 두었습니다.
      </div>

      <AdminKpiCards summary={summary} />

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5">
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Experiment Usage</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">실험별 완료율</h3>
          <div className="mt-5 space-y-4">
            {experiments
              .slice()
              .sort((left, right) => right.completedCount - left.completedCount)
              .slice(0, 6)
              .map((experiment) => (
                <div key={experiment.id}>
                  <div className="mb-2 flex justify-between text-sm text-white/72">
                    <span>{experiment.title}</span>
                    <span>{experiment.completedCount}회</span>
                  </div>
                  <AdminProgressBar value={Math.min(100, experiment.completedCount)} />
                </div>
              ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5">
            <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Grade Mix</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">학년별 참여도</h3>
            <div className="mt-5 grid gap-4">
              {gradeStats.map((item) => (
                <AdminStatCard key={item.label} label={item.label} value={`${item.count}명`} />
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5">
            <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Quiz Accuracy</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">퀴즈 정답률</h3>
            <div className="mt-5 space-y-4">
              {experiments.slice(0, 4).map((experiment) => (
                <AdminProgressBar key={experiment.id} label={experiment.title} value={experiment.quizAccuracy} tone="blue" />
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5">
        <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Recent Activity</p>
        <h3 className="mt-2 text-2xl font-semibold text-white">최근 활동</h3>
        <div className="mt-5 grid gap-3">
          {recentActivity.length ? (
            recentActivity.map((activity) => (
              <div key={activity} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm text-white/78">
                {activity}
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-white/12 bg-black/20 px-4 py-8 text-center text-white/58">
              최근 활동이 없습니다.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
