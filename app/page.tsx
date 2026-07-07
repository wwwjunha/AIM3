import Link from "next/link";
import { TossTestPaymentCard } from "@/components/payments/TossTestPaymentCard";
import { LearningSnapshotCard } from "@/components/home/LearningSnapshotCard";
import { Header } from "@/components/layout/Header";
import { getDisplayExperiment, getDisplayGradeLabel } from "@/lib/experiment-display";
import { getFeaturedExperiments, scienceExperiments } from "@/lib/experiments";
import { getTodayRecommendedExperiment } from "@/lib/recommendations";

const gradeCards = [
  {
    grade: "elementary" as const,
    description: "쉽고 재미있는 관찰 실험으로 과학의 기초를 배워요.",
    samples: ["물의 상태 변화", "자석의 성질", "빛의 반사"],
    count: 3,
    buttonLabel: "초등 실험실 입장",
  },
  {
    grade: "middle" as const,
    description: "변수 조작과 간단한 계산으로 과학 원리를 이해해요.",
    samples: ["전기 회로", "산성과 염기성", "밀도 측정"],
    count: 3,
    buttonLabel: "중등 실험실 입장",
  },
  {
    grade: "high" as const,
    description: "분석 중심의 심화 실험으로 더 깊게 탐구해요.",
    samples: ["포물선 운동", "화학 반응 속도", "유전 법칙"],
    count: 3,
    buttonLabel: "고등 실험실 입장",
  },
];

export default function HomePage() {
  const featuredExperiments = getFeaturedExperiments();
  const recommended = getTodayRecommendedExperiment(scienceExperiments);

  return (
    <main className="min-h-screen">
      <Header />

      <section className="relative overflow-hidden px-4 pb-14 pt-12 sm:px-6 lg:px-8 lg:pb-20 lg:pt-18">
        <div className="absolute inset-x-0 top-0 h-72 bg-gold-radial opacity-80" />
        <div className="subtle-grid absolute inset-0 opacity-15" />

        <div className="relative mx-auto grid max-w-6xl gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="glass-panel rounded-[2rem] p-8 shadow-halo sm:p-10">
            <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">AI Virtual Science Lab</p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl">
              게임처럼 배우는
              <br />
              AI 가상 과학실험실
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
              학생이 직접 실험을 조작하고 결과를 관찰하며 과학 개념을 자연스럽게 익히는 인터랙티브 학습 공간입니다.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/experiments" className="gold-button rounded-2xl px-6 py-4 text-center text-base font-bold">
                실험 시작하기
              </Link>
              <a
                href="#quick-start"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-center text-base font-semibold text-white transition hover:bg-white/10"
              >
                빠른 시작 보기
              </a>
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">{recommended.label}</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">{recommended.display.title}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-slategold/30 bg-slategold/10 px-3 py-2 text-sm text-goldsoft">
                {recommended.display.gradeLabel}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80">
                {recommended.display.difficulty}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80">
                {recommended.display.duration}
              </span>
            </div>

            <div className="mt-5 grid gap-3 text-sm text-white/72">
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">학습 개념: {recommended.display.concept}</div>
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">추천 이유: {recommended.reason}</div>
            </div>

            <div className="mt-5 rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/82">
              {recommended.display.summary}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/experiments/${recommended.experiment.id}`}
                className="gold-button rounded-2xl px-5 py-4 text-center text-base font-bold"
              >
                바로 실험하기
              </Link>
              <Link
                href="/experiments"
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center text-base font-semibold text-white transition hover:bg-white/10"
              >
                다른 실험 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6 lg:px-8">
        <TossTestPaymentCard />
      </section>

      <section id="quick-start" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Quick Start</p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">학년별 빠른 시작</h2>
          </div>
          <Link href="/experiments" className="text-sm font-semibold text-goldsoft hover:text-goldsoft/85">
            전체 실험 보기
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {gradeCards.map((card) => (
            <Link
              key={card.grade}
              href={`/experiments?grade=${card.grade}`}
              className="glass-panel rounded-3xl p-5 shadow-panel transition hover:-translate-y-1 hover:border-slategold/30"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">{getDisplayGradeLabel(card.grade)}</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{card.buttonLabel}</h3>
              <p className="mt-3 text-sm leading-6 text-white/68">{card.description}</p>

              <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="text-sm text-white/55">대표 실험</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {card.samples.map((sample) => (
                    <span
                      key={sample}
                      className="rounded-full border border-slategold/20 bg-slategold/10 px-3 py-2 text-xs text-white/85"
                    >
                      {sample}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="text-white/55">실험 수 {card.count}개</span>
                <span className="font-semibold text-goldsoft">입장하기</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-5">
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Featured</p>
          <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">대표 실험</h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {featuredExperiments.map((experiment) => {
            const display = getDisplayExperiment(experiment);

            return (
              <Link
                key={experiment.id}
                href={`/experiments/${experiment.id}`}
                className="glass-panel rounded-3xl p-5 shadow-panel transition hover:-translate-y-1 hover:border-slategold/35"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-goldsoft/70">{display.gradeLabel}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{display.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/68">{display.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/75">
                    {display.concept}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/75">
                    {display.duration}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <LearningSnapshotCard />
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slategold/18 bg-[radial-gradient(circle_at_top,rgba(205,163,73,0.15),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Admin</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">운영자 대시보드</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/68">
                학생들의 실험 참여도, 리포트, 보상, 상점 데이터를 한눈에 관리하세요.
              </p>
            </div>
            <Link
              href="/admin"
              className="rounded-2xl border border-slategold/25 bg-slategold/10 px-5 py-4 text-center text-sm font-semibold text-goldsoft transition hover:bg-slategold/15"
            >
              관리자 페이지 열기
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
