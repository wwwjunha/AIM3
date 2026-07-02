"use client";

import Link from "next/link";
import { ConceptCard } from "@/components/reports/ConceptCard";
import { getExperimentTheory } from "@/lib/experiment-theory";
import { ExperimentReport } from "@/types/report";

type ExperimentReportViewProps = {
  report: ExperimentReport;
  saveButton?: React.ReactNode;
  onRetry?: () => void;
};

export function ExperimentReportView({ report, saveButton, onRetry }: ExperimentReportViewProps) {
  const theory = getExperimentTheory(report.experimentId, report.experimentTitle);

  return (
    <section className="glass-panel rounded-[2rem] p-6 shadow-halo sm:p-8">
      <div className="mb-8 flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">AI Research Report</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{report.experimentTitle}</h2>
          <p className="mt-3 max-w-3xl text-white/70">{report.goal}</p>
        </div>
        <div className="rounded-3xl border border-slategold/25 bg-slategold/10 px-5 py-4 text-right">
          <p className="text-sm text-white/65">총점 / XP</p>
          <p className="mt-1 text-3xl font-semibold text-goldsoft">
            {report.score} / {report.xp}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.72fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
            <h3 className="text-lg font-semibold text-white">실험 기본 정보</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-white/60">실험 날짜</p>
                <p className="mt-2 font-semibold text-white">{new Date(report.createdAt).toLocaleString("ko-KR")}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-white/60">대상 학년</p>
                <p className="mt-2 font-semibold text-white">{report.gradeLevel}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
            <h3 className="text-lg font-semibold text-white">내가 조작한 변수</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {report.variables.map((item) => (
                <div key={`${item.label}-${item.value}`} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-white/60">{item.label}</p>
                  <p className="mt-2 font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
            <h3 className="text-lg font-semibold text-white">관찰 결과</h3>
            <p className="mt-3 text-white/75">{report.observation}</p>
            <div className="mt-4 rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/80">
              계산 결과: {report.calculationSummary}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
            <h3 className="text-lg font-semibold text-white">AI 요약 설명</h3>
            <p className="mt-3 text-white/75">{report.aiSummary}</p>
          </div>

          <div className="rounded-3xl border border-sky-200/10 bg-sky-200/5 p-5">
            <h3 className="text-lg font-semibold text-white">실험 이론 해설</h3>
            <p className="mt-3 text-white/75">{theory.summary}</p>
            <div className="mt-4 space-y-3">
              {theory.sections.map((section) => (
                <div key={section.title} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="text-sm font-semibold text-goldsoft">{section.title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/78">{section.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
            <h3 className="text-lg font-semibold text-white">핵심 개념 카드</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {report.keyConcepts.map((concept) => (
                <ConceptCard key={concept.title} title={concept.title} description={concept.description} />
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
            <h3 className="text-lg font-semibold text-white">내가 배운 점</h3>
            <p className="mt-3 text-white/75">{report.learnedPoint}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slategold/20 bg-slategold/10 p-5">
            <h3 className="text-lg font-semibold text-white">획득 배지</h3>
            <p className="mt-3 text-2xl font-semibold text-goldsoft">{report.badge ?? "기본 배지"}</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
            <h3 className="text-lg font-semibold text-white">미션 결과</h3>
            <p className="mt-3 text-white/75">{report.missionSummary}</p>
            <div className="mt-4 space-y-3">
              {report.missionResults.map((mission) => (
                <div key={mission.id} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                  {mission.title}: {mission.completed ? "달성" : "미달성"}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
            <h3 className="text-lg font-semibold text-white">퀴즈 결과</h3>
            <p className="mt-3 text-white/75">{report.quizSummary}</p>
            <div className="mt-4 space-y-3">
              {report.quizResults.map((quiz) => (
                <div key={quiz.question} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                  {quiz.question}
                  <p className="mt-2 text-goldsoft">{quiz.wasCorrect ? "정답" : "오답"}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
            <h3 className="text-lg font-semibold text-white">다음 추천 실험</h3>
            <div className="mt-4 space-y-3">
              {report.nextRecommendedExperiments.map((item) => (
                <div key={item} className="rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/85">
                  {item}
                </div>
              ))}
            </div>
          </div>

          {saveButton}

          <div className="flex flex-col gap-3">
            {onRetry ? (
              <button onClick={onRetry} className="gold-button rounded-2xl px-5 py-4 text-base font-bold">
                다시 실험하기
              </button>
            ) : null}
            <Link
              href="/experiments"
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center text-base font-semibold text-white transition hover:bg-white/10"
            >
              다른 실험 선택하기
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
