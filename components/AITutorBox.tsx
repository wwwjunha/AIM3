"use client";

import { useState } from "react";
import { Experiment } from "@/types/experiment";

type AITutorBoxProps = {
  experiment: Experiment;
  onQuizReward: (earnedXp: number) => void;
};

export function AITutorBox({ experiment, onQuizReward }: AITutorBoxProps) {
  const [message, setMessage] = useState("AI 튜터가 실험 과정을 쉽게 설명해 줄 준비를 마쳤어요.");
  const [quizUnlocked, setQuizUnlocked] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  const handleAskWhy = () => {
    setMessage(`왜 이런 결과가 나왔을까? ${experiment.aiExplanation}`);
  };

  const handleEasyMode = () => {
    setMessage(`더 쉽게 설명하면, ${experiment.result}`);
  };

  const handleSummary = () => {
    setMessage(`실험 결과 요약: ${experiment.goal} 그리고 핵심 결과는 "${experiment.result}" 입니다.`);
  };

  const handleQuizStart = () => {
    setQuizUnlocked(true);
    setMessage(experiment.quiz.question);
  };

  const handleQuizAnswer = (option: string) => {
    if (quizComplete) {
      return;
    }

    if (option === experiment.quiz.answer) {
      setMessage(`정답이에요. ${experiment.quiz.rewardXp} XP를 획득했어요.`);
      onQuizReward(experiment.quiz.rewardXp);
      setQuizComplete(true);
      return;
    }

    setMessage("아쉽지만 다시 생각해 보세요. 힌트: 실험 결과 영역을 다시 읽어보면 도움이 돼요.");
  };

  return (
    <section className="glass-panel rounded-3xl p-6 shadow-panel">
      <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">AI Tutor</p>
      <h3 className="mt-2 text-xl font-semibold text-white">AI 튜터 설명 박스</h3>

      <div className="mt-5 rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm leading-6 text-white/80">
        {message}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button onClick={handleAskWhy} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-white transition hover:border-slategold/30 hover:bg-white/10">
          왜 이런 결과가 나왔을까?
        </button>
        <button onClick={handleEasyMode} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-white transition hover:border-slategold/30 hover:bg-white/10">
          다시 쉽게 설명해줘
        </button>
        <button onClick={handleQuizStart} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-white transition hover:border-slategold/30 hover:bg-white/10">
          퀴즈 풀기
        </button>
        <button onClick={handleSummary} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-white transition hover:border-slategold/30 hover:bg-white/10">
          실험 결과 요약하기
        </button>
      </div>

      {quizUnlocked ? (
        <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-black/25 p-4">
          <p className="text-sm text-white/70">{experiment.quiz.question}</p>
          <div className="grid gap-2">
            {experiment.quiz.options.map((option) => (
              <button
                key={option}
                onClick={() => handleQuizAnswer(option)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-white transition hover:border-slategold/30 hover:bg-white/10"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
