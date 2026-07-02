import Link from "next/link";
import { ExperimentCard } from "@/components/experiments/ExperimentCard";
import { Header } from "@/components/layout/Header";
import { getDisplayGradeLabel } from "@/lib/experiment-display";
import { scienceExperiments } from "@/lib/experiments";
import { GradeLevel } from "@/types/experiment";

type ExperimentsPageProps = {
  searchParams?: {
    grade?: string;
  };
};

const gradeOrder: GradeLevel[] = ["elementary", "middle", "high"];

function isGradeLevel(value?: string): value is GradeLevel {
  return value === "elementary" || value === "middle" || value === "high";
}

export default function ExperimentsPage({ searchParams }: ExperimentsPageProps) {
  const selectedGrade = isGradeLevel(searchParams?.grade) ? searchParams?.grade : undefined;
  const visibleGrades = selectedGrade ? [selectedGrade] : gradeOrder;
  const specialExperiments = scienceExperiments.filter((experiment) =>
    ["science-sandbox", "cooperative-challenge"].includes(experiment.id),
  );
  const standardExperiments = scienceExperiments.filter(
    (experiment) => !["science-sandbox", "cooperative-challenge"].includes(experiment.id),
  );

  return (
    <main className="min-h-screen">
      <Header />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Experiment Catalog</p>
          <h1 className="mt-2 text-4xl font-semibold text-white">학년별 실험 선택</h1>
          <p className="mt-4 max-w-3xl text-white/68">
            원하는 학년 수준의 실험을 골라 직접 조작해 보세요. 실험 결과는 미션, 퀴즈, 리포트로 자연스럽게 이어집니다.
          </p>

          {selectedGrade ? (
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="rounded-2xl border border-slategold/20 bg-slategold/10 px-4 py-3 text-sm text-white/85">
                현재 {getDisplayGradeLabel(selectedGrade)}만 보고 있습니다.
              </div>
              <Link href="/experiments" className="text-sm font-semibold text-goldsoft hover:text-goldsoft/85">
                전체 실험 보기
              </Link>
            </div>
          ) : null}
        </div>

        {!selectedGrade ? (
          <section className="mb-12">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/60">Special Modes</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">게임형 실험 모드</h2>
              </div>
              <p className="text-sm text-white/55">{specialExperiments.length}개의 콘텐츠</p>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {specialExperiments.map((experiment) => (
                <ExperimentCard key={experiment.id} experiment={experiment} />
              ))}
            </div>
          </section>
        ) : null}

        {visibleGrades.map((grade) => {
          const experiments = standardExperiments.filter((experiment) => experiment.gradeLevel === grade);

          return (
            <section key={grade} className="mb-12">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/60">Grade Track</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">{getDisplayGradeLabel(grade)}</h2>
                </div>
                <p className="text-sm text-white/55">{experiments.length}개의 실험</p>
              </div>

              <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
                {experiments.map((experiment) => (
                  <ExperimentCard key={experiment.id} experiment={experiment} />
                ))}
              </div>
            </section>
          );
        })}
      </section>
    </main>
  );
}
