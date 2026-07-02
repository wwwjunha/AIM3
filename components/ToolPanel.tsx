type ToolPanelProps = {
  tools: string[];
};

export function ToolPanel({ tools }: ToolPanelProps) {
  return (
    <section className="glass-panel rounded-3xl p-6 shadow-panel">
      <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Lab Tools</p>
      <h3 className="mt-2 text-xl font-semibold text-white">실험 도구 영역</h3>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {tools.map((tool) => (
          <div key={tool} className="rounded-2xl border border-white/10 bg-black/25 p-4 text-white/80">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-slategold/30 bg-slategold/10 text-goldsoft">
              ⬡
            </div>
            <p className="font-medium">{tool}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
