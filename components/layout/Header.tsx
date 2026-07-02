"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { getPlayerProgress } from "@/lib/player-progress";

export function Header() {
  const [level, setLevel] = useState(1);
  const [coins, setCoins] = useState(0);

  useEffect(() => {
    const sync = () => {
      const progress = getPlayerProgress();
      setLevel(progress.level);
      setCoins(progress.coins);
    };

    sync();
    window.addEventListener("player-progress-updated", sync);
    return () => window.removeEventListener("player-progress-updated", sync);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-black/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Link href="/" className="block">
          <p className="text-xs uppercase tracking-[0.35em] text-goldsoft/80">Premium Learning Lab</p>
          <h1 className="text-lg font-semibold text-white sm:text-xl">AI Virtual Science Lab</h1>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-full border border-slategold/20 bg-slategold/10 px-4 py-2 text-sm font-semibold text-goldsoft">
            Lv.{level}
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white">
            Coin {coins}
          </div>

          <nav className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              홈
            </Link>
            <Link
              href="/experiments"
              className="rounded-full border border-slategold/40 px-4 py-2 text-sm font-semibold text-goldsoft transition hover:border-slategold hover:bg-white/5"
            >
              실험실
            </Link>
            <Link
              href="/profile"
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              프로필
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              상점
            </Link>
            <Link
              href="/closet"
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              코디
            </Link>
            <Link
              href="/reports"
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              기록
            </Link>
            <Link
              href="/admin"
              className="rounded-full border border-slategold/20 bg-slategold/10 px-4 py-2 text-sm font-semibold text-goldsoft transition hover:border-slategold/40 hover:bg-slategold/15"
            >
              관리자
            </Link>
          </nav>

          <GoogleAuthButton />
        </div>
      </div>
    </header>
  );
}
