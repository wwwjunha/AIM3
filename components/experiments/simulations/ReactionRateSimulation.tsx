import { motion } from "framer-motion";
import { BeakerVisual } from "@/components/experiments/visuals/BeakerVisual";
import { GaugeMeter } from "@/components/experiments/visuals/GaugeMeter";
import { SimulationStage } from "@/components/experiments/simulations/SimulationStage";
import { ReactionRateResult } from "@/lib/simulation-utils";

type ReactionRateSimulationProps = {
  result: ReactionRateResult;
  experimentId?: string;
  displayTitle?: string;
};

export function ReactionRateSimulation({ result, experimentId, displayTitle }: ReactionRateSimulationProps) {
  const bubbleIntensity = result.classification === "빠른 반응" ? 95 : result.classification === "보통 반응" ? 62 : 32;
  const isTablet = experimentId === "tablet-dissolve";

  return (
    <SimulationStage
      title={displayTitle ?? "화학 반응 속도 실험"}
      statusLabel={result.classification}
      conceptLabel={isTablet ? "발포정은 온도와 농도 조건이 달라지면 거품 생성 속도도 크게 달라집니다." : "조건에 따라 입자 충돌과 거품 생성 속도가 달라집니다."}
      observation={result.observation}
      intensity={result.classification === "빠른 반응" ? "high" : result.classification === "보통 반응" ? "medium" : "low"}
      hudItems={[
        { label: "반응 속도", value: result.rate },
        { label: "분류", value: result.classification },
        { label: "거품 세기", value: bubbleIntensity, unit: "%" },
      ]}
    >
      <div className="grid gap-5 lg:grid-cols-[0.8fr_0.45fr]">
        <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-[1.75rem] border border-white/10 bg-black/20">
          {isTablet ? (
            <motion.div
              animate={{ y: result.classification === "빠른 반응" ? [0, 42, 32] : [0, 18, 14] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="absolute top-10 z-20 h-10 w-10 rounded-full border border-cyan-100/25 bg-gradient-to-br from-white/90 to-cyan-200/70"
            />
          ) : null}
          <BeakerVisual
            liquidColor={
              isTablet
                ? "linear-gradient(180deg, rgba(135,224,255,0.88), rgba(38,132,214,0.8))"
                : "linear-gradient(180deg, rgba(243,212,135,0.88), rgba(110,76,20,0.8))"
            }
            fillLevel={58}
            bubbles
            steam={result.classification === "빠른 반응"}
            glow
            colorVariant={isTablet ? "water" : "gold"}
          />
        </div>

        <div className="space-y-4">
          <GaugeMeter label="반응 속도" value={Math.min(100, result.rate * 5)} variant="gold" />
          <GaugeMeter label="거품 강도" value={bubbleIntensity} variant="cool" />
        </div>
      </div>
    </SimulationStage>
  );
}
