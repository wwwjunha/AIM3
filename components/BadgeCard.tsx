type BadgeCardProps = {
  title: string;
  subtitle: string;
};

export function BadgeCard({ title, subtitle }: BadgeCardProps) {
  return (
    <div className="glass-panel rounded-2xl p-4 shadow-panel">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-slategold/40 bg-slategold/10 text-lg text-goldsoft">
        ★
      </div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-1 text-sm text-white/65">{subtitle}</p>
    </div>
  );
}
