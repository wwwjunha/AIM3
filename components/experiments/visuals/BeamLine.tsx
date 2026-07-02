import { motion } from "framer-motion";

type BeamLineProps = {
  d: string;
  active?: boolean;
  color?: string;
  strokeWidth?: number;
  glow?: boolean;
};

export function BeamLine({
  d,
  active = true,
  color = "rgba(246,223,155,0.95)",
  strokeWidth = 5,
  glow = true,
}: BeamLineProps) {
  return (
    <>
      {glow ? <path d={d} stroke={color} strokeWidth={strokeWidth + 6} strokeLinecap="round" opacity={0.14} fill="none" /> : null}
      <motion.path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray="12 10"
        animate={{
          pathLength: active ? 1 : 0,
          opacity: active ? 1 : 0.25,
          strokeDashoffset: active ? [0, -24] : 0,
        }}
        transition={{
          pathLength: { duration: 0.6 },
          opacity: { duration: 0.4 },
          strokeDashoffset: { duration: 1.4, repeat: Infinity, ease: "linear" },
        }}
      />
    </>
  );
}
