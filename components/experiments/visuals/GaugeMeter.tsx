type GaugeMeterProps = {
  label: string;
  value: number;
  max?: number;
  variant?: "gold" | "warning" | "cool";
};

const variantMap = {
  gold: "from-goldsoft to-[#b9872f]",
  warning: "from-orange-400 to-rose-500",
  cool: "from-sky-300 to-cyan-500",
} as const;

export function GaugeMeter({ label, value, max = 100, variant = "gold" }: GaugeMeterProps) {
  const percent = Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <div className="depth-panel rounded-2xl p-4">
      <div className="mb-2 flex items-center justify-between text-sm text-white/65">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${variantMap[variant]} transition-all duration-500`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
