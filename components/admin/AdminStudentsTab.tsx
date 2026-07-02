"use client";

import { useMemo, useState } from "react";
import { AdminDataTable } from "@/components/admin/AdminDataTable";
import { AdminDetailModal } from "@/components/admin/AdminDetailModal";
import { AdminStudent } from "@/types/admin";

type AdminStudentsTabProps = {
  students: AdminStudent[];
};

export function AdminStudentsTab({ students }: AdminStudentsTabProps) {
  const [query, setQuery] = useState("");
  const [gradeFilter, setGradeFilter] = useState("all");
  const [sortType, setSortType] = useState("level");
  const [selectedStudent, setSelectedStudent] = useState<AdminStudent | null>(null);

  const visibleStudents = useMemo(() => {
    const filtered = students.filter((student) => {
      const matchesQuery = student.name.toLowerCase().includes(query.toLowerCase());
      const matchesGrade = gradeFilter === "all" || student.gradeLevel === gradeFilter;
      return matchesQuery && matchesGrade;
    });

    return filtered.sort((left, right) => {
      if (sortType === "completed") return right.completedExperiments - left.completedExperiments;
      if (sortType === "recent") return new Date(right.lastActiveAt).getTime() - new Date(left.lastActiveAt).getTime();
      return right.level - left.level;
    });
  }, [gradeFilter, query, sortType, students]);

  return (
    <>
      <AdminDataTable
        title="학생 목록"
        description="검색, 학년 필터, 정렬로 학생 현황을 빠르게 점검합니다."
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder="학생 이름 검색"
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
            ],
          },
        ]}
        sortValue={sortType}
        onSortChange={setSortType}
        sortOptions={[
          { label: "레벨순", value: "level" },
          { label: "완료 실험순", value: "completed" },
          { label: "최근 활동순", value: "recent" },
        ]}
        headers={["학생", "학년", "레벨", "XP", "코인", "완료 실험", "배지", "최근 활동", "평균 점수", "상세"]}
        rows={visibleStudents.map((student) => [
          student.name,
          student.gradeLevel === "elementary" ? "초등" : student.gradeLevel === "middle" ? "중등" : "고등",
          `Lv.${student.level}`,
          `${student.xp}`,
          `${student.coins}`,
          `${student.completedExperiments}개`,
          `${student.badges.length}개`,
          new Date(student.lastActiveAt).toLocaleDateString("ko-KR"),
          `${student.averageScore}점`,
          <button key="detail" onClick={() => setSelectedStudent(student)} className="rounded-full border border-slategold/20 bg-slategold/10 px-3 py-2 text-xs font-semibold text-goldsoft">보기</button>,
        ])}
        mobileCards={visibleStudents.map((student) => (
          <button
            key={student.id}
            onClick={() => setSelectedStudent(student)}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-4 text-left"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-white">{student.name}</p>
                <p className="mt-1 text-sm text-white/58">Lv.{student.level} · {student.averageScore}점</p>
              </div>
              <span className="rounded-full border border-slategold/20 bg-slategold/10 px-3 py-2 text-xs text-goldsoft">{student.coins} Coin</span>
            </div>
          </button>
        ))}
        emptyMessage="조건에 맞는 학생이 없습니다."
      />

      <AdminDetailModal title={selectedStudent?.name ?? ""} open={Boolean(selectedStudent)} onClose={() => setSelectedStudent(null)}>
        {selectedStudent ? (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-white/55">기본 정보</p>
              <div className="mt-3 space-y-2 text-sm text-white/78">
                <div>학년: {selectedStudent.gradeLevel}</div>
                <div>레벨: {selectedStudent.level}</div>
                <div>XP: {selectedStudent.xp}</div>
                <div>코인: {selectedStudent.coins}</div>
                <div>AI 코치 사용: {selectedStudent.aiCoachUsageCount}회</div>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-white/55">어려워하는 개념</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedStudent.difficultConcepts.map((concept) => (
                  <span key={concept} className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-sm text-white/78">{concept}</span>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-white/55">완료 실험</p>
              <div className="mt-3 space-y-2 text-sm text-white/78">
                {selectedStudent.completedExperimentTitles.map((title) => <div key={title}>{title}</div>)}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-white/55">획득 배지 / 구매 이력</p>
              <div className="mt-3 space-y-3 text-sm text-white/78">
                <div>배지: {selectedStudent.badges.join(", ") || "없음"}</div>
                <div>구매: {selectedStudent.purchaseHistory.join(", ") || "없음"}</div>
              </div>
            </div>
          </div>
        ) : null}
      </AdminDetailModal>
    </>
  );
}
