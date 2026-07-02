import { motion } from "framer-motion";
import { BeamLine } from "@/components/experiments/visuals/BeamLine";
import { SimulationStage } from "@/components/experiments/simulations/SimulationStage";
import { ReflectionResult } from "@/lib/simulation-utils";

type LightReflectionSimulationProps = {
  result: ReflectionResult;
  hasBeam: boolean;
  experimentId?: string;
  displayTitle?: string;
};

export function LightReflectionSimulation({
  result,
  hasBeam,
  experimentId,
  displayTitle,
}: LightReflectionSimulationProps) {
  const isMaze = experimentId === "mirror-maze";
  const mirrorPath = result.mirrorType === "horizontal" ? "M 130 170 L 510 170" : "M 240 240 L 420 80";
  const incomingPath = isMaze ? "M 100 60 L 240 150" : "M 160 40 L 320 170";
  const reflectedPath = isMaze
    ? result.mirrorType === "horizontal"
      ? "M 240 150 L 500 110"
      : "M 240 150 L 460 220"
    : result.mirrorType === "horizontal"
      ? "M 320 170 L 470 70"
      : "M 320 170 L 470 210";

  return (
    <SimulationStage
      title={displayTitle ?? "빛의 반사 실험"}
      statusLabel={hasBeam ? (isMaze ? "경로 계산" : "광선 활성") : "대기 중"}
      conceptLabel={
        isMaze
          ? "거울 미로에서는 반사 규칙을 이용해 목표 지점까지 빛의 길을 설계합니다."
          : "입사각과 반사각은 같은 크기로 반사됩니다."
      }
      observation={result.observation}
      intensity={hasBeam ? "high" : "low"}
      hudItems={[
        { label: "입사각", value: result.incidenceAngle, unit: "°" },
        { label: "반사각", value: result.reflectionAngle, unit: "°" },
        { label: "거울", value: result.mirrorLabel },
        { label: isMaze ? "목표 상태" : "광선 상태", value: hasBeam ? "도달 중" : "준비" },
      ]}
    >
      <div className="rounded-[1.75rem] border border-white/10 bg-black/25 p-4">
        <svg viewBox="0 0 640 280" className="h-[280px] w-full">
          {Array.from({ length: 7 }).map((_, index) => (
            <line
              key={`grid-x-${index}`}
              x1={60 + index * 80}
              y1="28"
              x2={60 + index * 80}
              y2="248"
              stroke={isMaze ? "rgba(143,211,255,0.08)" : "rgba(255,255,255,0.06)"}
              strokeWidth="1"
            />
          ))}
          {Array.from({ length: 4 }).map((_, index) => (
            <line
              key={`grid-y-${index}`}
              x1="60"
              y1={58 + index * 48}
              x2="580"
              y2={58 + index * 48}
              stroke={isMaze ? "rgba(246,223,155,0.06)" : "rgba(255,255,255,0.05)"}
              strokeWidth="1"
            />
          ))}

          {isMaze ? <rect x="470" y="88" width="56" height="56" rx="16" fill="rgba(143,211,255,0.14)" stroke="rgba(143,211,255,0.45)" /> : null}
          {isMaze ? <circle cx="498" cy="116" r="12" fill="rgba(246,223,155,0.65)" /> : null}
          {isMaze ? <path d="M 330 190 L 430 190" stroke="rgba(255,255,255,0.78)" strokeWidth="9" strokeLinecap="round" /> : null}
          <path d={mirrorPath} stroke="rgba(255,255,255,0.78)" strokeWidth="10" strokeLinecap="round" />
          <BeamLine d={incomingPath} active={hasBeam} color="rgba(246,223,155,0.95)" strokeWidth={6} />
          <BeamLine d={reflectedPath} active={hasBeam} color={isMaze ? "rgba(143,211,255,0.95)" : "rgba(255,200,110,0.98)"} strokeWidth={6} />

          <motion.circle
            cx={isMaze ? 240 : 320}
            cy={isMaze ? 150 : 170}
            r="10"
            fill="rgba(246,223,155,0.98)"
            animate={{ scale: hasBeam ? [1, 1.35, 1] : 1 }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          />
        </svg>
      </div>
    </SimulationStage>
  );
}
