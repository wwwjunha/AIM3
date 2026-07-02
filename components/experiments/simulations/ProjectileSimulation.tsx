import { motion } from "framer-motion";
import { SimulationStage } from "@/components/experiments/simulations/SimulationStage";
import { ProjectileResult } from "@/lib/simulation-utils";

type ProjectileSimulationProps = {
  result: ProjectileResult;
  experimentId?: string;
  displayTitle?: string;
};

export function ProjectileSimulation({ result, experimentId, displayTitle }: ProjectileSimulationProps) {
  const maxHeightMetric = result.metrics.find((metric) => metric.label.includes("최고"))?.value ?? "-";
  const timeMetric = result.metrics.find((metric) => metric.label.includes("비행"))?.value ?? "-";
  const isSoccer = experimentId === "soccer-free-kick";

  return (
    <SimulationStage
      title={displayTitle ?? "포물선 운동 실험"}
      statusLabel={isSoccer ? "free-kick live" : "trajectory live"}
      conceptLabel={isSoccer ? "축구공도 발사각과 속도, 중력의 영향을 받아 포물선 궤적을 그립니다." : "발사각, 속도, 중력이 포물선 궤적을 만듭니다."}
      observation={result.observation}
      intensity="high"
      hudItems={[
        { label: "발사각", value: result.angle, unit: "°" },
        { label: "도달 거리", value: result.distance, unit: "m" },
        { label: "비행 시간", value: timeMetric },
        { label: "최고 높이", value: maxHeightMetric },
      ]}
    >
      <div className="rounded-[1.75rem] border border-white/10 bg-black/25 p-4">
        <svg viewBox="0 0 620 300" className="h-[280px] w-full">
          {isSoccer ? <rect x="20" y="250" width="580" height="18" fill="rgba(86,180,105,0.18)" /> : null}
          {Array.from({ length: 8 }).map((_, index) => (
            <line key={`vx-${index}`} x1={40 + index * 70} y1="20" x2={40 + index * 70} y2="260" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          ))}
          {Array.from({ length: 5 }).map((_, index) => (
            <line key={`hy-${index}`} x1="40" y1={40 + index * 44} x2="600" y2={40 + index * 44} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          ))}

          {isSoccer ? (
            <>
              <rect x="520" y="150" width="58" height="88" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="5" />
              <line x1="520" y1="150" x2="520" y2="238" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
              <line x1="549" y1="150" x2="549" y2="238" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            </>
          ) : (
            <ellipse cx="300" cy="264" rx="220" ry="26" fill="rgba(246,223,155,0.08)" className="orbital-ring" />
          )}

          <line x1="20" y1="260" x2="600" y2="260" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
          <path d={result.pathD} fill="none" stroke={isSoccer ? "rgba(143,211,255,0.92)" : "rgba(246,223,155,0.9)"} strokeWidth="4.5" strokeLinecap="round" />
          <motion.circle
            cx={result.ballPosition.x}
            cy={result.ballPosition.y}
            r="11"
            fill={isSoccer ? "#ffffff" : "#f7dfa0"}
            animate={{ cx: [40, result.ballPosition.x, 560], cy: [260, result.ballPosition.y, 260], scale: [1, 1.08, 0.96] }}
            transition={{ repeat: Infinity, duration: 2.7, ease: "easeInOut" }}
            style={{ filter: `drop-shadow(0 0 14px ${isSoccer ? "rgba(143,211,255,0.45)" : "rgba(246,223,155,0.65)"})` }}
          />
          {isSoccer ? (
            <>
              <circle cx={result.ballPosition.x} cy={result.ballPosition.y} r="4" fill="#111827" />
              <text x="514" y="144" fill="rgba(255,255,255,0.72)" fontSize="12">goal</text>
            </>
          ) : (
            <circle cx={result.ballPosition.x} cy={result.ballPosition.y} r="6" fill="rgba(255,255,255,0.85)" />
          )}
          <text x="40" y="38" fill="rgba(255,255,255,0.75)" fontSize="14">
            발사각 {result.angle}°
          </text>
        </svg>
      </div>
    </SimulationStage>
  );
}
