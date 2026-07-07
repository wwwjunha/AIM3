import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { getCustomerKey, GUEST_ID_COOKIE_NAME } from "@/lib/payments/toss";

type FailRequestBody = {
  amount?: number;
  code?: string;
  message?: string;
  orderId?: string;
  orderName?: string;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as FailRequestBody;
  const orderId = body.orderId?.trim();

  if (!orderId) {
    return NextResponse.json({ message: "주문번호가 없습니다." }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const cookieStore = await cookies();
  const guestId = cookieStore.get(GUEST_ID_COOKIE_NAME)?.value ?? null;
  const fallbackGuestId = request.headers.get("x-guest-id");
  const resolvedGuestId = guestId ?? fallbackGuestId ?? null;
  const customerKey = getCustomerKey({
    userId: user?.id,
    guestId: resolvedGuestId,
  });
  const amount = Number.isFinite(Number(body.amount)) ? Number(body.amount) : 1000;
  const orderName = body.orderName?.trim() || "토스 테스트 결제";

  if (user?.id) {
    await supabase
      .from("payment_orders")
      .update({
        status: "ABORTED",
        fail_code: body.code ?? null,
        fail_message: body.message ?? "결제가 취소되었거나 실패했습니다.",
        metadata: {
          source: "fail_redirect",
        },
      })
      .eq("order_id", orderId)
      .eq("user_id", user.id);
  } else if (resolvedGuestId) {
    await supabase.from("payment_orders").upsert(
      {
        order_id: orderId,
        guest_id: resolvedGuestId,
        customer_key: customerKey,
        order_name: orderName,
        amount,
        currency: "KRW",
        status: "ABORTED",
        fail_code: body.code ?? null,
        fail_message: body.message ?? "결제가 취소되었거나 실패했습니다.",
        metadata: {
          source: "fail_redirect",
        },
      },
      {
        onConflict: "order_id",
        ignoreDuplicates: true,
      },
    );
  }

  return NextResponse.json({ ok: true });
}
