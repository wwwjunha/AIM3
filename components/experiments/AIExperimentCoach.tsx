"use client";

import { FormEvent, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { getAICoachResponse } from "@/lib/ai-coach";
import { TiltCard } from "@/components/interactive/TiltCard";
import { CoachQuestionType, ExplanationLevel } from "@/types/ai-coach";

type AIExperimentCoachProps = {
  experimentId: string;
  experimentTitle: string;
  currentState: Record<string, unknown>;
  result: Record<string, unknown>;
  missionHint?: string;
  quizHint?: string;
};

const levelOptions: Array<{ value: ExplanationLevel; label: string }> = [
  { value: "elementary", label: "초등학생 수준" },
  { value: "middle", label: "중학생 수준" },
  { value: "high", label: "고등학생 수준" },
];

const quickQuestions: Array<{ type: CoachQuestionType; label: string }> = [
  { type: "explain-result", label: "왜 이런 결과가 나왔나요?" },
  { type: "mission-hint", label: "어떻게 하면 미션을 성공하나요?" },
  { type: "simple-explanation", label: "더 쉽게 설명해주세요" },
  { type: "deep-explanation", label: "더 깊게 설명해주세요" },
  { type: "suggest-next", label: "다음에는 무엇을 바꿔볼까요?" },
  { type: "quiz-hint", label: "퀴즈 힌트 주세요" },
  { type: "summarize", label: "실험 결과를 요약해주세요" },
];

export function AIExperimentCoach({
  experimentId,
  experimentTitle,
  currentState,
  result,
  missionHint,
  quizHint,
}: AIExperimentCoachProps) {
  const [level, setLevel] = useState<ExplanationLevel>("middle");
  const [userQuestion, setUserQuestion] = useState("");
  const initialResponse = useMemo(
    () =>
      getAICoachResponse({
        experimentId,
        experimentTitle,
        currentState: { ...currentState, missionHint, quizHint },
        result,
        questionType: "explain-result",
        level: "middle",
      }),
    [currentState, experimentId, experimentTitle, missionHint, quizHint, result],
  );
  const [response, setResponse] = useState(initialResponse);

  const stateSummaryEntries = Object.entries(currentState).filter(([, value]) => ["string", "number", "boolean"].includes(typeof value));

  const handleAsk = (questionType: CoachQuestionType, freeText?: string) => {
    setResponse(
      getAICoachResponse({
        experimentId,
        experimentTitle,
        currentState: { ...currentState, missionHint, quizHint },
        result,
        questionType,
        level,
        userQuestion: freeText,
      }),
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = userQuestion.trim();
    if (!trimmed) {
      return;
    }

    handleAsk("free-question", trimmed);
  };

  return (
    <TiltCard>
      <section className="glass-panel rounded-3xl p-6 shadow-panel">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slategold/35 bg-slategold/12 text-xl text-goldsoft">
            AI
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">AI Coach</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">AI 실험 코치</h2>
            <p className="mt-2 text-sm text-white/68">현재 실험 상태를 바탕으로 설명, 힌트, 다음 행동을 안내해 드려요.</p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-4">
          <p className="text-xs uppercase tracking-[0.25em] text-goldsoft/70">현재 실험 상태 요약</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {stateSummaryEntries.slice(0, 6).map(([key, value]) => (
              <div key={key} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white/80">
                <span className="text-white/50">{key}</span>
                <p className="mt-1 font-medium text-white">{String(value)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-3 text-sm font-semibold text-white">설명 난이도</p>
          <div className="flex flex-wrap gap-2">
            {levelOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setLevel(option.value)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  level === option.value
                    ? "border-slategold bg-slategold/12 text-goldsoft"
                    : "border-white/10 bg-white/5 text-white/75 hover:border-slategold/25"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-3 text-sm font-semibold text-white">빠른 질문</p>
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((question) => (
              <button
                key={question.label}
                onClick={() => handleAsk(question.type)}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-slategold/30 hover:bg-white/10"
              >
                {question.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5">
          <label className="mb-3 block text-sm font-semibold text-white">학생 질문 입력</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={userQuestion}
              onChange={(event) => setUserQuestion(event.target.value)}
              placeholder="예: 왜 전구가 안 켜져요?"
              className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35"
            />
            <button type="submit" className="gold-button rounded-2xl px-5 py-3 text-sm font-bold">
              질문하기
            </button>
          </div>
        </form>

        <motion.div
          key={`${response.message}-${level}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24 }}
          className="mt-5 rounded-2xl border border-slategold/20 bg-slategold/10 p-5"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-goldsoft/70">코치 답변</p>
          <p className="mt-3 text-sm leading-7 text-white/88">{response.message}</p>
        </motion.div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            onClick={() => handleAsk("mission-hint")}
            className="rounded-2xl border border-slategold/20 bg-slategold/10 px-4 py-3 text-sm font-semibold text-goldsoft"
          >
            힌트 보기
          </button>
        </div>

        <div className="mt-5">
          <p className="mb-3 text-sm font-semibold text-white">추천 행동 카드</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {response.suggestedActions.map((action) => (
              <div key={action} className="rounded-2xl border border-slategold/20 bg-black/25 p-4 text-sm text-white/82">
                {action}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-3 text-sm font-semibold text-white">관련 개념</p>
          <div className="flex flex-wrap gap-2">
            {response.relatedConcepts.map((concept) => (
              <span key={concept} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/75">
                {concept}
              </span>
            ))}
          </div>
        </div>
      </section>
    </TiltCard>
  );
}
