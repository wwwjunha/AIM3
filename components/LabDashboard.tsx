import { Experiment, ExperimentAnswer } from "@/types/experiment";
import { ProgressBar } from "@/components/ProgressBar";
import { ExperimentStepPanel } from "@/components/ExperimentStepPanel";
import { ToolPanel } from "@/components/ToolPanel";
import { ResultPanel } from "@/components/ResultPanel";
import { AITutorBox } from "@/components/AITutorBox";
import { GamificationPanel } from "@/components/GamificationPanel";

type LabDashboardProps = {
  experiment: Experiment;
  currentStepIndex: number;
  selectedOption: string | null;
  answers: ExperimentAnswer[];
  score: number;
  xp: number;
  level: number;
  streak: number;
  onSelectOption: (option: string) => void;
  onNextStep: () => void;
  onFinish: () => void;
  onQuizReward: (earnedXp: number) => void;
};

export function LabDashboard({
  experiment,
  currentStepIndex,
  selectedOption,
  answers,
  score,
  xp,
  level,
  streak,
  onSelectOption,
  onNextStep,
  onFinish,
  onQuizReward,
}: LabDashboardProps) {
  const currentStep = experiment.steps[currentStepIndex];
  const latestAnswer = answers[currentStepIndex];
  const progress = Math.round(((currentStepIndex + (latestAnswer ? 1 : 0)) / experiment.steps.length) * 100);
  const isLastStep = currentStepIndex === experiment.steps.length - 1;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Virtual Lab</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{experiment.title}</h2>
          <p className="mt-3 max-w-3xl text-white/70">실험 목표: {experiment.goal}</p>
        </div>
        <div className="w-full max-w-sm">
          <ProgressBar value={progress} label="미션 완료도" />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <ExperimentStepPanel
            step={currentStep}
            stepNumber={currentStepIndex + 1}
            totalSteps={experiment.steps.length}
            selectedOption={selectedOption}
            onSelectOption={onSelectOption}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <ToolPanel tools={experiment.tools} />
            <ResultPanel
              observation={latestAnswer ? currentStep.observation : undefined}
              explanation={latestAnswer ? currentStep.explanation : undefined}
              isCorrect={latestAnswer ? latestAnswer.wasCorrect : null}
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {!isLastStep ? (
              <button
                onClick={onNextStep}
                disabled={!latestAnswer}
                className="gold-button rounded-2xl px-5 py-4 text-base font-bold disabled:cursor-not-allowed disabled:opacity-40"
              >
                다음 단계로 이동
              </button>
            ) : (
              <button
                onClick={onFinish}
                disabled={!latestAnswer}
                className="gold-button rounded-2xl px-5 py-4 text-base font-bold disabled:cursor-not-allowed disabled:opacity-40"
              >
                리포트 생성하기
              </button>
            )}
            <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/70">
              학생이 클릭하거나 선택한 결과가 바로 반영되며, AI 튜터가 옆에서 설명해 줍니다.
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <GamificationPanel score={score} xp={xp} level={level} streak={streak} progress={progress} />
          <AITutorBox experiment={experiment} onQuizReward={onQuizReward} />
        </div>
      </div>
    </section>
  );
}
