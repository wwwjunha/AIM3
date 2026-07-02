import { ExperimentStep } from "@/types/experiment";

type ExperimentStepPanelProps = {
  step: ExperimentStep;
  stepNumber: number;
  totalSteps: number;
  selectedOption: string | null;
  onSelectOption: (option: string) => void;
};

export function ExperimentStepPanel({
  step,
  stepNumber,
  totalSteps,
  selectedOption,
  onSelectOption,
}: ExperimentStepPanelProps) {
  return (
    <section className="glass-panel rounded-3xl p-6 shadow-panel">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Experiment Step</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            {stepNumber}. {step.title}
          </h3>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1 text-sm text-white/60">
          {stepNumber}/{totalSteps}
        </span>
      </div>

      <p className="rounded-2xl border border-white/10 bg-black/25 p-4 text-base leading-7 text-white/78">{step.instruction}</p>

      <div className="mt-5 grid gap-3">
        {step.options.map((option) => {
          const isSelected = selectedOption === option;

          return (
            <button
              key={option}
              onClick={() => onSelectOption(option)}
              className={`rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? "border-slategold bg-slategold/10 text-goldsoft"
                  : "border-white/10 bg-white/5 text-white/85 hover:border-slategold/30 hover:bg-white/10"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </section>
  );
}
