import { BeakerVisual } from "@/components/experiments/visuals/BeakerVisual";
import { GaugeMeter } from "@/components/experiments/visuals/GaugeMeter";
import { SimulationStage } from "@/components/experiments/simulations/SimulationStage";
import { PHResult } from "@/lib/simulation-utils";

type PHSimulationProps = {
  result: PHResult;
  experimentId?: string;
  displayTitle?: string;
};

export function PHSimulation({ result, experimentId, displayTitle }: PHSimulationProps) {
  const isCabbage = experimentId === "cabbage-indicator";

  return (
    <SimulationStage
      title={displayTitle ?? "산성과 염기성 실험"}
      statusLabel={result.stateLabel}
      conceptLabel={
        isCabbage ? "양배추 지시약은 용액의 성질에 따라 보라, 붉은빛, 푸른빛 계열로 달라집니다." : "pH 값과 지시약 색 변화를 함께 관찰합니다."
      }
      observation={result.observation}
      intensity={result.ph <= 3 || result.ph >= 10 ? "high" : "medium"}
      hudItems={[
        { label: "pH", value: result.ph },
        { label: "분류", value: result.stateLabel },
        { label: "지시약", value: result.ph < 7 ? "산성 반응" : result.ph > 7 ? "염기성 반응" : "중성" },
      ]}
    >
      <div className="grid gap-5 lg:grid-cols-[0.8fr_0.45fr]">
        <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-[1.75rem] border border-white/10 bg-black/20">
          {isCabbage ? (
            <div className="relative flex w-full items-center justify-center gap-8">
              <div className="absolute left-6 top-6 rounded-full border border-emerald-300/20 bg-emerald-200/10 px-3 py-1 text-xs text-emerald-100">자연 지시약</div>
              <div className="absolute right-10 top-8 h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(190,118,255,0.25),transparent_68%)]" />
              <div className="absolute left-10 bottom-10 flex gap-2">
                {[0, 1, 2].map((leaf) => (
                  <div key={leaf} className="h-10 w-6 rounded-full bg-gradient-to-b from-emerald-200/65 to-emerald-500/30" style={{ transform: `rotate(${leaf === 1 ? 0 : leaf === 0 ? -22 : 22}deg)` }} />
                ))}
              </div>
              <BeakerVisual liquidColor={result.color} fillLevel={58} bubbles={false} steam={false} glow colorVariant={result.ph < 7 ? "gold" : result.ph > 7 ? "violet" : "water"} />
            </div>
          ) : (
            <div className="flex min-h-[300px] items-center justify-center">
              <BeakerVisual liquidColor={result.color} fillLevel={58} bubbles={false} steam={false} glow colorVariant={result.ph < 7 ? "gold" : result.ph > 7 ? "violet" : "water"} />
            </div>
          )}
        </div>

        <div className="space-y-4">
          <GaugeMeter label="산성도" value={Math.max(0, 100 - result.ph * 10)} variant="warning" />
          <GaugeMeter label="염기성도" value={Math.min(100, result.ph * 9)} variant="cool" />
        </div>
      </div>
    </SimulationStage>
  );
}
