import { PropsWithChildren } from "react";

type TiltCardProps = PropsWithChildren<{
  className?: string;
  wrapperClassName?: string;
  maxTilt?: number;
  scale?: number;
}>;

export function TiltCard({ children, className, wrapperClassName }: TiltCardProps) {
  return (
    <div className={wrapperClassName}>
      <div className={className}>{children}</div>
    </div>
  );
}
