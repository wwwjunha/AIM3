"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getLearningSnapshot, LearningSnapshot } from "@/lib/learning-snapshot";
import { getStoredReports } from "@/lib/report-storage";

const emptySnapshot: LearningSnapshot = {
  completedExperiments: 0,
  totalXp: 0,
  earnedBadges: 0,
  latestExperiment: "",
  nextRecommendedExperiment: "물의 상태 변화 실험",
  streak: 0,
  isEmpty: true,
};

export function LearningSnapshotCard() {
  const [snapshot, setSnapshot] = useState<LearningSnapshot>(emptySnapshot);

  useEffect(() => {
    const reports = getStoredReports();
    setSnapshot(getLearningSnapshot(reports));
  }, []);

  if (snapshot.isEmpty) {
    return (
      <section className="glass-panel rounded-[2rem] p-6 shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Learning Snapshot</p>
        <h2 className="mt-3 text-2xl font-semibold text-white">아직 완료한 실험이 없어요</h2>
        <p className="mt-3 max-w-2xl text-white/68">
          첫 번째 실험을 완료하면 여기에서 점수, XP, 배지와 다음 추천 실험을 바로 볼 수 있습니다.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/experiments" className="gold-button rounded-2xl px-5 py-4 text-center text-base font-bold">
            첫 실험 시작하기
          </Link>
          <Link
            href="/reports"
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center text-base font-semibold text-white transition hover:bg-white/10"
          >
            실험 기록 보기
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="glass-panel rounded-[2rem] p-6 shadow-panel">
      <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Learning Snapshot</p>
      <h2 className="mt-3 text-2xl font-semibold text-white">나의 과학 실험 여정</h2>
      <p className="mt-3 max-w-2xl text-white/68">
        완료한 실험과 획득한 보상을 한눈에 확인하고 다음 실험으로 이어가 보세요.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="text-sm text-white/55">완료한 실험</p>
          <p className="mt-2 text-2xl font-semibold text-goldsoft">{snapshot.completedExperiments}개</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="text-sm text-white/55">총 XP</p>
          <p className="mt-2 text-2xl font-semibold text-white">{snapshot.totalXp} XP</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="text-sm text-white/55">획득 배지</p>
          <p className="mt-2 text-2xl font-semibold text-white">{snapshot.earnedBadges}개</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="text-sm text-white/55">최근 실험</p>
          <p className="mt-2 text-lg font-semibold text-white">{snapshot.latestExperiment}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="text-sm text-white/55">다음 추천 실험</p>
          <p className="mt-2 text-lg font-semibold text-white">{snapshot.nextRecommendedExperiment}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="text-sm text-white/55">연속 학습</p>
          <p className="mt-2 text-2xl font-semibold text-goldsoft">{snapshot.streak}일</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link href="/reports" className="gold-button rounded-2xl px-5 py-4 text-center text-base font-bold">
          나의 실험 기록 보기
        </Link>
        <Link
          href="/experiments"
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center text-base font-semibold text-white transition hover:bg-white/10"
        >
          이어서 학습하기
        </Link>
      </div>
    </section>
  );
}
