import { TiltCard } from "@/components/interactive/TiltCard";

type AITutorBoxProps = {
  message: string;
  onAsk: (mode: "result" | "easy" | "fun" | "hint" | "summary") => void;
};

const buttons: Array<{ mode: "result" | "easy" | "fun" | "hint" | "summary"; label: string }> = [
  { mode: "result", label: "결과 설명" },
  { mode: "easy", label: "쉽게 설명" },
  { mode: "fun", label: "재미있게 설명" },
  { mode: "hint", label: "퀴즈 힌트" },
  { mode: "summary", label: "실험 요약" },
];

export function AITutorBox({ message, onAsk }: AITutorBoxProps) {
  return (
    <TiltCard>
      <section className="glass-panel rounded-3xl p-6 shadow-panel">
        <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">AI Tutor</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">AI 튜터 설명 박스</h2>

        <div className="mt-5 rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm leading-6 text-white/80">
          {message}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {buttons.map((button) => (
            <button
              key={button.mode}
              onClick={() => onAsk(button.mode)}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-white transition hover:border-slategold/30 hover:bg-white/10"
            >
              {button.label}
            </button>
          ))}
        </div>
      </section>
    </TiltCard>
  );
}
