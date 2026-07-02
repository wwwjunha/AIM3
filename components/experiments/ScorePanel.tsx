import { TiltCard } from "@/components/interactive/TiltCard";

type ScorePanelProps = {
  score: number;
  xp: number;
  badge: string;
  quizCorrect: number;
  progress: number;
  missionCompletedCount?: number;
  totalMissionCount?: number;
  missionBadge?: string;
};

export function ScorePanel({
  score,
  xp,
  badge,
  quizCorrect,
  progress,
  missionCompletedCount = 0,
  totalMissionCount = 0,
  missionBadge,
}: ScorePanelProps) {
  return (
    <TiltCard>
      <section className="glass-panel rounded-3xl border border-[#f7d98b]/15 bg-[radial-gradient(circle_at_top_left,rgba(247,217,139,0.12),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(120,190,255,0.08),transparent_30%)] p-6 shadow-panel">
        <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Adventure Rewards</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">탐험 보상 보드</h2>
        <p className="mt-3 text-sm leading-6 text-white/68">
          실험을 진행할수록 점수, XP, 배지가 차곡차곡 쌓입니다. 작은 미션도 놓치지 말고 챙겨 보세요.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <p className="text-sm text-white/60">스타 점수</p>
            <p className="mt-2 text-3xl font-semibold text-goldsoft">{score}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <p className="text-sm text-white/60">탐험 XP</p>
            <p className="mt-2 text-3xl font-semibold text-white">{xp}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <p className="text-sm text-white/60">퀴즈 성공</p>
            <p className="mt-2 text-3xl font-semibold text-white">{quizCorrect}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <p className="text-sm text-white/60">획득 배지</p>
            <p className="mt-2 text-lg font-semibold text-goldsoft">{missionBadge ?? badge}</p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/80">
          미션 클리어: {missionCompletedCount} / {totalMissionCount}
        </div>

        <div className="mt-5">
          <div className="mb-2 flex justify-between text-sm text-white/65">
            <span>탐험 진행률</span>
            <span>{progress}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-goldsoft via-slategold to-[#8f6424] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>
    </TiltCard>
  );
}
