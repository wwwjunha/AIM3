"use client";

import { useEffect, useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { AvatarPreview } from "@/components/player/AvatarPreview";
import { equipShopItem, getPlayerProgress } from "@/lib/player-progress";
import { shopItems } from "@/lib/shop-items";
import { ItemCategory } from "@/types/player";

const categories: Array<{ id: ItemCategory; label: string }> = [
  { id: "outfit", label: "실험복" },
  { id: "glasses", label: "안경" },
  { id: "hair", label: "헤어" },
  { id: "hat", label: "모자" },
  { id: "gloves", label: "장갑" },
  { id: "background", label: "배경" },
  { id: "pet", label: "펫" },
  { id: "effect", label: "효과" },
];

export default function ClosetPage() {
  const [progress, setProgress] = useState(getPlayerProgress());
  const [category, setCategory] = useState<ItemCategory>("outfit");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const sync = () => setProgress(getPlayerProgress());
    window.addEventListener("player-progress-updated", sync);
    return () => window.removeEventListener("player-progress-updated", sync);
  }, []);

  const ownedItems = useMemo(
    () => shopItems.filter((item) => progress.ownedItemIds.includes(item.id) && item.category === category),
    [category, progress.ownedItemIds],
  );

  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Science Closet</p>
          <h1 className="mt-2 text-4xl font-semibold text-white">코디</h1>
          <p className="mt-4 max-w-3xl text-white/68">
            구매한 아이템을 조합해 나만의 과학자 아바타를 꾸며 보세요.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-panel rounded-[2rem] p-6 shadow-panel">
            <AvatarPreview equippedItems={progress.equippedItems} />
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              {categories.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCategory(item.id)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    category === item.id
                      ? "border-slategold bg-slategold/10 text-goldsoft"
                      : "border-white/10 bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {message ? (
              <div className="rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/80">{message}</div>
            ) : null}

            <div className="grid gap-5 md:grid-cols-2">
              {ownedItems.length ? (
                ownedItems.map((item) => {
                  const equipped = progress.equippedItems[item.category] === item.id;

                  return (
                    <article key={item.id} className="glass-panel rounded-3xl p-5 shadow-panel">
                      <div className={`flex h-24 items-center justify-center rounded-3xl bg-gradient-to-br ${item.accent} text-4xl`}>
                        {item.emoji}
                      </div>
                      <h2 className="mt-4 text-xl font-semibold text-white">{item.name}</h2>
                      <p className="mt-2 text-sm text-white/68">{item.description}</p>
                      <button
                        onClick={() => {
                          const result = equipShopItem(item.id);
                          setMessage(result.message);
                          setProgress(getPlayerProgress());
                        }}
                        className="gold-button mt-5 w-full rounded-2xl px-4 py-3 text-sm font-bold"
                      >
                        {equipped ? "현재 착용 중" : "이 아이템 착용"}
                      </button>
                    </article>
                  );
                })
              ) : (
                <div className="glass-panel rounded-3xl p-8 text-center text-white/68">
                  아직 이 카테고리의 아이템이 없습니다. 상점에서 먼저 구매해 보세요.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
