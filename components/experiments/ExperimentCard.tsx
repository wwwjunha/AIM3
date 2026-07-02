import Link from "next/link";
import { TiltCard } from "@/components/interactive/TiltCard";
import { getDisplayExperiment } from "@/lib/experiment-display";
import { ExperimentDefinition } from "@/types/experiment";

type ExperimentCardProps = {
  experiment: ExperimentDefinition;
};

export function ExperimentCard({ experiment }: ExperimentCardProps) {
  const display = getDisplayExperiment(experiment);

  return (
    <TiltCard>
      <article className="glass-panel rounded-3xl p-5 shadow-panel transition hover:-translate-y-1 hover:border-slategold/35">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-goldsoft/70">{display.gradeLabel}</p>
            <h3 className="mt-2 text-xl font-semibold text-white">{display.title}</h3>
          </div>
          <span className="rounded-full border border-slategold/35 bg-slategold/10 px-3 py-1 text-xs font-semibold text-goldsoft">
            {display.difficulty}
          </span>
        </div>

        <div className="grid gap-3 text-sm text-white/70">
          <div className="rounded-2xl border border-white/10 bg-black/25 p-3">예상 소요 시간: {display.duration}</div>
          <div className="rounded-2xl border border-white/10 bg-black/25 p-3">학습 개념: {display.concept}</div>
          <div className="rounded-2xl border border-white/10 bg-black/25 p-3">실험 목표: {display.goal}</div>
        </div>

        <div className="mt-5 rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/78">
          {display.summary}
        </div>

        <Link
          href={`/experiments/${experiment.id}`}
          className="gold-button mt-5 block w-full rounded-2xl px-4 py-3 text-center text-sm font-bold transition hover:-translate-y-0.5"
        >
          실험 시작
        </Link>
      </article>
    </TiltCard>
  );
}
