import { QuizQuestion } from "@/types/experiment";

type QuizBoxProps = {
  question: QuizQuestion;
  quizIndex: number;
  total: number;
  selectedOption: string | null;
  feedback: string | null;
  onSelect: (option: string) => void;
  onCheck: () => void;
  onNext: () => void;
  canGoNext: boolean;
};

export function QuizBox({
  question,
  quizIndex,
  total,
  selectedOption,
  feedback,
  onSelect,
  onCheck,
  onNext,
  canGoNext,
}: QuizBoxProps) {
  return (
    <section className="glass-panel rounded-3xl p-6 shadow-panel">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Quiz Box</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">퀴즈 영역</h2>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1 text-sm text-white/60">
          {quizIndex + 1}/{total}
        </span>
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-5">
        <p className="text-base text-white/82">{question.question}</p>
        <div className="mt-4 grid gap-3">
          {question.options.map((option) => {
            const isSelected = selectedOption === option;

            return (
              <button
                key={option}
                onClick={() => onSelect(option)}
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

        {feedback ? (
          <div className="mt-4 rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/78">
            {feedback}
          </div>
        ) : null}

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button onClick={onCheck} className="gold-button rounded-2xl px-5 py-3 text-sm font-bold">
            정답 확인
          </button>
          <button
            onClick={onNext}
            disabled={!canGoNext}
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white disabled:opacity-40"
          >
            다음 문제
          </button>
        </div>
      </div>
    </section>
  );
}
