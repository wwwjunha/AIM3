"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type FailContentProps = {
  amount?: number;
  code?: string;
  guestId?: string;
  message?: string;
  orderId?: string;
  orderName?: string;
};

export function FailContent({ amount, code, guestId, message, orderId, orderName }: FailContentProps) {
  const [displayMessage, setDisplayMessage] = useState("결제가 취소되었거나 실패했습니다.");

  useEffect(() => {
    if (message) {
      setDisplayMessage(message);
    }

    if (!orderId) {
      return;
    }

    void fetch("/api/payments/toss/fail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(guestId ? { "x-guest-id": guestId } : {}),
      },
      cache: "no-store",
      body: JSON.stringify({
        orderId,
        amount,
        orderName,
        code,
        message,
      }),
    });
  }, [amount, code, guestId, message, orderId, orderName]);

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-16 text-white">
      <section className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.3em] text-rose-300/80">Toss Payments</p>
        <h1 className="mt-3 text-3xl font-semibold">결제가 완료되지 않았습니다.</h1>
        <p className="mt-4 text-white/75">{displayMessage}</p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-black/10 p-5 text-sm text-white/80">
          <p>오류 코드: {code ?? "알 수 없음"}</p>
          <p className="mt-2">주문번호: {orderId ?? "없음"}</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/shop" className="gold-button rounded-2xl px-5 py-3 text-sm font-bold">
            다시 결제하기
          </Link>
          <Link
            href="/"
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white"
          >
            홈으로 이동
          </Link>
        </div>
      </section>
    </main>
  );
}
