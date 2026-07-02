import { Experiment, ExperimentAnswer } from "@/types/experiment";
import { BadgeCard } from "@/components/BadgeCard";

type ReportPageProps = {
  experiment: Experiment;
  answers: ExperimentAnswer[];
  score: number;
  xp: number;
  onRetry: () => void;
  onBackToCatalog: () => void;
};

export function ReportPage({
  experiment,
  answers,
  score,
  xp,
  onRetry,
  onBackToCatalog,
}: ReportPageProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-[2rem] p-6 shadow-halo sm:p-8">
        <div className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Experiment Report</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">{experiment.title}</h2>
            <p className="mt-3 max-w-3xl text-white/70">실험 목표: {experiment.goal}</p>
          </div>
          <div className="rounded-3xl border border-slategold/25 bg-slategold/10 px-5 py-4 text-right">
            <p className="text-sm text-white/65">획득 점수 / XP</p>
            <p className="mt-1 text-3xl font-semibold text-goldsoft">
              {score} / {xp}
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.72fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
              <h3 className="text-lg font-semibold text-white">내가 선택한 실험 과정</h3>
              <div className="mt-4 space-y-3">
                {answers.map((answer) => (
                  <div key={answer.stepTitle} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="font-medium text-white">{answer.stepTitle}</p>
                    <p className="mt-2 text-sm text-white/70">선택: {answer.selectedOption}</p>
                    <p className={`mt-2 text-sm ${answer.wasCorrect ? "text-emerald-300" : "text-amber-200"}`}>
                      {answer.wasCorrect ? "핵심 선택을 잘 골랐어요." : "한 번 더 복습하면 더 좋아요."}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
              <h3 className="text-lg font-semibold text-white">관찰 결과</h3>
              <p className="mt-3 text-white/75">{experiment.result}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
              <h3 className="text-lg font-semibold text-white">과학 개념 요약</h3>
              <p className="mt-3 text-white/75">{experiment.aiExplanation}</p>
            </div>
          </div>

          <div className="space-y-6">
            <BadgeCard title={experiment.badge} subtitle="실험 성공 배지를 획득했습니다." />
            <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
              <h3 className="text-lg font-semibold text-white">리포트 메모</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/75">
                <li>실험 난이도: {experiment.difficulty}</li>
                <li>예상 소요 시간: {experiment.duration}</li>
                <li>학습 개념: {experiment.concept}</li>
                <li>다음 추천: 같은 학년의 다른 실험 2개 도전</li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <button onClick={onRetry} className="gold-button rounded-2xl px-5 py-4 text-base font-bold">
                다시 실험하기
              </button>
              <button
                onClick={onBackToCatalog}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-base font-semibold text-white transition hover:bg-white/10"
              >
                다른 실험 선택하기
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
