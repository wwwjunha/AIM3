"use client";

import { shopItems } from "@/lib/shop-items";
import { EquippedItems } from "@/types/player";

type AvatarPreviewProps = {
  equippedItems: EquippedItems;
  compact?: boolean;
};

function getItem(itemId?: string) {
  return shopItems.find((item) => item.id === itemId);
}

export function AvatarPreview({ equippedItems, compact = false }: AvatarPreviewProps) {
  const background = getItem(equippedItems.background);
  const outfit = getItem(equippedItems.outfit);
  const glasses = getItem(equippedItems.glasses);
  const hair = getItem(equippedItems.hair);
  const hat = getItem(equippedItems.hat);
  const gloves = getItem(equippedItems.gloves);
  const pet = getItem(equippedItems.pet);
  const effect = getItem(equippedItems.effect);

  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-white/10 ${
        compact ? "h-64" : "h-[22rem]"
      } bg-gradient-to-br ${background?.accent ?? "from-neutral-800 to-black"}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_35%)]" />
      {effect ? (
        <div className={`absolute inset-0 opacity-35 blur-2xl bg-gradient-to-br ${effect.accent}`} />
      ) : null}

      <div className="absolute bottom-10 left-1/2 h-52 w-32 -translate-x-1/2">
        <div className="absolute left-1/2 top-0 h-20 w-20 -translate-x-1/2 rounded-full bg-[#f1d4b4] shadow-lg" />
        <div className="absolute left-1/2 top-14 h-28 w-28 -translate-x-1/2 rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/20 to-black/15" />
        <div className={`absolute left-1/2 top-14 h-28 w-28 -translate-x-1/2 rounded-[2rem] bg-gradient-to-b ${outfit?.accent ?? "from-slate-300/30 to-slate-500/30"}`} />
        {hair ? (
          <div className={`absolute left-1/2 top-1 h-10 w-18 -translate-x-1/2 rounded-t-full bg-gradient-to-b ${hair.accent}`} />
        ) : null}
        {glasses ? (
          <div className="absolute left-1/2 top-8 flex -translate-x-1/2 gap-2">
            <span className="h-4 w-6 rounded-full border border-white/80 bg-white/20" />
            <span className="h-4 w-6 rounded-full border border-white/80 bg-white/20" />
          </div>
        ) : null}
        {hat ? (
          <div className={`absolute left-1/2 top-0 h-6 w-24 -translate-x-1/2 rounded-full bg-gradient-to-r ${hat.accent}`} />
        ) : null}
        {gloves ? (
          <>
            <div className={`absolute left-0 top-24 h-8 w-6 rounded-full bg-gradient-to-b ${gloves.accent}`} />
            <div className={`absolute right-0 top-24 h-8 w-6 rounded-full bg-gradient-to-b ${gloves.accent}`} />
          </>
        ) : null}
      </div>

      {pet ? (
        <div className="absolute bottom-8 right-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-black/30 text-2xl">
          {pet.emoji}
        </div>
      ) : null}

      <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/35 px-3 py-2 text-xs text-white/80">
        {outfit?.name ?? "기본 실험복"}
      </div>
    </div>
  );
}
