"use client";

import { useEffect, useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { TossTestPaymentCard } from "@/components/payments/TossTestPaymentCard";
import { buyShopItem, equipShopItem, getPlayerProgress } from "@/lib/player-progress";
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

export default function ShopPage() {
  const [category, setCategory] = useState<ItemCategory>("outfit");
  const [progress, setProgress] = useState(getPlayerProgress());
  const [message, setMessage] = useState("");

  useEffect(() => {
    const sync = () => setProgress(getPlayerProgress());
    window.addEventListener("player-progress-updated", sync);
    return () => window.removeEventListener("player-progress-updated", sync);
  }, []);

  const visibleItems = useMemo(
    () => shopItems.filter((item) => item.category === category),
    [category],
  );

  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <TossTestPaymentCard />

        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Science Shop</p>
          <h1 className="mt-2 text-4xl font-semibold text-white">상점</h1>
          <p className="mt-4 max-w-3xl text-white/68">
            실험으로 모은 코인으로 아바타 아이템을 구매하고 바로 착용할 수 있습니다.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          <div className="rounded-full border border-slategold/20 bg-slategold/10 px-4 py-2 text-sm font-semibold text-goldsoft">
            보유 코인 {progress.coins}
          </div>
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
          <div className="mb-6 rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/80">{message}</div>
        ) : null}

        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          {visibleItems.map((item) => {
            const owned = progress.ownedItemIds.includes(item.id);
            const equipped = progress.equippedItems[item.category] === item.id;

            return (
              <article key={item.id} className="glass-panel rounded-3xl p-5 shadow-panel">
                <div className={`flex h-24 items-center justify-center rounded-3xl bg-gradient-to-br ${item.accent} text-4xl`}>
                  {item.emoji}
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-white">{item.name}</h2>
                    <p className="mt-2 text-sm text-white/68">{item.description}</p>
                  </div>
                  <span className="rounded-full border border-slategold/30 bg-slategold/10 px-3 py-1 text-xs font-semibold text-goldsoft">
                    {item.price} 코인
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-3">
                  <button
                    onClick={() => {
                      const result = buyShopItem(item.id);
                      setMessage(result.message);
                      setProgress(getPlayerProgress());
                    }}
                    disabled={owned}
                    className="gold-button rounded-2xl px-4 py-3 text-sm font-bold disabled:opacity-40"
                  >
                    {owned ? "이미 보유 중" : "구매하기"}
                  </button>
                  <button
                    onClick={() => {
                      const result = equipShopItem(item.id);
                      setMessage(result.message);
                      setProgress(getPlayerProgress());
                    }}
                    disabled={!owned}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white disabled:opacity-40"
                  >
                    {equipped ? "착용 중" : "착용하기"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
