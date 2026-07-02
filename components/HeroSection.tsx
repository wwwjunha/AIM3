"use client";

import { motion } from "framer-motion";

type HeroSectionProps = {
  onStart: () => void;
};

export function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
      <div className="absolute inset-x-0 top-0 h-72 bg-gold-radial opacity-90" />
      <div className="subtle-grid absolute inset-0 opacity-20" />
      <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div className="inline-flex rounded-full border border-slategold/35 bg-white/5 px-4 py-2 text-sm text-goldsoft">
            게임처럼 배우는 AI 가상 과학실험실
          </div>
          <div className="space-y-4">
            <h2 className="max-w-3xl text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              학생이 직접 조작하고,
              <br />
              AI가 쉽게 풀어주는 미래형 과학실험실
            </h2>
            <p className="max-w-2xl text-base leading-7 text-white/72 sm:text-lg">
              초등, 중등, 고등 난이도에 맞춘 실험을 선택하고 미션처럼 진행해 보세요. 점수, 배지, 레벨,
              리포트까지 이어지는 몰입형 학습 흐름으로 과학 개념을 더 쉽고 재미있게 익힐 수 있습니다.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onStart}
              className="gold-button rounded-2xl px-6 py-4 text-base font-bold transition hover:-translate-y-0.5"
            >
              시작하기
            </button>
            <a
              href="#featured-experiments"
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-center text-base font-semibold text-white transition hover:bg-white/10"
            >
              대표 실험 보기
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="glass-panel rounded-[2rem] border border-slategold/20 p-6 shadow-halo"
        >
          <div className="rounded-[1.5rem] border border-white/10 bg-black/45 p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-goldsoft/75">Mission Console</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Lab Command Center</h3>
              </div>
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-[#f6df9b]" />
                <span className="h-3 w-3 rounded-full bg-white/30" />
                <span className="h-3 w-3 rounded-full bg-white/15" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slategold/20 bg-white/5 p-4">
                <p className="text-sm text-white/60">AI 튜터 상태</p>
                <p className="mt-2 text-lg font-semibold text-goldsoft">실시간 가이드 준비 완료</p>
              </div>
              <div className="rounded-2xl border border-slategold/20 bg-white/5 p-4">
                <p className="text-sm text-white/60">오늘의 보상</p>
                <p className="mt-2 text-lg font-semibold text-white">XP +120 / 신규 배지 3종</p>
              </div>
              <div className="rounded-2xl border border-slategold/20 bg-white/5 p-4 sm:col-span-2">
                <p className="text-sm text-white/60">실험 트랙</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["초등 탐험", "중등 챌린지", "고등 연구"].map((track) => (
                    <span
                      key={track}
                      className="rounded-full border border-slategold/30 bg-slategold/10 px-3 py-2 text-sm text-goldsoft"
                    >
                      {track}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
