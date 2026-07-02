type SimulationStageProps = {
  title: string;
  statusLabel?: string;
  conceptLabel?: string;
  children: React.ReactNode;
  hudItems?: Array<{
    label: string;
    value: string | number;
    unit?: string;
  }>;
  observation?: string;
  intensity?: "low" | "medium" | "high";
};

const intensityMap = {
  low: "from-[#cda349]/10 via-black/35 to-sky-300/5",
  medium: "from-[#cda349]/18 via-black/45 to-sky-300/10",
  high: "from-[#cda349]/25 via-black/45 to-sky-300/14",
} as const;

export function SimulationStage({
  title,
  statusLabel,
  conceptLabel,
  children,
  hudItems = [],
  observation,
  intensity = "medium",
}: SimulationStageProps) {
  return (
    <section className={`simulation-stage relative overflow-hidden border border-slategold/20 bg-gradient-to-br ${intensityMap[intensity]} p-4 sm:p-5`}>
      <div className="subtle-grid absolute inset-0 opacity-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(246,223,155,0.14),transparent_36%),radial-gradient(circle_at_bottom,rgba(120,190,255,0.08),transparent_28%)]" />
      <div className="pointer-events-none absolute inset-x-6 top-16 h-px bg-gradient-to-r from-transparent via-slategold/20 to-transparent" />

      <div className="relative z-10 mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-goldsoft/70">Simulation HUD</p>
          <h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">{title}</h3>
          {conceptLabel ? <p className="mt-2 text-sm text-white/55">{conceptLabel}</p> : null}
        </div>

        {statusLabel ? (
          <div className="rounded-full border border-slategold/25 bg-slategold/10 px-3 py-2 text-xs font-semibold text-goldsoft">
            {statusLabel}
          </div>
        ) : null}
      </div>

      {hudItems.length ? (
        <div className="relative z-10 mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {hudItems.map((item) => (
            <div key={item.label} className="depth-panel rounded-2xl p-3">
              <p className="text-xs uppercase tracking-[0.2em] text-white/45">{item.label}</p>
              <p className="mt-2 text-base font-semibold text-white">
                {item.value}
                {item.unit ?? ""}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      <div className="relative z-10">{children}</div>

      {observation ? (
        <div className="relative z-10 mt-4 rounded-2xl border border-slategold/15 bg-black/30 px-4 py-3 text-sm text-white/72">
          관찰: {observation}
        </div>
      ) : null}
    </section>
  );
}
