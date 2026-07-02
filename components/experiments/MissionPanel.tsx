import { TiltCard } from "@/components/interactive/TiltCard";
import { MissionEvaluation } from "@/types/mission";

type MissionPanelProps = {
  missionTitle: string;
  missionDescription: string;
  targetText: string;
  rewardXp: number;
  rewardScore: number;
  rewardBadge?: string;
  currentStatus: string;
  isSuccess: boolean;
  hintText: string;
  missionIndex: number;
  totalMissions: number;
  onRetry: () => void;
  onNext: () => void;
  canGoNext: boolean;
  completedCount: number;
  evaluation: MissionEvaluation;
};

export function MissionPanel({
  missionTitle,
  missionDescription,
  targetText,
  rewardXp,
  rewardScore,
  rewardBadge,
  currentStatus,
  isSuccess,
  hintText,
  missionIndex,
  totalMissions,
  onRetry,
  onNext,
  canGoNext,
  completedCount,
  evaluation,
}: MissionPanelProps) {
  const progress = totalMissions > 0 ? Math.round((completedCount / totalMissions) * 100) : 0;

  return (
    <TiltCard>
      <section
        className={`rounded-3xl border p-6 shadow-panel ${
          isSuccess
            ? "border-slategold/45 bg-[linear-gradient(180deg,rgba(246,223,155,0.14),rgba(255,255,255,0.04))]"
            : "glass-panel border-slategold/20"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Mission Mode</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{missionTitle}</h2>
            <p className="mt-3 text-sm leading-6 text-white/72">{missionDescription}</p>
          </div>
          <div className="rounded-full border border-slategold/30 bg-slategold/10 px-3 py-1 text-xs font-semibold text-goldsoft">
            {missionIndex + 1} / {totalMissions}
          </div>
        </div>

        <div className="mt-5 grid gap-3">
          <div className="rounded-2xl border border-slategold/20 bg-black/25 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-goldsoft/70">목표 조건</p>
            <p className="mt-2 text-sm text-white/85">{targetText}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-white/55">현재 진행 상태</p>
            <p className="mt-2 text-sm font-semibold text-white">{currentStatus}</p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-white/55">보상 XP</p>
            <p className="mt-2 text-2xl font-semibold text-white">{rewardXp}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-white/55">보상 점수</p>
            <p className="mt-2 text-2xl font-semibold text-goldsoft">+{rewardScore}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-white/55">보상 배지</p>
            <p className="mt-2 text-sm font-semibold text-white">{rewardBadge ?? "미션 보너스"}</p>
          </div>
        </div>

        <div
          className={`mt-5 rounded-2xl border p-4 text-sm ${
            evaluation.success
              ? "border-slategold/35 bg-slategold/12 text-goldsoft shadow-[0_0_36px_rgba(205,163,73,0.18)]"
              : "border-amber-300/20 bg-amber-200/10 text-amber-100"
          }`}
        >
          <p className="font-semibold">{evaluation.statusText}</p>
          <p className="mt-2 leading-6">{hintText}</p>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex justify-between text-sm text-white/65">
            <span>미션 진행률</span>
            <span>{progress}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-goldsoft via-slategold to-[#8f6424] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button onClick={onRetry} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white">
            다시 도전하기
          </button>
          <button
            onClick={onNext}
            disabled={!canGoNext}
            className="gold-button rounded-2xl px-4 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40"
          >
            다음 미션
          </button>
        </div>
      </section>
    </TiltCard>
  );
}
