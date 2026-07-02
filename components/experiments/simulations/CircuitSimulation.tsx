import { motion } from "framer-motion";
import { GaugeMeter } from "@/components/experiments/visuals/GaugeMeter";
import { ParticleField } from "@/components/experiments/visuals/ParticleField";
import { SimulationStage } from "@/components/experiments/simulations/SimulationStage";
import { CircuitResult } from "@/lib/simulation-utils";

type CircuitSimulationProps = {
  result: CircuitResult;
  experimentId?: string;
  displayTitle?: string;
};

export function CircuitSimulation({ result, experimentId, displayTitle }: CircuitSimulationProps) {
  const brightness = Math.round(result.brightness);
  const overloaded = result.current > 4;
  const isTraffic = experimentId === "traffic-light-circuit";

  return (
    <SimulationStage
      title={displayTitle ?? "전기 회로 실험"}
      statusLabel={result.current > 0 ? (isTraffic ? "신호 흐름" : "전류 흐름 감지") : "회로 정지"}
      conceptLabel={
        isTraffic
          ? "전압과 저항을 조절하면 신호등 램프의 밝기와 안정성이 함께 달라집니다."
          : "전압, 저항, 전류의 관계가 회로에서 바로 드러납니다."
      }
      observation={result.observation}
      intensity={overloaded ? "high" : result.current > 0 ? "medium" : "low"}
      hudItems={[
        { label: "전류", value: result.current, unit: "A" },
        { label: "밝기", value: brightness, unit: "%" },
        { label: "상태", value: overloaded ? "과열 주의" : result.current > 0 ? "안정" : "OFF" },
      ]}
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_0.38fr]">
        <div className="relative h-[280px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-black/25">
          {result.current > 0 ? <ParticleField particleCount={16} speed={1.2} direction="right" colorVariant="gold" className="opacity-75" /> : null}
          <div className="absolute left-8 top-1/2 h-20 w-16 -translate-y-1/2 rounded-2xl border border-slategold/30 bg-gradient-to-b from-slategold/30 to-black/30" />
          <div className="absolute left-10 top-[calc(50%-12px)] text-xs text-goldsoft">배터리</div>

          <div className="absolute left-24 top-1/2 h-[3px] w-[56%] -translate-y-1/2 bg-gradient-to-r from-white/10 via-goldsoft/30 to-white/10" />
          <div className="absolute left-24 top-10 h-[calc(50%-40px)] w-[3px] bg-gradient-to-b from-white/10 to-goldsoft/25" />
          <div className="absolute right-24 top-10 h-[calc(50%-40px)] w-[3px] bg-gradient-to-b from-white/10 to-goldsoft/25" />
          <div className="absolute left-24 bottom-10 h-[calc(50%-40px)] w-[3px] bg-gradient-to-t from-white/10 to-goldsoft/25" />
          <div className="absolute right-24 bottom-10 h-[calc(50%-40px)] w-[3px] bg-gradient-to-t from-white/10 to-goldsoft/25" />
          <div className="absolute left-24 bottom-10 h-[3px] w-[56%] bg-gradient-to-r from-white/10 via-goldsoft/30 to-white/10" />

          {isTraffic ? (
            <div className="absolute right-12 top-1/2 flex -translate-y-1/2 flex-col gap-4 rounded-[2rem] border border-white/10 bg-black/35 p-4">
              {[
                { color: "from-rose-300 to-rose-500", active: brightness > 66, label: "R" },
                { color: "from-amber-200 to-amber-400", active: brightness > 40, label: "Y" },
                { color: "from-lime-300 to-emerald-500", active: brightness > 20, label: "G" },
              ].map((light) => (
                <motion.div
                  key={light.label}
                  animate={{ scale: light.active ? [1, 1.04, 1] : 1 }}
                  transition={{ repeat: Infinity, duration: 1.8 }}
                  className={`flex h-14 w-14 items-center justify-center rounded-full border border-white/15 text-xs font-bold text-white ${
                    light.active ? `bg-gradient-to-br ${light.color} shadow-[0_0_30px_rgba(255,220,130,0.28)]` : "bg-white/10"
                  }`}
                >
                  {light.label}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="absolute right-9 top-1/2 -translate-y-1/2">
              <motion.div
                animate={{
                  boxShadow: result.brightness > 0 ? "0 0 60px rgba(246,223,155,0.72)" : "0 0 0 rgba(0,0,0,0)",
                  scale: result.brightness > 0 ? [1, 1.05, 1] : 1,
                }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="relative flex h-24 w-24 items-center justify-center rounded-full border border-slategold/30 text-sm text-white"
                style={{
                  background:
                    result.brightness > 0
                      ? `radial-gradient(circle, rgba(246,223,155,${Math.max(0.22, result.brightness / 110)}) 0%, rgba(246,223,155,0.08) 65%, rgba(255,255,255,0.02) 100%)`
                      : "rgba(255,255,255,0.06)",
                }}
              >
                전구
              </motion.div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <GaugeMeter label="전류" value={Math.min(100, result.current * 20)} variant="gold" />
          <GaugeMeter label={isTraffic ? "램프 밝기" : "밝기"} value={brightness} variant="cool" />
          <GaugeMeter label="과부하 위험" value={Math.min(100, Math.round(result.current * 18))} variant={overloaded ? "warning" : "gold"} />
        </div>
      </div>
    </SimulationStage>
  );
}
