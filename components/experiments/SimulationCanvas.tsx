import { TiltCard } from "@/components/interactive/TiltCard";

type SimulationCanvasProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  variant?: "default" | "remix";
  badgeText?: string;
};

export function SimulationCanvas({
  title,
  subtitle,
  children,
  variant = "default",
  badgeText,
}: SimulationCanvasProps) {
  const isRemix = variant === "remix";

  return (
    <TiltCard wrapperClassName="[perspective:1700px]" maxTilt={4} scale={1.006}>
      <section
        className={`glass-panel rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top,rgba(248,223,154,0.08),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(143,211,255,0.1),transparent_28%)] p-6 shadow-panel ${isRemix ? "remix-canvas" : ""}`}
      >
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Magic Stage</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{title}</h2>
          </div>
          <div className="flex flex-col items-end gap-2">
            {badgeText ? (
              <span className="rounded-full border border-slategold/30 bg-slategold/10 px-3 py-1 text-xs font-semibold text-goldsoft">
                {badgeText}
              </span>
            ) : null}
            <p className="max-w-xs text-right text-sm leading-6 text-white/55">{subtitle}</p>
          </div>
        </div>

        <div
          className={`rounded-[1.75rem] border p-4 sm:p-6 ${
            isRemix
              ? "border-[#8fd3ff]/20 bg-[radial-gradient(circle_at_top_left,rgba(143,211,255,0.12),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(246,223,155,0.08),transparent_30%),rgba(0,0,0,0.32)]"
              : "border-slategold/15 bg-black/30"
          }`}
        >
          {children}
        </div>
      </section>
    </TiltCard>
  );
}
