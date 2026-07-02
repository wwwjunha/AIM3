import { motion } from "framer-motion";
import { SimulationStage } from "@/components/experiments/simulations/SimulationStage";
import { DensityResult } from "@/lib/simulation-utils";

type DensitySimulationProps = {
  result: DensityResult;
  hasDropped: boolean;
  experimentId?: string;
  displayTitle?: string;
};

export function DensitySimulation({ result, hasDropped, experimentId, displayTitle }: DensitySimulationProps) {
  const targetY = result.buoyancyResult === "float" ? 88 : result.buoyancyResult === "neutral" ? 136 : 194;
  const isEgg = experimentId === "floating-egg";

  return (
    <SimulationStage
      title={displayTitle ?? "밀도 측정 실험"}
      statusLabel={result.buoyancyLabel}
      conceptLabel={isEgg ? "소금물 농도와 밀도가 바뀌면 달걀의 위치도 달라집니다." : "물체의 밀도와 물의 밀도를 비교해 뜨고 가라앉는 결과를 봅니다."}
      observation={result.observation}
      intensity={result.buoyancyResult === "sink" ? "medium" : "high"}
      hudItems={[
        { label: "질량", value: result.mass, unit: "g" },
        { label: "부피", value: result.volume, unit: "cm³" },
        { label: "밀도", value: result.density, unit: "g/cm³" },
        { label: "결과", value: result.buoyancyLabel },
      ]}
    >
      <div className="flex min-h-[340px] flex-col items-center justify-center gap-6">
        <div className="simulation-stage relative h-72 w-56 border border-slategold/20">
          <div className="depth-glow" />
          <div className="absolute inset-x-4 bottom-4 top-16 rounded-b-[2.2rem] rounded-t-xl bg-gradient-to-b from-[#a7e2ff] via-[#54a7ff] to-[#225cbb] opacity-82 shadow-[inset_0_12px_30px_rgba(255,255,255,0.18)]" />
          {isEgg ? (
            <div className="absolute inset-x-7 top-10 flex justify-between text-xs text-white/50">
              <span>소금</span>
              <span>물</span>
            </div>
          ) : null}
          <motion.div
            animate={{ y: hasDropped ? targetY : 0, rotateX: hasDropped ? [0, 8, 0] : 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className={`shine-sweep absolute left-1/2 top-10 -translate-x-1/2 border border-slategold/30 shadow-[0_16px_40px_rgba(0,0,0,0.28)] ${
              isEgg
                ? "h-16 w-12 rounded-[48%_48%_44%_44%/56%_56%_42%_42%] bg-gradient-to-br from-white/95 to-[#f0dca8]/75"
                : "h-14 w-14 rounded-2xl bg-gradient-to-br from-slategold/30 to-black/25"
            }`}
            style={{ transformStyle: "preserve-3d" }}
          />
          <div className="simulation-floor" />
        </div>

        <div className="rounded-full border border-slategold/25 bg-slategold/10 px-4 py-2 text-sm text-goldsoft">
          결과: {result.buoyancyLabel}
        </div>
      </div>
    </SimulationStage>
  );
}
