"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ConfirmResult = {
  amount: number;
  method?: string | null;
  orderId: string;
  orderName: string;
  paymentKey: string;
  receiptUrl?: string | null;
};

type SuccessContentProps = {
  amount: number;
  orderId: string;
  paymentKey: string;
};

export function SuccessContent({ amount, orderId, paymentKey }: SuccessContentProps) {
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [result, setResult] = useState<ConfirmResult | null>(null);
  const [message, setMessage] = useState("결제 승인 확인 중입니다.");

  useEffect(() => {
    if (!paymentKey || !orderId || !Number.isFinite(amount) || amount <= 0) {
      setStatus("error");
      setMessage("결제 승인에 필요한 값이 누락되었습니다.");
      return;
    }

    const confirmPayment = async () => {
      const response = await fetch("/api/payments/toss/confirm", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
        body: JSON.stringify({
          paymentKey,
          orderId,
          amount,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as ConfirmResult | { message?: string };

      if (!response.ok || !("orderId" in data)) {
        setStatus("error");
        setMessage(("message" in data ? data.message : undefined) ?? "결제 승인 처리에 실패했습니다.");
        return;
      }

      setResult(data);
      setStatus("success");
      setMessage("결제가 정상 승인되었습니다.");
    };

    void confirmPayment();
  }, [amount, orderId, paymentKey]);

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-16 text-white">
      <section className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/5 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Toss Payments</p>
        <h1 className="mt-3 text-3xl font-semibold">
          {status === "success" ? "결제가 완료되었습니다." : status === "error" ? "결제 확인에 실패했습니다." : "결제를 확인하고 있습니다."}
        </h1>
        <p className="mt-4 text-white/75">{message}</p>

        {result ? (
          <div className="mt-6 rounded-2xl border border-slategold/20 bg-slategold/10 p-5 text-sm text-white/85">
            <p>주문번호: {result.orderId}</p>
            <p className="mt-2">상품명: {result.orderName}</p>
            <p className="mt-2">결제금액: {result.amount.toLocaleString("ko-KR")}원</p>
            <p className="mt-2">결제수단: {result.method ?? "카드"}</p>
            {result.receiptUrl ? (
              <a
                href={result.receiptUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-goldsoft underline underline-offset-4"
              >
                영수증 보기
              </a>
            ) : null}
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/shop" className="gold-button rounded-2xl px-5 py-3 text-sm font-bold">
            상점으로 돌아가기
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
