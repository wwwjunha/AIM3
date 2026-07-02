import { motion } from "framer-motion";

type ParticleFieldProps = {
  particleCount?: number;
  speed?: number;
  direction?: "up" | "down" | "left" | "right";
  colorVariant?: "gold" | "ice" | "steam" | "blue" | "violet";
  className?: string;
};

const colorClassMap = {
  gold: "bg-goldsoft/70",
  ice: "bg-cyan-100/80",
  steam: "bg-white/60",
  blue: "bg-sky-300/70",
  violet: "bg-violet-300/70",
} as const;

export function ParticleField({
  particleCount = 12,
  speed = 2,
  direction = "up",
  colorVariant = "gold",
  className = "",
}: ParticleFieldProps) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {Array.from({ length: particleCount }).map((_, index) => {
        const horizontal = 10 + ((index * 7.3) % 80);
        const vertical = 12 + ((index * 9.7) % 70);
        const delta =
          direction === "up"
            ? { x: [0, 8, -4], y: [0, -80] }
            : direction === "down"
              ? { x: [0, -6, 3], y: [0, 80] }
              : direction === "left"
                ? { x: [0, -80], y: [0, -6, 4] }
                : { x: [0, 80], y: [0, 6, -4] };

        return (
          <motion.span
            key={index}
            className={`absolute h-2 w-2 rounded-full blur-[0.5px] ${colorClassMap[colorVariant]}`}
            style={{ left: `${horizontal}%`, top: `${vertical}%` }}
            animate={{
              x: delta.x,
              y: delta.y,
              opacity: [0.2, 0.9, 0],
              scale: [0.7, 1, 1.2],
            }}
            transition={{
              repeat: Infinity,
              duration: speed + (index % 4) * 0.25,
              delay: index * 0.08,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}
