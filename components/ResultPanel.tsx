type ResultPanelProps = {
  observation?: string;
  explanation?: string;
  isCorrect?: boolean | null;
};

export function ResultPanel({ observation, explanation, isCorrect }: ResultPanelProps) {
  return (
    <section className="glass-panel rounded-3xl p-6 shadow-panel">
      <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Observation Deck</p>
      <h3 className="mt-2 text-xl font-semibold text-white">실험 결과 표시 영역</h3>

      <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-5">
        {observation ? (
          <div className="space-y-4">
            <div
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                isCorrect ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-400/15 text-amber-200"
              }`}
            >
              {isCorrect ? "정답 선택" : "다시 생각해 볼 부분"}
            </div>
            <p className="text-white/80">{observation}</p>
            <div className="rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm leading-6 text-white/75">
              {explanation}
            </div>
          </div>
        ) : (
          <p className="text-white/55">실험 선택지를 누르면 관찰 결과와 해석이 이곳에 표시됩니다.</p>
        )}
      </div>
    </section>
  );
}
