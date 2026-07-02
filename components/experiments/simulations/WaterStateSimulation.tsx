import { motion } from "framer-motion";
import { BeakerVisual } from "@/components/experiments/visuals/BeakerVisual";
import { ParticleField } from "@/components/experiments/visuals/ParticleField";
import { SimulationStage } from "@/components/experiments/simulations/SimulationStage";
import { WaterResult } from "@/lib/simulation-utils";

type WaterStateSimulationProps = {
  result: WaterResult;
  experimentId?: string;
  displayTitle?: string;
};

export function WaterStateSimulation({ result, experimentId, displayTitle }: WaterStateSimulationProps) {
  const temperature = Number(result.metrics[0]?.value.replace(/[^\d.-]/g, "") ?? 0);
  const isIceCream = experimentId === "ice-cream-freeze";
  const energy = result.phase === "ice" ? "낮음" : result.phase === "liquid" ? "보통" : "높음";

  if (isIceCream) {
    const textureLabel = result.phase === "ice" ? "단단함" : result.phase === "liquid" ? "부드러운 베이스" : "녹는 상태";

    return (
      <SimulationStage
        title={displayTitle ?? "아이스크림 얼리기 실험"}
        statusLabel={textureLabel}
        conceptLabel="냉각이 강해질수록 액상 베이스가 굳고, 덜 차가우면 천천히 녹는 상태로 보입니다."
        observation={result.observation}
        intensity={result.phase === "ice" ? "high" : "medium"}
        hudItems={[
          { label: "현재 온도", value: temperature, unit: "°C" },
          { label: "질감", value: textureLabel },
          { label: "분자 운동", value: energy },
          { label: "권장 구간", value: "-5°C 이하" },
        ]}
      >
        <div className="relative min-h-[320px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(183,232,255,0.18),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-6">
          <ParticleField particleCount={10} speed={2.8} direction="down" colorVariant="ice" className="opacity-45" />
          <div className="absolute inset-x-10 bottom-6 h-8 rounded-full bg-cyan-100/10 blur-xl" />
          <div className="mx-auto flex h-[250px] w-[210px] flex-col items-center justify-end">
            <div className="relative h-28 w-40 rounded-t-[2.4rem] rounded-b-[1.6rem] border border-amber-100/20 bg-gradient-to-b from-[#fff5df]/80 to-[#d0a04d]/65 shadow-[0_30px_60px_rgba(0,0,0,0.25)]">
              <motion.div
                animate={{ y: result.phase === "ice" ? [0, -1, 0] : [0, 2, 0] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="absolute inset-x-5 bottom-4 rounded-[1.4rem] border border-white/20 bg-gradient-to-b from-sky-100/75 via-sky-200/55 to-sky-400/40"
                style={{ top: result.phase === "ice" ? "18%" : result.phase === "liquid" ? "30%" : "42%" }}
              />
              {result.phase !== "steam" ? (
                <div className="absolute -top-8 left-1/2 flex -translate-x-1/2 gap-2">
                  {[0, 1, 2].map((item) => (
                    <motion.div
                      key={item}
                      animate={{ y: [0, -3, 0], rotate: [0, item % 2 === 0 ? 4 : -4, 0] }}
                      transition={{ duration: 2 + item * 0.2, repeat: Infinity }}
                      className={`h-12 w-12 rounded-full border border-white/25 ${
                        result.phase === "ice"
                          ? "bg-gradient-to-br from-white/95 to-cyan-200/75"
                          : "bg-gradient-to-br from-[#fff6db] to-[#ffd18f]"
                      } shadow-[0_12px_24px_rgba(0,0,0,0.18)]`}
                    />
                  ))}
                </div>
              ) : null}
            </div>
            <div className="h-24 w-16 rounded-b-[2.5rem] bg-gradient-to-b from-[#d9a34a] to-[#8d5724] shadow-[0_20px_40px_rgba(0,0,0,0.25)]" />
          </div>
        </div>
      </SimulationStage>
    );
  }

  return (
    <SimulationStage
      title={displayTitle ?? "물의 상태 변화 실험"}
      statusLabel={result.phaseLabel}
      conceptLabel="온도에 따라 분자 운동과 상태가 달라집니다."
      observation={result.observation}
      intensity={result.phase === "steam" ? "high" : result.phase === "ice" ? "low" : "medium"}
      hudItems={[
        { label: "현재 온도", value: temperature, unit: "°C" },
        { label: "현재 상태", value: result.phaseLabel },
        { label: "분자 운동", value: energy },
        { label: "기준 변화", value: "0°C / 100°C" },
      ]}
    >
      <div className="flex min-h-[320px] items-center justify-center">
        <BeakerVisual
          liquidColor={
            result.phase === "ice"
              ? "linear-gradient(180deg, rgba(206,243,255,0.22), rgba(126,208,255,0.18))"
              : result.phase === "liquid"
                ? "linear-gradient(180deg, rgba(144,220,255,0.82), rgba(42,105,255,0.6))"
                : "linear-gradient(180deg, rgba(182,220,255,0.4), rgba(240,248,255,0.12))"
          }
          fillLevel={result.phase === "steam" ? 38 : 54}
          bubbles={result.phase !== "ice"}
          steam={result.phase === "steam"}
          solids={result.phase === "ice"}
          glow
          colorVariant={result.phase === "ice" ? "ice" : result.phase === "steam" ? "steam" : "water"}
        />
      </div>
    </SimulationStage>
  );
}
