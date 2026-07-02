import { TiltCard } from "@/components/interactive/TiltCard";

type ControlPanelProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export function ControlPanel({ title, description, children }: ControlPanelProps) {
  return (
    <TiltCard wrapperClassName="[perspective:1500px]" maxTilt={4} scale={1.005}>
      <section className="glass-panel rounded-3xl border border-[#f7d98b]/15 bg-[radial-gradient(circle_at_top_right,rgba(247,217,139,0.12),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(143,211,255,0.08),transparent_32%)] p-6 shadow-panel">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Quest Console</p>
          <span className="rounded-full border border-slategold/25 bg-slategold/10 px-3 py-1 text-xs font-semibold text-goldsoft">
            조작 미션
          </span>
        </div>
        <h2 className="mt-2 text-2xl font-semibold text-white">{title}</h2>
        <p className="mt-3 text-sm leading-6 text-white/65">{description}</p>
        <div className="mt-6 space-y-5">{children}</div>
      </section>
    </TiltCard>
  );
}
