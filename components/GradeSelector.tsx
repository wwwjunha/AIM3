import { GradeMeta, GradeLevel } from "@/types/experiment";

type GradeSelectorProps = {
  grades: GradeMeta[];
  selectedGrade: GradeLevel;
  onSelect: (grade: GradeLevel) => void;
};

export function GradeSelector({ grades, selectedGrade, onSelect }: GradeSelectorProps) {
  return (
    <section id="grade-labs" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Grade Labs</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">학년별 실험 선택</h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-white/60">난이도에 맞는 실험실을 선택하면 그에 맞는 실험 카드가 아래에 바로 나타납니다.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {grades.map((grade) => {
          const isActive = grade.id === selectedGrade;

          return (
            <button
              key={grade.id}
              onClick={() => onSelect(grade.id)}
              className={`glass-panel rounded-3xl p-5 text-left transition ${
                isActive
                  ? "border-slategold bg-slategold/10 shadow-halo"
                  : "border-white/10 hover:-translate-y-1 hover:border-slategold/30"
              }`}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slategold/30 bg-black/35 text-goldsoft">
                {grade.id === "elementary" ? "01" : grade.id === "middle" ? "02" : "03"}
              </div>
              <h3 className="text-xl font-semibold text-white">{grade.label}</h3>
              <p className="mt-2 text-sm text-white/65">{grade.subtitle}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
