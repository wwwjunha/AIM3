"use client";

import { useMemo, useState } from "react";
import { AdminDataTable } from "@/components/admin/AdminDataTable";
import { AdminDetailModal } from "@/components/admin/AdminDetailModal";
import { AdminExperimentAnalytics } from "@/types/admin";
import { AdminProgressBar } from "@/components/admin/AdminProgressBar";

type AdminExperimentsTabProps = {
  experiments: AdminExperimentAnalytics[];
};

export function AdminExperimentsTab({ experiments }: AdminExperimentsTabProps) {
  const [query, setQuery] = useState("");
  const [gradeFilter, setGradeFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedExperiment, setSelectedExperiment] = useState<AdminExperimentAnalytics | null>(null);

  const visibleExperiments = useMemo(
    () =>
      experiments.filter((experiment) => {
        const matchesQuery = experiment.title.toLowerCase().includes(query.toLowerCase());
        const matchesGrade = gradeFilter === "all" || experiment.gradeLevel === gradeFilter;
        const matchesType = typeFilter === "all" || experiment.type === typeFilter;
        const matchesStatus = statusFilter === "all" || experiment.status === statusFilter;
        return matchesQuery && matchesGrade && matchesType && matchesStatus;
      }),
    [experiments, gradeFilter, query, statusFilter, typeFilter],
  );

  return (
    <>
      <AdminDataTable
        title="실험 콘텐츠 목록"
        description="일반 실험, 게임형 실험, 샌드박스, 협동 실험을 한 번에 관리합니다."
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder="실험명 검색"
        filters={[
          {
            key: "grade",
            label: "학년",
            value: gradeFilter,
            onChange: setGradeFilter,
            options: [
              { label: "전체", value: "all" },
              { label: "초등", value: "elementary" },
              { label: "중등", value: "middle" },
              { label: "고등", value: "high" },
              { label: "공통", value: "all" },
            ],
          },
          {
            key: "type",
            label: "유형",
            value: typeFilter,
            onChange: setTypeFilter,
            options: [
              { label: "전체", value: "all" },
              { label: "일반 실험", value: "normal" },
              { label: "게임 실험", value: "game" },
              { label: "샌드박스", value: "sandbox" },
              { label: "협동 실험", value: "cooperative" },
            ],
          },
          {
            key: "status",
            label: "상태",
            value: statusFilter,
            onChange: setStatusFilter,
            options: [
              { label: "전체", value: "all" },
              { label: "공개", value: "public" },
              { label: "준비 중", value: "draft" },
              { label: "점검 중", value: "maintenance" },
            ],
          },
        ]}
        headers={["실험명", "유형", "대상 학년", "난이도", "개념", "예상 시간", "완료 수", "평균 점수", "정답률", "상태", "보기"]}
        rows={visibleExperiments.map((experiment) => [
          experiment.title,
          experiment.type,
          experiment.gradeLevel,
          experiment.difficulty,
          experiment.concept,
          experiment.duration,
          `${experiment.completedCount}회`,
          `${experiment.averageScore}점`,
          `${experiment.quizAccuracy}%`,
          <select key="status" defaultValue={experiment.status} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white">
            <option value="public">공개</option>
            <option value="draft">준비 중</option>
            <option value="maintenance">점검 중</option>
          </select>,
          <button key="detail" onClick={() => setSelectedExperiment(experiment)} className="rounded-full border border-slategold/20 bg-slategold/10 px-3 py-2 text-xs font-semibold text-goldsoft">보기</button>,
        ])}
        mobileCards={visibleExperiments.map((experiment) => (
          <button key={experiment.id} onClick={() => setSelectedExperiment(experiment)} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 text-left">
            <p className="text-lg font-semibold text-white">{experiment.title}</p>
            <p className="mt-2 text-sm text-white/58">{experiment.type} · {experiment.gradeLevel} · {experiment.duration}</p>
          </button>
        ))}
        emptyMessage="조건에 맞는 실험이 없습니다."
      />

      <AdminDetailModal title={selectedExperiment?.title ?? ""} open={Boolean(selectedExperiment)} onClose={() => setSelectedExperiment(null)}>
        {selectedExperiment ? (
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/76">유형: {selectedExperiment.type}</div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/76">난이도: {selectedExperiment.difficulty}</div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/76">상태: {selectedExperiment.status}</div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <p className="mb-4 text-sm text-white/55">정답률</p>
              <AdminProgressBar value={selectedExperiment.quizAccuracy} />
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/76">
              학습 개념: {selectedExperiment.concept}
            </div>
          </div>
        ) : null}
      </AdminDetailModal>
    </>
  );
}
