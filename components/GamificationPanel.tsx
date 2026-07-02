import { ProgressBar } from "@/components/ProgressBar";

type GamificationPanelProps = {
  score: number;
  xp: number;
  level: number;
  streak: number;
  progress: number;
};

export function GamificationPanel({ score, xp, level, streak, progress }: GamificationPanelProps) {
  const missionStatus = [
    { label: "실험 단계 진행", value: `${progress}%` },
    { label: "현재 레벨", value: `Lv.${level}` },
    { label: "학습 streak", value: `${streak}일` },
  ];

  return (
    <section className="glass-panel rounded-3xl p-6 shadow-panel">
      <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Game Stats</p>
      <h3 className="mt-2 text-xl font-semibold text-white">게임형 학습 요소</h3>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
          <p className="text-sm text-white/60">점수</p>
          <p className="mt-2 text-3xl font-semibold text-goldsoft">{score}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
          <p className="text-sm text-white/60">경험치 XP</p>
          <p className="mt-2 text-3xl font-semibold text-white">{xp}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
          <p className="text-sm text-white/60">레벨</p>
          <p className="mt-2 text-3xl font-semibold text-white">{level}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
          <p className="text-sm text-white/60">연속 학습 streak</p>
          <p className="mt-2 text-3xl font-semibold text-white">{streak}</p>
        </div>
      </div>

      <div className="mt-5">
        <ProgressBar value={progress} label="실험 진행률" />
      </div>

      <div className="mt-5 grid gap-3">
        {missionStatus.map((mission) => (
          <div key={mission.label} className="rounded-2xl border border-slategold/20 bg-slategold/10 p-4">
            <p className="text-sm text-white/70">{mission.label}</p>
            <p className="mt-1 text-lg font-semibold text-goldsoft">{mission.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
