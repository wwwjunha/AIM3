import { FailContent } from "./FailContent";

type FailPageProps = {
  searchParams?: {
    amount?: string;
    code?: string;
    guestId?: string;
    message?: string;
    orderId?: string;
    orderName?: string;
  };
};

export default function TossPaymentFailPage({ searchParams }: FailPageProps) {
  return (
    <FailContent
      amount={searchParams?.amount ? Number(searchParams.amount) : undefined}
      code={searchParams?.code}
      guestId={searchParams?.guestId}
      message={searchParams?.message}
      orderId={searchParams?.orderId}
      orderName={searchParams?.orderName}
    />
  );
}
