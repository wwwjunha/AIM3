import { motion } from "framer-motion";

type MoleculeClusterProps = {
  count?: number;
  energy?: "low" | "medium" | "high";
  colorVariant?: "ice" | "water" | "steam" | "gold" | "violet";
  className?: string;
};

const colorMap = {
  ice: "bg-cyan-100/80",
  water: "bg-sky-300/75",
  steam: "bg-white/60",
  gold: "bg-goldsoft/70",
  violet: "bg-violet-300/70",
} as const;

const energyDuration = {
  low: 3.8,
  medium: 2.6,
  high: 1.5,
} as const;

export function MoleculeCluster({
  count = 10,
  energy = "medium",
  colorVariant = "water",
  className = "",
}: MoleculeClusterProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      {Array.from({ length: count }).map((_, index) => {
        const left = 18 + ((index * 11) % 62);
        const top = 20 + ((index * 9) % 54);
        return (
          <motion.span
            key={index}
            className={`absolute h-3 w-3 rounded-full ${colorMap[colorVariant]} shadow-[0_0_18px_rgba(255,255,255,0.18)]`}
            style={{ left: `${left}%`, top: `${top}%` }}
            animate={{
              x: [0, (index % 2 === 0 ? 10 : -10), 0],
              y: [0, (index % 3 === 0 ? -10 : 10), 0],
              scale: [0.9, 1.05, 0.9],
            }}
            transition={{
              repeat: Infinity,
              duration: energyDuration[energy] + (index % 4) * 0.15,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}
