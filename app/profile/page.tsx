"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AvatarPreview } from "@/components/player/AvatarPreview";
import { Header } from "@/components/layout/Header";
import { getPlayerProgress, getRequiredXpForNextLevel, updatePlayerName } from "@/lib/player-progress";
import { shopItems } from "@/lib/shop-items";

export default function ProfilePage() {
  const [playerName, setPlayerName] = useState("");
  const [savedName, setSavedName] = useState("");
  const [message, setMessage] = useState("");
  const [progress, setProgress] = useState(getPlayerProgress());

  useEffect(() => {
    const sync = () => {
      const next = getPlayerProgress();
      setProgress(next);
      setPlayerName(next.playerName);
    };

    sync();
    window.addEventListener("player-progress-updated", sync);
    return () => window.removeEventListener("player-progress-updated", sync);
  }, []);

  const equippedNames = Object.values(progress.equippedItems)
    .map((itemId) => shopItems.find((item) => item.id === itemId)?.name)
    .filter(Boolean);

  const handleSaveName = () => {
    const trimmed = playerName.trim();
    if (!trimmed) {
      return;
    }

    const next = updatePlayerName(trimmed);
    setSavedName(next.playerName);
    setMessage("플레이어 이름을 저장했습니다.");
  };

  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Player Profile</p>
          <h1 className="mt-2 text-4xl font-semibold text-white">플레이어 프로필</h1>
          <p className="mt-4 max-w-3xl text-white/68">
            실험으로 쌓은 레벨과 코인, 배지, 착용 중인 아바타 정보를 한눈에 확인할 수 있습니다.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <div className="glass-panel rounded-[2rem] p-6 shadow-panel">
              <AvatarPreview equippedItems={progress.equippedItems} />
            </div>

            <div className="glass-panel rounded-[2rem] p-6 shadow-panel">
              <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Name</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">플레이어 이름</h2>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <input
                  value={playerName}
                  onChange={(event) => setPlayerName(event.target.value)}
                  className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
                />
                <button onClick={handleSaveName} className="gold-button rounded-2xl px-5 py-3 text-sm font-bold">
                  이름 저장
                </button>
              </div>
              {message ? (
                <div className="mt-4 rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/80">
                  {message}
                </div>
              ) : null}
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <div className="glass-panel rounded-3xl p-5 shadow-panel">
                <p className="text-sm text-white/60">이름</p>
                <p className="mt-2 text-xl font-semibold text-white">{savedName || progress.playerName}</p>
              </div>
              <div className="glass-panel rounded-3xl p-5 shadow-panel">
                <p className="text-sm text-white/60">현재 레벨</p>
                <p className="mt-2 text-3xl font-semibold text-goldsoft">Lv.{progress.level}</p>
              </div>
              <div className="glass-panel rounded-3xl p-5 shadow-panel">
                <p className="text-sm text-white/60">보유 코인</p>
                <p className="mt-2 text-3xl font-semibold text-white">{progress.coins}</p>
              </div>
              <div className="glass-panel rounded-3xl p-5 shadow-panel">
                <p className="text-sm text-white/60">현재 XP</p>
                <p className="mt-2 text-2xl font-semibold text-white">{progress.currentXp}</p>
              </div>
              <div className="glass-panel rounded-3xl p-5 shadow-panel">
                <p className="text-sm text-white/60">다음 레벨까지</p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  {getRequiredXpForNextLevel(progress.level) - progress.currentXp} XP
                </p>
              </div>
              <div className="glass-panel rounded-3xl p-5 shadow-panel">
                <p className="text-sm text-white/60">완료한 실험</p>
                <p className="mt-2 text-2xl font-semibold text-white">{progress.completedExperimentIds.length}개</p>
              </div>
              <div className="glass-panel rounded-3xl p-5 shadow-panel">
                <p className="text-sm text-white/60">획득 배지</p>
                <p className="mt-2 text-2xl font-semibold text-white">{progress.badges.length}개</p>
              </div>
              <div className="glass-panel rounded-3xl p-5 shadow-panel">
                <p className="text-sm text-white/60">보유 아이템</p>
                <p className="mt-2 text-2xl font-semibold text-white">{progress.ownedItemIds.length}개</p>
              </div>
              <div className="glass-panel rounded-3xl p-5 shadow-panel">
                <p className="text-sm text-white/60">착용 중</p>
                <p className="mt-2 text-sm font-semibold text-white">{equippedNames.join(", ") || "기본 세트"}</p>
              </div>
            </div>

            <div className="glass-panel rounded-[2rem] p-6 shadow-panel">
              <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Latest Reward</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">최근 획득 보상</h2>
              {progress.lastReward ? (
                <div className="mt-5 rounded-3xl border border-slategold/20 bg-slategold/10 p-5 text-white/85">
                  <p className="text-lg font-semibold text-white">{progress.lastReward.sourceTitle}</p>
                  <p className="mt-3">XP +{progress.lastReward.xpGained}</p>
                  <p className="mt-1">Coin +{progress.lastReward.coinsGained}</p>
                  <p className="mt-1">레벨 {progress.lastReward.previousLevel} → {progress.lastReward.newLevel}</p>
                </div>
              ) : (
                <div className="mt-5 rounded-3xl border border-white/10 bg-black/25 p-5 text-white/72">
                  아직 받은 실험 보상이 없습니다. 실험을 완료해 보세요.
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/shop" className="gold-button rounded-2xl px-5 py-4 text-center text-base font-bold">
                  상점으로 이동
                </Link>
                <Link href="/closet" className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center text-base font-semibold text-white transition hover:bg-white/10">
                  코디 변경하기
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
