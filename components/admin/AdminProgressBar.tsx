"use client";

type AdminProgressBarProps = {
  value: number;
  label?: string;
  tone?: "gold" | "blue" | "orange";
};

export function AdminProgressBar({ value, label, tone = "gold" }: AdminProgressBarProps) {
  const palette =
    tone === "blue"
      ? "from-sky-400 to-cyan-300"
      : tone === "orange"
        ? "from-orange-400 to-amber-300"
        : "from-[#f6df9b] to-[#cda349]";

  return (
    <div>
      {label ? (
        <div className="mb-2 flex justify-between text-sm text-white/68">
          <span>{label}</span>
          <span>{value}%</span>
        </div>
      ) : null}
      <div className="h-3 overflow-hidden rounded-full bg-white/10">
        <div className={`h-full rounded-full bg-gradient-to-r ${palette}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  );
}
