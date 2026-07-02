import { Experiment } from "@/types/experiment";

type ExperimentCardProps = {
  experiment: Experiment;
  onStart: (experiment: Experiment) => void;
};

export function ExperimentCard({ experiment, onStart }: ExperimentCardProps) {
  return (
    <article className="glass-panel rounded-3xl p-5 shadow-panel transition hover:-translate-y-1 hover:border-slategold/35">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-goldsoft/70">{experiment.gradeLevel}</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{experiment.title}</h3>
        </div>
        <span className="rounded-full border border-slategold/35 bg-slategold/10 px-3 py-1 text-xs font-semibold text-goldsoft">
          {experiment.difficulty}
        </span>
      </div>

      <div className="grid gap-3 text-sm text-white/70">
        <div className="rounded-2xl border border-white/10 bg-black/25 p-3">예상 소요 시간: {experiment.duration}</div>
        <div className="rounded-2xl border border-white/10 bg-black/25 p-3">학습 개념: {experiment.concept}</div>
        <div className="rounded-2xl border border-white/10 bg-black/25 p-3">목표: {experiment.goal}</div>
      </div>

      <button
        onClick={() => onStart(experiment)}
        className="gold-button mt-5 w-full rounded-2xl px-4 py-3 text-sm font-bold transition hover:-translate-y-0.5"
      >
        실험 시작
      </button>
    </article>
  );
}
