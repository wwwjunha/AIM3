import { TiltCard } from "@/components/interactive/TiltCard";
import { getExperimentTheory } from "@/lib/experiment-theory";
import { ExperimentDefinition, SimulationResult } from "@/types/experiment";

type ResultPanelProps = {
  experiment: ExperimentDefinition;
  result: SimulationResult;
  hasObserved: boolean;
};

export function ResultPanel({ experiment, result, hasObserved }: ResultPanelProps) {
  const theory = getExperimentTheory(experiment.id, experiment.title);

  return (
    <TiltCard>
      <section className="glass-panel rounded-3xl p-6 shadow-panel">
        <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Result Panel</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">실험 결과</h2>

        <div className="mt-5 rounded-3xl border border-white/10 bg-black/25 p-5">
          <div className="inline-flex rounded-full border border-slategold/25 bg-slategold/10 px-3 py-1 text-xs font-semibold text-goldsoft">
            {result.headline}
          </div>
          <p className="mt-4 text-white/78">{hasObserved ? result.observation : "관찰하기 버튼을 누르면 실험 관찰 결과가 자세히 표시됩니다."}</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {result.metrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-white/55">{metric.label}</p>
                <p className="mt-2 text-lg font-semibold text-white">{metric.value}</p>
              </div>
            ))}
          </div>

          {result.formula ? (
            <div className="mt-5 rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/78">
              계산식: {result.formula}
            </div>
          ) : null}

          {result.warning ? (
            <div className="mt-4 rounded-2xl border border-amber-400/20 bg-amber-300/10 p-4 text-sm text-amber-100">
              {result.warning}
            </div>
          ) : null}

          <div className="mt-5 rounded-3xl border border-sky-200/10 bg-sky-200/5 p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-lg font-semibold text-white">실험 이론 해설</h3>
              <span className="rounded-full border border-sky-200/15 bg-white/5 px-3 py-1 text-xs font-semibold text-sky-100/80">
                {hasObserved ? "결과와 함께 해석" : "결과 예습"}
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-white/75">
              {hasObserved
                ? theory.summary
                : "실험을 관찰한 뒤 아래 이론과 연결해 보면 왜 이런 변화가 나타났는지 더 분명하게 이해할 수 있습니다."}
            </p>
            <div className="mt-4 space-y-3">
              {theory.sections.map((section) => (
                <div key={section.title} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-sm font-semibold text-goldsoft">{section.title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/78">{section.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </TiltCard>
  );
}
