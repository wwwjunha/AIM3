import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import {
  createGuestId,
  createOrderId,
  getCustomerKey,
  getRequestOrigin,
  getTossClientKey,
  GUEST_ID_COOKIE_NAME,
  TOSS_TEST_ORDER_NAME,
} from "@/lib/payments/toss";

type PrepareRequestBody = {
  amount?: number;
  orderName?: string;
};

export async function POST(request: Request) {
  const tossClientKey = getTossClientKey();
  if (!tossClientKey) {
    return NextResponse.json({ message: "NEXT_PUBLIC_TOSS_CLIENT_KEY가 설정되지 않았습니다." }, { status: 500 });
  }

  const body = (await request.json().catch(() => ({}))) as PrepareRequestBody;
  const amount = Number.isInteger(body.amount) && (body.amount ?? 0) > 0 ? body.amount! : 1000;
  const orderName = body.orderName?.trim() ? body.orderName.trim() : TOSS_TEST_ORDER_NAME;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const cookieStore = await cookies();
  const existingGuestId = cookieStore.get(GUEST_ID_COOKIE_NAME)?.value ?? null;
  const guestId = user ? null : existingGuestId ?? createGuestId();
  const customerKey = getCustomerKey({
    userId: user?.id,
    guestId,
  });
  const orderId = createOrderId();
  const origin = getRequestOrigin(request.headers);
  const failUrl = new URL("/payments/toss/fail", origin);
  failUrl.searchParams.set("orderId", orderId);
  failUrl.searchParams.set("amount", String(amount));
  failUrl.searchParams.set("orderName", orderName);

  if (guestId) {
    failUrl.searchParams.set("guestId", guestId);
  }

  if (user?.id) {
    const { error } = await supabase.from("payment_orders").insert({
      order_id: orderId,
      user_id: user.id,
      customer_key: customerKey,
      order_name: orderName,
      amount,
      currency: "KRW",
      status: "READY",
      metadata: {
        source: "shop_test_payment",
      },
    });

    if (error) {
      return NextResponse.json({ message: "결제 주문 정보를 저장하지 못했습니다." }, { status: 500 });
    }
  }

  const response = NextResponse.json({
    amount,
    clientKey: tossClientKey,
    customerEmail: user?.email ?? null,
    customerKey,
    customerName: user?.email?.split("@")[0] ?? null,
    failUrl: failUrl.toString(),
    orderId,
    orderName,
    successUrl: `${origin}/payments/toss/success`,
    userId: user?.id ?? null,
  });

  if (guestId) {
    response.cookies.set(GUEST_ID_COOKIE_NAME, guestId, {
      httpOnly: true,
      sameSite: "lax",
      secure: origin.startsWith("https://"),
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }

  return response;
}
