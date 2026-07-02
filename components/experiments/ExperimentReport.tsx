"use client";

import { useEffect, useMemo, useState } from "react";
import { ExperimentReportView } from "@/components/reports/ExperimentReportView";
import { claimStandardExperimentReward } from "@/lib/player-progress";
import { generateExperimentReport } from "@/lib/report-generator";
import { saveReport } from "@/lib/report-storage";
import { ExperimentDefinition, SimulationResult } from "@/types/experiment";
import { RewardSummary } from "@/types/player";
import { MissionResult, QuizResult } from "@/types/report";

type ExperimentReportProps = {
  experiment: ExperimentDefinition;
  result: SimulationResult;
  selectedValues: Array<{ label: string; value: string }>;
  score: number;
  xp: number;
  badge: string;
  missionResults: MissionResult[];
  quizResults: QuizResult[];
  onRetry: () => void;
};

export function ExperimentReport({
  experiment,
  result,
  selectedValues,
  score,
  xp,
  badge,
  missionResults,
  quizResults,
  onRetry,
}: ExperimentReportProps) {
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [rewardSummary, setRewardSummary] = useState<RewardSummary | null>(null);

  const report = useMemo(
    () =>
      generateExperimentReport({
        experimentId: experiment.id,
        experimentTitle: experiment.title,
        gradeLevel: experiment.gradeLabel,
        goal: experiment.goal,
        state: Object.fromEntries(selectedValues.map((item) => [item.label, item.value])),
        result: result as Record<string, unknown>,
        missionResults,
        quizResults,
        score,
        xp,
        badge,
      }),
    [badge, experiment, missionResults, quizResults, result, score, selectedValues, xp],
  );

  useEffect(() => {
    const missionSuccess = missionResults.some((mission) => mission.completed);
    const allQuizCorrect = quizResults.length > 0 && quizResults.every((quiz) => quiz.wasCorrect);
    const reward = claimStandardExperimentReward({
      rewardId: report.reportId,
      experimentId: experiment.id,
      experimentTitle: experiment.title,
      badge,
      missionSuccess,
      allQuizCorrect,
    });

    if (!reward.alreadyClaimed && reward.reward) {
      setRewardSummary(reward.reward);
    }
  }, [badge, experiment.id, experiment.title, missionResults, quizResults, report.reportId]);

  const handleSave = () => {
    const success = saveReport(report);
    setSaveMessage(success ? "나의 실험 기록에 저장되었습니다." : "저장에 실패했습니다.");
  };

  return (
    <div className="space-y-6">
      {rewardSummary ? (
        <section className="glass-panel rounded-[2rem] border border-slategold/25 p-6 shadow-halo sm:p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Reward Result</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">실험 보상 획득</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
              <p className="text-sm text-white/60">획득 XP</p>
              <p className="mt-2 text-3xl font-semibold text-goldsoft">+{rewardSummary.xpGained}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
              <p className="text-sm text-white/60">획득 코인</p>
              <p className="mt-2 text-3xl font-semibold text-white">+{rewardSummary.coinsGained}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
              <p className="text-sm text-white/60">레벨 변화</p>
              <p className="mt-2 text-2xl font-semibold text-white">
                Lv.{rewardSummary.previousLevel} → Lv.{rewardSummary.newLevel}
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
              <p className="text-sm text-white/60">첫 완료 보너스</p>
              <p className="mt-2 text-xl font-semibold text-goldsoft">
                {rewardSummary.firstClearBonus ? "적용됨" : "없음"}
              </p>
            </div>
          </div>

          {rewardSummary.badgesUnlocked.length ? (
            <div className="mt-5 rounded-3xl border border-slategold/20 bg-slategold/10 p-5 text-white/85">
              새 배지: {rewardSummary.badgesUnlocked.join(", ")}
            </div>
          ) : null}
        </section>
      ) : null}

      <ExperimentReportView
        report={report}
        onRetry={onRetry}
        saveButton={
          <div className="space-y-3">
            <button onClick={handleSave} className="gold-button w-full rounded-2xl px-5 py-4 text-base font-bold">
              나의 실험 기록에 저장
            </button>
            {saveMessage ? (
              <div className="rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/80">{saveMessage}</div>
            ) : null}
          </div>
        }
      />
    </div>
  );
}
