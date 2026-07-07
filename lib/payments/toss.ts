export const TOSS_TEST_AMOUNT = 1000;
export const TOSS_TEST_ORDER_NAME = "토스 테스트 결제";
export const GUEST_ID_COOKIE_NAME = "guest_payment_id";

export function getTossClientKey() {
  return process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY ?? "";
}

export function getTossSecretKey() {
  return process.env.TOSS_SECRET_KEY ?? "";
}

export function createOrderId() {
  const timestamp = Date.now().toString(36);
  const random = crypto.randomUUID().replace(/-/g, "").slice(0, 20);
  return `order_${timestamp}_${random}`.slice(0, 64);
}

export function createGuestId() {
  return `guest_${crypto.randomUUID().replace(/-/g, "")}`.slice(0, 48);
}

export function getCustomerKey(input: { userId?: string | null; guestId?: string | null }) {
  if (input.userId) {
    return `user_${input.userId}`.slice(0, 50);
  }

  if (input.guestId) {
    return input.guestId.slice(0, 50);
  }

  return `guest_${crypto.randomUUID().replace(/-/g, "")}`.slice(0, 50);
}

export function getRequestOrigin(headers: Headers) {
  const explicitOrigin = headers.get("origin");
  if (explicitOrigin) {
    return explicitOrigin;
  }

  const forwardedHost = headers.get("x-forwarded-host");
  const host = forwardedHost ?? headers.get("host");
  const forwardedProto = headers.get("x-forwarded-proto") ?? "https";

  if (host) {
    return `${forwardedProto}://${host}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}
