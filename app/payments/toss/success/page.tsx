import { SuccessContent } from "./SuccessContent";

type SuccessPageProps = {
  searchParams?: {
    amount?: string;
    orderId?: string;
    paymentKey?: string;
  };
};

export default function TossPaymentSuccessPage({ searchParams }: SuccessPageProps) {
  return (
    <SuccessContent
      amount={Number(searchParams?.amount)}
      orderId={searchParams?.orderId ?? ""}
      paymentKey={searchParams?.paymentKey ?? ""}
    />
  );
}
