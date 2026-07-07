import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { getCustomerKey, getTossSecretKey, GUEST_ID_COOKIE_NAME } from "@/lib/payments/toss";

export const runtime = "nodejs";

type ConfirmRequestBody = {
  amount?: number;
  orderId?: string;
  paymentKey?: string;
};

export async function POST(request: Request) {
  const tossSecretKey = getTossSecretKey();
  if (!tossSecretKey) {
    return NextResponse.json({ message: "TOSS_SECRET_KEY가 설정되지 않았습니다." }, { status: 500 });
  }

  const body = (await request.json().catch(() => ({}))) as ConfirmRequestBody;
  const amount = Number(body.amount);
  const orderId = body.orderId?.trim();
  const paymentKey = body.paymentKey?.trim();

  if (!orderId || !paymentKey || !Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json({ message: "결제 승인 요청 값이 올바르지 않습니다." }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const cookieStore = await cookies();
  const guestId = cookieStore.get(GUEST_ID_COOKIE_NAME)?.value ?? null;
  const customerKey = getCustomerKey({
    userId: user?.id,
    guestId,
  });

  const tossResponse = await fetch("https://api.tosspayments.com/v1/payments/confirm", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${tossSecretKey}:`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      paymentKey,
      orderId,
      amount,
    }),
    cache: "no-store",
  });

  const payload = await tossResponse.json().catch(() => ({}));

  if (!tossResponse.ok) {
    if (user?.id) {
      await supabase
        .from("payment_orders")
        .update({
          status: "ABORTED",
          fail_code: typeof payload?.code === "string" ? payload.code : null,
          fail_message: typeof payload?.message === "string" ? payload.message : "결제 승인에 실패했습니다.",
          metadata: payload,
        })
        .eq("order_id", orderId)
        .eq("user_id", user.id);
    } else if (guestId) {
      await supabase.from("payment_orders").upsert(
        {
          order_id: orderId,
          guest_id: guestId,
          customer_key: customerKey,
          order_name: "토스 테스트 결제",
          amount,
          currency: "KRW",
          status: "ABORTED",
          fail_code: typeof payload?.code === "string" ? payload.code : null,
          fail_message: typeof payload?.message === "string" ? payload.message : "결제 승인에 실패했습니다.",
          metadata: payload,
        },
        {
          onConflict: "order_id",
          ignoreDuplicates: true,
        },
      );
    }

    return NextResponse.json(
      {
        message: typeof payload?.message === "string" ? payload.message : "결제 승인에 실패했습니다.",
      },
      { status: tossResponse.status },
    );
  }

  const paymentRecord = {
    payment_key: paymentKey,
    method: typeof payload?.method === "string" ? payload.method : null,
    status: "DONE",
    approved_at: typeof payload?.approvedAt === "string" ? payload.approvedAt : new Date().toISOString(),
    metadata: payload,
  };

  if (user?.id) {
    const { data: updatedRows, error: updateError } = await supabase
      .from("payment_orders")
      .update(paymentRecord)
      .eq("order_id", orderId)
      .eq("user_id", user.id)
      .select("order_id");

    if (updateError) {
      return NextResponse.json({ message: "결제 주문 상태를 저장하지 못했습니다." }, { status: 500 });
    }

    if (!updatedRows?.length) {
      const { error: insertError } = await supabase.from("payment_orders").insert({
        order_id: orderId,
        user_id: user.id,
        customer_key: customerKey,
        order_name: typeof payload?.orderName === "string" ? payload.orderName : "토스 테스트 결제",
        amount,
        currency: "KRW",
        ...paymentRecord,
      });

      if (insertError) {
        return NextResponse.json({ message: "결제 승인 정보를 저장하지 못했습니다." }, { status: 500 });
      }
    }
  } else if (guestId) {
    const { error } = await supabase.from("payment_orders").upsert(
      {
        order_id: orderId,
        guest_id: guestId,
        customer_key: customerKey,
        order_name: typeof payload?.orderName === "string" ? payload.orderName : "토스 테스트 결제",
        amount,
        currency: "KRW",
        ...paymentRecord,
      },
      {
        onConflict: "order_id",
        ignoreDuplicates: true,
      },
    );

    if (error) {
      return NextResponse.json({ message: "게스트 결제 정보를 저장하지 못했습니다." }, { status: 500 });
    }
  }

  return NextResponse.json({
    amount,
    method: typeof payload?.method === "string" ? payload.method : null,
    orderId,
    orderName: typeof payload?.orderName === "string" ? payload.orderName : "토스 테스트 결제",
    paymentKey,
    receiptUrl: typeof payload?.receipt?.url === "string" ? payload.receipt.url : null,
  });
}
