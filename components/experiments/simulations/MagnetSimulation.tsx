import { motion } from "framer-motion";
import { BeamLine } from "@/components/experiments/visuals/BeamLine";
import { ParticleField } from "@/components/experiments/visuals/ParticleField";
import { SimulationStage } from "@/components/experiments/simulations/SimulationStage";
import { MagnetResult } from "@/lib/simulation-utils";

type MagnetSimulationProps = {
  result: MagnetResult;
  experimentId?: string;
  displayTitle?: string;
};

export function MagnetSimulation({ result, experimentId, displayTitle }: MagnetSimulationProps) {
  const offset = result.relationship === "attract" ? 30 : -30;
  const isCompass = experimentId === "compass-magnet";

  return (
    <SimulationStage
      title={displayTitle ?? "자석의 성질 실험"}
      statusLabel={result.relationship === "attract" ? "인력" : "척력"}
      conceptLabel={
        isCompass
          ? "자기장의 방향과 극 조합에 따라 나침반 바늘과 자석의 반응이 함께 달라집니다."
          : "자기장의 방향과 극 조합에 따라 힘이 달라집니다."
      }
      observation={result.observation}
      intensity={result.strength > 80 ? "high" : result.strength > 50 ? "medium" : "low"}
      hudItems={[
        { label: "왼쪽 극", value: `${result.leftPole}극` },
        { label: "오른쪽 극", value: `${result.rightPole}극` },
        { label: "힘의 종류", value: result.relationship === "attract" ? "인력" : "척력" },
        { label: isCompass ? "바늘 반응" : "힘의 세기", value: isCompass ? `${result.strengthLabel} 변화` : result.strengthLabel },
      ]}
    >
      <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-[1.75rem] border border-white/10 bg-black/20">
        <ParticleField particleCount={14} speed={2.4} direction="left" colorVariant={isCompass ? "blue" : "gold"} className="opacity-40" />
        {isCompass ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-52 w-52 rounded-full border border-sky-200/15 bg-[radial-gradient(circle,rgba(143,211,255,0.08),transparent_64%)]">
              <div className="absolute inset-6 rounded-full border border-white/10" />
              <motion.div
                animate={{ rotate: result.relationship === "attract" ? -24 : 18 }}
                transition={{ duration: 0.8 }}
                className="absolute left-1/2 top-1/2 h-24 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70"
                style={{ transformOrigin: "center center" }}
              >
                <div className="absolute -top-3 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[10px] border-b-[18px] border-x-transparent border-b-rose-400" />
                <div className="absolute -bottom-3 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[10px] border-t-[18px] border-x-transparent border-t-sky-400" />
              </motion.div>
            </div>
          </div>
        ) : null}
        <svg viewBox="0 0 640 260" className="absolute inset-0 h-full w-full">
          {[0, 1, 2].map((index) => (
            <BeamLine
              key={index}
              d={`M ${200 - index * 18} 130 C 275 ${70 + index * 26}, 365 ${70 + index * 26}, ${440 + index * 18} 130`}
              active
              color={result.relationship === "attract" ? "rgba(246,223,155,0.72)" : "rgba(120,190,255,0.72)"}
              strokeWidth={2 + index * 0.3}
            />
          ))}
        </svg>

        <motion.div
          animate={{ x: offset, y: [0, -5, 0], rotateY: [0, 5, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, repeatType: "mirror" }}
          className="shine-sweep absolute left-14 flex h-36 w-24 items-center justify-center rounded-[1.75rem] border border-red-300/25 bg-gradient-to-br from-red-400/35 to-red-700/15 text-3xl font-bold text-white shadow-[0_22px_50px_rgba(255,80,80,0.24)]"
        >
          {result.leftPole}
        </motion.div>

        <motion.div
          animate={{ x: -offset, y: [0, -5, 0], rotateY: [0, -5, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, repeatType: "mirror" }}
          className="shine-sweep absolute right-14 flex h-36 w-24 items-center justify-center rounded-[1.75rem] border border-sky-300/25 bg-gradient-to-br from-sky-400/35 to-sky-700/15 text-3xl font-bold text-white shadow-[0_22px_50px_rgba(60,145,255,0.24)]"
        >
          {result.rightPole}
        </motion.div>
      </div>
    </SimulationStage>
  );
}
