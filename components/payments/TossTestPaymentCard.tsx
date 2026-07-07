"use client";

import { useState } from "react";
import { TOSS_TEST_AMOUNT } from "@/lib/payments/toss";

type PrepareResponse = {
  amount: number;
  clientKey: string;
  customerEmail?: string | null;
  customerKey: string;
  customerName?: string | null;
  failUrl: string;
  orderId: string;
  orderName: string;
  successUrl: string;
  userId?: string | null;
};

type TossPaymentsInstance = {
  payment: (params: { customerKey: string }) => {
    requestPayment: (paymentRequest: {
      amount: {
        currency: "KRW";
        value: number;
      };
      customerEmail?: string;
      customerName?: string;
      failUrl: string;
      metadata?: Record<string, string>;
      method: "CARD";
      orderId: string;
      orderName: string;
      successUrl: string;
    }) => Promise<void>;
  };
};

declare global {
  interface Window {
    TossPayments?: (clientKey: string) => TossPaymentsInstance;
  }
}

let tossScriptPromise: Promise<void> | null = null;

function loadTossScript() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("결제창은 브라우저에서만 열 수 있습니다."));
  }

  if (window.TossPayments) {
    return Promise.resolve();
  }

  if (tossScriptPromise) {
    return tossScriptPromise;
  }

  tossScriptPromise = new Promise<void>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>('script[data-toss-sdk="true"]');
    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(), { once: true });
      existingScript.addEventListener("error", () => reject(new Error("토스 SDK를 불러오지 못했습니다.")), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://js.tosspayments.com/v2/standard";
    script.async = true;
    script.dataset.tossSdk = "true";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("토스 SDK를 불러오지 못했습니다."));
    document.head.appendChild(script);
  });

  return tossScriptPromise;
}

export function TossTestPaymentCard() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handlePayment = async () => {
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const prepareResponse = await fetch("/api/payments/toss/prepare", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
        body: JSON.stringify({
          amount: TOSS_TEST_AMOUNT,
        }),
      });

      const prepareData = (await prepareResponse.json()) as PrepareResponse | { message?: string };

      if (!prepareResponse.ok || !("clientKey" in prepareData)) {
        throw new Error(("message" in prepareData ? prepareData.message : undefined) ?? "결제 준비 중 오류가 발생했습니다.");
      }

      await loadTossScript();

      if (!window.TossPayments) {
        throw new Error("토스 SDK가 초기화되지 않았습니다.");
      }

      const tossPayments = window.TossPayments(prepareData.clientKey);
      const payment = tossPayments.payment({
        customerKey: prepareData.customerKey,
      });

      await payment.requestPayment({
        method: "CARD",
        amount: {
          currency: "KRW",
          value: prepareData.amount,
        },
        orderId: prepareData.orderId,
        orderName: prepareData.orderName,
        successUrl: prepareData.successUrl,
        failUrl: prepareData.failUrl,
        customerEmail: prepareData.customerEmail ?? undefined,
        customerName: prepareData.customerName ?? undefined,
        metadata: {
          source: "shop_test_payment",
          userId: prepareData.userId ?? "guest",
        },
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "결제창을 여는 중 오류가 발생했습니다.";
      setErrorMessage(message);
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mb-8 rounded-3xl border border-slategold/20 bg-slategold/10 p-6 shadow-panel">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Toss Payments</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">테스트 결제</h2>
          <p className="mt-3 max-w-2xl text-sm text-white/75">
            토스페이먼츠 카드 테스트 결제를 바로 확인할 수 있습니다. 로그인 상태면 사용자 ID로,
            비로그인 상태면 guest ID와 order ID로 결제 이력이 저장됩니다.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/10 p-4 text-sm text-white/80">
          <p>결제 금액: {TOSS_TEST_AMOUNT.toLocaleString("ko-KR")}원</p>
          <p className="mt-1 text-white/60">테스트 카드 결제창으로 이동합니다.</p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={handlePayment}
          disabled={isSubmitting}
          className="gold-button rounded-2xl px-5 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "결제창 준비 중..." : "토스 테스트 결제하기"}
        </button>
        <p className="text-xs text-white/55">토스 SDK v2 standard 문법으로 결제창을 엽니다.</p>
      </div>

      {errorMessage ? <p className="mt-4 text-sm text-rose-300">{errorMessage}</p> : null}
    </section>
  );
}
